using Microsoft.EntityFrameworkCore;
using FleetService.Models;
using System;

namespace FleetService.Data
{
    public class FleetDbContext : DbContext
    {
        public FleetDbContext(DbContextOptions<FleetDbContext> options) : base(options) { }

        public DbSet<Car> Cars => Set<Car>();
        public DbSet<Driver> Drivers => Set<Driver>();
        public DbSet<AvailabilityBlock> AvailabilityBlocks => Set<AvailabilityBlock>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed Cars (5 cars)
            var car1Id = Guid.Parse("11111111-1111-1111-1111-111111111111");
            var car2Id = Guid.Parse("22222222-2222-2222-2222-222222222222");
            var car3Id = Guid.Parse("33333333-3333-3333-3333-333333333333");
            var car4Id = Guid.Parse("44444444-4444-4444-4444-444444444444");
            var car5Id = Guid.Parse("55555555-5555-5555-5555-555555555555");

            modelBuilder.Entity<Car>().HasData(
                new Car { Id = car1Id, Model = "Tesla Model 3", PlateNumber = "KA-03-MY-1234", Seats = 5, PricePerDay = 150, PricePerKm = 0.5m, PhotoUrl = "https://images.unsplash.com/photo-1563720223185-11003d516935?w=500", Status = "Available" },
                new Car { Id = car2Id, Model = "Toyota Fortuner", PlateNumber = "KA-04-AB-5678", Seats = 7, PricePerDay = 120, PricePerKm = 0.6m, PhotoUrl = "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500", Status = "Available" },
                new Car { Id = car3Id, Model = "Honda Civic", PlateNumber = "KA-05-CD-9012", Seats = 5, PricePerDay = 80, PricePerKm = 0.4m, PhotoUrl = "https://images.unsplash.com/photo-1598553942060-e88383a8bca2?w=500", Status = "Available" },
                new Car { Id = car4Id, Model = "BMW 3 Series", PlateNumber = "KA-01-EF-3456", Seats = 5, PricePerDay = 200, PricePerKm = 0.8m, PhotoUrl = "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500", Status = "Available" },
                new Car { Id = car5Id, Model = "Hyundai i20", PlateNumber = "KA-02-GH-7890", Seats = 5, PricePerDay = 50, PricePerKm = 0.3m, PhotoUrl = "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=500", Status = "Available" }
            );

            // Seed Drivers (5 drivers)
            var driver1Id = Guid.Parse("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa");
            var driver2Id = Guid.Parse("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb");
            var driver3Id = Guid.Parse("cccccccc-cccc-cccc-cccc-cccccccccccc");
            var driver4Id = Guid.Parse("dddddddd-dddd-dddd-dddd-dddddddddddd");
            var driver5Id = Guid.Parse("eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee");

            modelBuilder.Entity<Driver>().HasData(
                new Driver { Id = driver1Id, Name = "Ramesh Kumar", Phone = "+91 98765 43210", LicenseNumber = "DL-1234567890", LicensePhotoUrl = "", PricePerDay = 30, Status = "Available" },
                new Driver { Id = driver2Id, Name = "Suresh Raina", Phone = "+91 98765 43211", LicenseNumber = "DL-2345678901", LicensePhotoUrl = "", PricePerDay = 35, Status = "Available" },
                new Driver { Id = driver3Id, Name = "Amit Sharma", Phone = "+91 98765 43212", LicenseNumber = "DL-3456789012", LicensePhotoUrl = "", PricePerDay = 30, Status = "Available" },
                new Driver { Id = driver4Id, Name = "Vijay Mallya", Phone = "+91 98765 43213", LicenseNumber = "DL-4567890123", LicensePhotoUrl = "", PricePerDay = 45, Status = "Available" },
                new Driver { Id = driver5Id, Name = "Rajesh Patel", Phone = "+91 98765 43214", LicenseNumber = "DL-5678901234", LicensePhotoUrl = "", PricePerDay = 32, Status = "Available" }
            );
        }
    }
}
