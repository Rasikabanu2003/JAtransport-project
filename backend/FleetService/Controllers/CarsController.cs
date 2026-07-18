using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FleetService.Data;
using FleetService.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace FleetService.Controllers
{
    [ApiController]
    [Route("api/cars")]
    public class CarsController : ControllerBase
    {
        private readonly FleetDbContext _context;

        public CarsController(FleetDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Car>>> GetCars([FromQuery] DateTime? startDate, [FromQuery] DateTime? endDate)
        {
            var query = _context.Cars.AsQueryable();

            if (startDate.HasValue && endDate.HasValue)
            {
                // Find all car IDs that are blocked during the period
                var blockedCarIds = await _context.AvailabilityBlocks
                    .Where(b => b.EntityType == "Car" && b.StartDate <= endDate.Value && b.EndDate >= startDate.Value)
                    .Select(b => b.EntityId)
                    .ToListAsync();

                query = query.Where(c => !blockedCarIds.Contains(c.Id));
            }

            return await query.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Car>> GetCar(Guid id)
        {
            var car = await _context.Cars.FindAsync(id);
            if (car == null) return NotFound();
            return car;
        }

        [HttpPost]
        public async Task<ActionResult<Car>> CreateCar(Car car)
        {
            _context.Cars.Add(car);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetCar), new { id = car.Id }, car);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateCar(Guid id, Car car)
        {
            if (id != car.Id) return BadRequest();

            _context.Entry(car).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!await _context.Cars.AnyAsync(e => e.Id == id)) return NotFound();
                throw;
            }

            return NoContent();
        }
    }
}
