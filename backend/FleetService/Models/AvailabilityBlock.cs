using System;

namespace FleetService.Models
{
    public class AvailabilityBlock
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string EntityType { get; set; } = string.Empty; // Car, Driver
        public Guid EntityId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string Reason { get; set; } = string.Empty; // Booked, Maintenance, Manual
    }
}
