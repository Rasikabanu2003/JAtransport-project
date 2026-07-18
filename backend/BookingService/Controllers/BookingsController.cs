using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BookingService.Data;
using BookingService.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Json;
using System.Threading.Tasks;

namespace BookingService.Controllers
{
    [ApiController]
    [Route("api/bookings")]
    public class BookingsController : ControllerBase
    {
        private readonly BookingDbContext _context;
        private readonly HttpClient _httpClient;
        private const string FleetServiceUrl = "http://localhost:5140"; // FleetService local HTTP address

        public BookingsController(BookingDbContext context, IHttpClientFactory httpClientFactory)
        {
            _context = context;
            _httpClient = httpClientFactory.CreateClient();
        }

        [HttpPost]
        public async Task<ActionResult<Booking>> CreateBooking(Booking booking)
        {
            // 1. Validate dates
            if (booking.StartDate >= booking.EndDate)
            {
                return BadRequest("Start date must be before end date.");
            }

            // 2. Check availability via FleetService
            var query = $"?start={booking.StartDate:o}&end={booking.EndDate:o}";
            if (booking.CarId.HasValue) query += $"&carId={booking.CarId}";
            if (booking.DriverId.HasValue) query += $"&driverId={booking.DriverId}";

            try
            {
                var checkUrl = $"{FleetServiceUrl}/api/availability/check{query}";
                var isAvailable = await _httpClient.GetFromJsonAsync<bool>(checkUrl);
                if (!isAvailable)
                {
                    return Conflict("The requested car or driver is not available for the selected dates.");
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Failed to verify availability with Fleet Service: {ex.Message}");
            }

            // 3. Calculate Estimated Price
            double days = (booking.EndDate - booking.StartDate).TotalDays;
            if (days < 1) days = 1;
            decimal totalDailyPrice = 0;

            try
            {
                if (booking.CarId.HasValue)
                {
                    var car = await _httpClient.GetFromJsonAsync<CarDto>($"{FleetServiceUrl}/api/cars/{booking.CarId}");
                    if (car != null) totalDailyPrice += car.PricePerDay;
                }
                if (booking.DriverId.HasValue)
                {
                    var driver = await _httpClient.GetFromJsonAsync<DriverDto>($"{FleetServiceUrl}/api/drivers/{booking.DriverId}");
                    if (driver != null) totalDailyPrice += driver.PricePerDay;
                }
            }
            catch (Exception ex)
            {
                // Fallback if Fleet Service is down, use whatever estimation was sent or default
                totalDailyPrice = booking.EstimatedPrice > 0 ? booking.EstimatedPrice / (decimal)days : 100m;
            }

            booking.EstimatedPrice = totalDailyPrice * (decimal)days;
            booking.Status = "Pending";
            booking.CreatedAt = DateTime.UtcNow;

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();

            // Create manual availability block for the pending reservation
            try
            {
                if (booking.CarId.HasValue)
                {
                    await _httpClient.PostAsJsonAsync($"{FleetServiceUrl}/api/availability/block", new AvailabilityBlockDto
                    {
                        EntityType = "Car",
                        EntityId = booking.CarId.Value,
                        StartDate = booking.StartDate,
                        EndDate = booking.EndDate,
                        Reason = $"Booked: {booking.Id}"
                    });
                }
                if (booking.DriverId.HasValue)
                {
                    await _httpClient.PostAsJsonAsync($"{FleetServiceUrl}/api/availability/block", new AvailabilityBlockDto
                    {
                        EntityType = "Driver",
                        EntityId = booking.DriverId.Value,
                        StartDate = booking.StartDate,
                        EndDate = booking.EndDate,
                        Reason = $"Booked: {booking.Id}"
                    });
                }
            }
            catch
            {
                // Log and ignore block failures for local dev resilience
            }

            return CreatedAtAction(nameof(GetBooking), new { id = booking.Id }, booking);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Booking>> GetBooking(Guid id)
        {
            var booking = await _context.Bookings.FindAsync(id);
            if (booking == null) return NotFound();
            return booking;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Booking>>> GetBookings(
            [FromQuery] string? customerPhone,
            [FromQuery] string? status)
        {
            var query = _context.Bookings.AsQueryable();

            if (!string.IsNullOrEmpty(customerPhone))
            {
                query = query.Where(b => b.CustomerPhone == customerPhone);
            }

            if (!string.IsNullOrEmpty(status))
            {
                query = query.Where(b => b.Status == status);
            }

            return await query.OrderByDescending(b => b.CreatedAt).ToListAsync();
        }

        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateStatus(Guid id, [FromBody] StatusUpdateRequest request)
        {
            var booking = await _context.Bookings.FindAsync(id);
            if (booking == null) return NotFound();

            booking.Status = request.Status; // Confirmed, Ongoing, Completed, Cancelled
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpPut("{id}/assign")]
        public async Task<IActionResult> AssignCarOrDriver(Guid id, [FromBody] AssignRequest request)
        {
            var booking = await _context.Bookings.FindAsync(id);
            if (booking == null) return NotFound();

            booking.CarId = request.CarId;
            booking.DriverId = request.DriverId;
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }

    public class StatusUpdateRequest
    {
        public string Status { get; set; } = string.Empty;
    }

    public class AssignRequest
    {
        public Guid? CarId { get; set; }
        public Guid? DriverId { get; set; }
    }

    public class CarDto
    {
        public Guid Id { get; set; }
        public decimal PricePerDay { get; set; }
    }

    public class DriverDto
    {
        public Guid Id { get; set; }
        public decimal PricePerDay { get; set; }
    }

    public class AvailabilityBlockDto
    {
        public string EntityType { get; set; } = string.Empty;
        public Guid EntityId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string Reason { get; set; } = string.Empty;
    }
}
