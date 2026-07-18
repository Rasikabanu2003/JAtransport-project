using System;

namespace BookingService.Models
{
    public class Booking
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string CustomerName { get; set; } = string.Empty;
        public string CustomerPhone { get; set; } = string.Empty;
        public string CustomerEmail { get; set; } = string.Empty;
        public string ServiceType { get; set; } = string.Empty; // SelfDrive, DriverOnly, CarWithDriver
        public Guid? CarId { get; set; }
        public Guid? DriverId { get; set; }
        public string PickupLocation { get; set; } = string.Empty;
        public string DropLocation { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public decimal EstimatedPrice { get; set; }
        public string Status { get; set; } = "Pending"; // Pending, Confirmed, Ongoing, Completed, Cancelled
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
