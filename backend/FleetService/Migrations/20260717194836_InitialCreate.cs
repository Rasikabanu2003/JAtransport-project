using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace FleetService.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AvailabilityBlocks",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    EntityType = table.Column<string>(type: "text", nullable: false),
                    EntityId = table.Column<Guid>(type: "uuid", nullable: false),
                    StartDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    EndDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    Reason = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AvailabilityBlocks", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Cars",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Model = table.Column<string>(type: "text", nullable: false),
                    PlateNumber = table.Column<string>(type: "text", nullable: false),
                    Seats = table.Column<int>(type: "integer", nullable: false),
                    PhotoUrl = table.Column<string>(type: "text", nullable: false),
                    Status = table.Column<string>(type: "text", nullable: false),
                    PricePerDay = table.Column<decimal>(type: "numeric", nullable: false),
                    PricePerKm = table.Column<decimal>(type: "numeric", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Cars", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Drivers",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Name = table.Column<string>(type: "text", nullable: false),
                    Phone = table.Column<string>(type: "text", nullable: false),
                    LicenseNumber = table.Column<string>(type: "text", nullable: false),
                    LicensePhotoUrl = table.Column<string>(type: "text", nullable: false),
                    Status = table.Column<string>(type: "text", nullable: false),
                    PricePerDay = table.Column<decimal>(type: "numeric", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Drivers", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Cars",
                columns: new[] { "Id", "Model", "PhotoUrl", "PlateNumber", "PricePerDay", "PricePerKm", "Seats", "Status" },
                values: new object[,]
                {
                    { new Guid("11111111-1111-1111-1111-111111111111"), "Tesla Model 3", "https://images.unsplash.com/photo-1563720223185-11003d516935?w=500", "KA-03-MY-1234", 150m, 0.5m, 5, "Available" },
                    { new Guid("22222222-2222-2222-2222-222222222222"), "Toyota Fortuner", "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500", "KA-04-AB-5678", 120m, 0.6m, 7, "Available" },
                    { new Guid("33333333-3333-3333-3333-333333333333"), "Honda Civic", "https://images.unsplash.com/photo-1598553942060-e88383a8bca2?w=500", "KA-05-CD-9012", 80m, 0.4m, 5, "Available" },
                    { new Guid("44444444-4444-4444-4444-444444444444"), "BMW 3 Series", "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500", "KA-01-EF-3456", 200m, 0.8m, 5, "Available" },
                    { new Guid("55555555-5555-5555-5555-555555555555"), "Hyundai i20", "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=500", "KA-02-GH-7890", 50m, 0.3m, 5, "Available" }
                });

            migrationBuilder.InsertData(
                table: "Drivers",
                columns: new[] { "Id", "LicenseNumber", "LicensePhotoUrl", "Name", "Phone", "PricePerDay", "Status" },
                values: new object[,]
                {
                    { new Guid("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"), "DL-1234567890", "", "Ramesh Kumar", "+91 98765 43210", 30m, "Available" },
                    { new Guid("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb"), "DL-2345678901", "", "Suresh Raina", "+91 98765 43211", 35m, "Available" },
                    { new Guid("cccccccc-cccc-cccc-cccc-cccccccccccc"), "DL-3456789012", "", "Amit Sharma", "+91 98765 43212", 30m, "Available" },
                    { new Guid("dddddddd-dddd-dddd-dddd-dddddddddddd"), "DL-4567890123", "", "Vijay Mallya", "+91 98765 43213", 45m, "Available" },
                    { new Guid("eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee"), "DL-5678901234", "", "Rajesh Patel", "+91 98765 43214", 32m, "Available" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AvailabilityBlocks");

            migrationBuilder.DropTable(
                name: "Cars");

            migrationBuilder.DropTable(
                name: "Drivers");
        }
    }
}
