using System;

namespace FleetService.Models
{
    public class Car
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string Model { get; set; } = string.Empty;
        public string PlateNumber { get; set; } = string.Empty;
        public int Seats { get; set; }
        public string PhotoUrl { get; set; } = string.Empty;
        public string Status { get; set; } = "Available"; // Available, Booked, Maintenance
        public decimal PricePerDay { get; set; }
        public decimal? PricePerKm { get; set; }
    }
}
