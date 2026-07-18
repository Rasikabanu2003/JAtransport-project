using System;

namespace FleetService.Models
{
    public class Driver
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string Name { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string LicenseNumber { get; set; } = string.Empty;
        public string LicensePhotoUrl { get; set; } = string.Empty;
        public string Status { get; set; } = "Available"; // Available, OnTrip, Off
        public decimal PricePerDay { get; set; }
    }
}
