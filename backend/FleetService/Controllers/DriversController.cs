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
    [Route("api/drivers")]
    public class DriversController : ControllerBase
    {
        private readonly FleetDbContext _context;

        public DriversController(FleetDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Driver>>> GetDrivers([FromQuery] DateTime? startDate, [FromQuery] DateTime? endDate)
        {
            var query = _context.Drivers.AsQueryable();

            if (startDate.HasValue && endDate.HasValue)
            {
                var blockedDriverIds = await _context.AvailabilityBlocks
                    .Where(b => b.EntityType == "Driver" && b.StartDate <= endDate.Value && b.EndDate >= startDate.Value)
                    .Select(b => b.EntityId)
                    .ToListAsync();

                query = query.Where(d => !blockedDriverIds.Contains(d.Id));
            }

            return await query.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Driver>> GetDriver(Guid id)
        {
            var driver = await _context.Drivers.FindAsync(id);
            if (driver == null) return NotFound();
            return driver;
        }

        [HttpPost]
        public async Task<ActionResult<Driver>> CreateDriver(Driver driver)
        {
            _context.Drivers.Add(driver);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetDriver), new { id = driver.Id }, driver);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateDriver(Guid id, Driver driver)
        {
            if (id != driver.Id) return BadRequest();

            _context.Entry(driver).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!await _context.Drivers.AnyAsync(e => e.Id == id)) return NotFound();
                throw;
            }

            return NoContent();
        }
    }
}
