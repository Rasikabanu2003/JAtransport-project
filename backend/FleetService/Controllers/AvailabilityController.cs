using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FleetService.Data;
using FleetService.Models;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace FleetService.Controllers
{
    [ApiController]
    [Route("api/availability")]
    public class AvailabilityController : ControllerBase
    {
        private readonly FleetDbContext _context;

        public AvailabilityController(FleetDbContext context)
        {
            _context = context;
        }

        [HttpPost("block")]
        public async Task<ActionResult<AvailabilityBlock>> BlockAvailability(AvailabilityBlock block)
        {
            _context.AvailabilityBlocks.Add(block);
            await _context.SaveChangesAsync();
            return Ok(block);
        }

        [HttpGet("check")]
        public async Task<ActionResult<bool>> CheckAvailability(
            [FromQuery] Guid? carId,
            [FromQuery] Guid? driverId,
            [FromQuery] DateTime start,
            [FromQuery] DateTime end)
        {
            if (carId.HasValue)
            {
                var carBlocked = await _context.AvailabilityBlocks
                    .AnyAsync(b => b.EntityType == "Car" && b.EntityId == carId.Value && b.StartDate <= end && b.EndDate >= start);
                if (carBlocked) return Ok(false);
            }

            if (driverId.HasValue)
            {
                var driverBlocked = await _context.AvailabilityBlocks
                    .AnyAsync(b => b.EntityType == "Driver" && b.EntityId == driverId.Value && b.StartDate <= end && b.EndDate >= start);
                if (driverBlocked) return Ok(false);
            }

            return Ok(true);
        }
    }
}
