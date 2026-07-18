"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { fetchCars, fetchDrivers, createBooking, Car, Driver } from "@/lib/api";

function BookingFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Form Fields
  const [serviceType, setServiceType] = useState(searchParams.get("service") || "SelfDrive");
  const [carId, setCarId] = useState(searchParams.get("carId") || "");
  const [driverId, setDriverId] = useState(searchParams.get("driverId") || "");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // Options lists
  const [cars, setCars] = useState<Car[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(false);

  // States
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [priceEstimate, setPriceEstimate] = useState(0);

  // Load available assets when dates change
  useEffect(() => {
    if (startDate && endDate) {
      setLoadingOptions(true);
      Promise.all([fetchCars(startDate, endDate), fetchDrivers(startDate, endDate)])
        .then(([carsData, driversData]) => {
          setCars(carsData);
          setDrivers(driversData);
          setLoadingOptions(false);
        })
        .catch(() => setLoadingOptions(false));
    } else {
      Promise.all([fetchCars(), fetchDrivers()])
        .then(([carsData, driversData]) => {
          setCars(carsData);
          setDrivers(driversData);
        });
    }
  }, [startDate, endDate]);

  // Recalculate price estimate
  useEffect(() => {
    if (!startDate || !endDate) {
      setPriceEstimate(0);
      return;
    }
    const start = new Date(startDate);
    const end = new Date(endDate);
    let days = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
    if (days < 1) days = 1;

    let dailyRate = 0;
    if (serviceType === "SelfDrive" || serviceType === "CarWithDriver") {
      const selectedCar = cars.find(c => c.id === carId);
      if (selectedCar) dailyRate += selectedCar.pricePerDay;
    }
    if (serviceType === "DriverOnly" || serviceType === "CarWithDriver") {
      const selectedDriver = drivers.find(d => d.id === driverId);
      if (selectedDriver) dailyRate += selectedDriver.pricePerDay;
    }

    setPriceEstimate(dailyRate * days);
  }, [serviceType, carId, driverId, startDate, endDate, cars, drivers]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate || !pickupLocation || !dropLocation || !name || !phone || !email) {
      setErrorMsg("Please fill all required fields.");
      return;
    }
    if ((serviceType === "SelfDrive" || serviceType === "CarWithDriver") && !carId) {
      setErrorMsg("Please select a car.");
      return;
    }
    if ((serviceType === "DriverOnly" || serviceType === "CarWithDriver") && !driverId) {
      setErrorMsg("Please select a driver.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      await createBooking({
        customerName: name,
        customerPhone: phone,
        customerEmail: email,
        serviceType,
        carId: (serviceType === "SelfDrive" || serviceType === "CarWithDriver") ? carId : null,
        driverId: (serviceType === "DriverOnly" || serviceType === "CarWithDriver") ? driverId : null,
        pickupLocation,
        dropLocation,
        startDate,
        endDate
      });
      setSuccess(true);
      setSubmitting(false);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to submit reservation. Please try again.");
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card card-custom text-center p-5">
              <div className="mb-4">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                  <span className="fs-1">✓</span>
                </div>
              </div>
              <h2 className="fw-bold mb-3">Booking Request Sent!</h2>
              <p className="text-muted mb-4">
                Your reservation is currently <strong>Pending</strong> review. Our scheduling coordinators will verify and send a notification shortly.
              </p>
              <div className="d-flex flex-column gap-3">
                <button 
                  onClick={() => router.push(`/my-bookings?phone=${encodeURIComponent(phone)}`)}
                  className="btn btn-primary btn-lg"
                >
                  Track My Booking
                </button>
                <button 
                  onClick={() => setSuccess(false)}
                  className="btn btn-outline-secondary"
                >
                  Create Another Reservation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold mb-3">Reserve Your Service</h1>
            <p className="lead text-muted">Book your vehicle, driver, or custom bundle in a few simple steps.</p>
          </div>

          <div className="card card-custom p-4 p-md-5">
          {errorMsg && (
            <div className="alert alert-danger" role="alert">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Service Type Selector */}
            <div className="mb-4">
              <label className="form-label fw-bold">Choose Your Service</label>
              <div className="row g-3">
                {["SelfDrive", "DriverOnly", "CarWithDriver"].map((t) => (
                  <div className="col-md-4" key={t}>
                    <button
                      type="button"
                      onClick={() => {
                        setServiceType(t);
                        if (t === "SelfDrive") setDriverId("");
                        if (t === "DriverOnly") setCarId("");
                      }}
                      className={`card h-100 p-4 text-center border-2 ${
                        serviceType === t 
                          ? "border-primary bg-primary bg-opacity-10" 
                          : "border-secondary"
                      }`}
                    >
                      <div className="card-body">
                        <div className="mb-3">
                          <div className={`rounded-circle d-inline-flex align-items-center justify-content-center ${serviceType === t ? "bg-primary" : "bg-secondary bg-opacity-10"}`} style={{ width: '60px', height: '60px' }}>
                            <span className="fs-3">
                              {t === "SelfDrive" && "🚗"}
                              {t === "DriverOnly" && "👨‍✈️"}
                              {t === "CarWithDriver" && "🚙"}
                            </span>
                          </div>
                        </div>
                        <h5 className="card-title fw-bold mb-2">
                          {t === "SelfDrive" && "Self-Drive Rental"}
                          {t === "DriverOnly" && "Hire a Driver"}
                          {t === "CarWithDriver" && "Car & Driver Bundle"}
                        </h5>
                        <p className="card-text text-muted small">
                          {t === "SelfDrive" && "Vehicle only"}
                          {t === "DriverOnly" && "Professional driver"}
                          {t === "CarWithDriver" && "Complete package"}
                        </p>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Date Ranges */}
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label className="form-label fw-bold">Start Date & Time</label>
                <input
                  type="datetime-local"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                  className="form-control form-control-lg"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">End Date & Time</label>
                <input
                  type="datetime-local"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                  className="form-control form-control-lg"
                />
              </div>
            </div>

            {/* Asset Selection */}
            <div className="row g-3 mb-4">
              {(serviceType === "SelfDrive" || serviceType === "CarWithDriver") && (
                <div className="col-md-6">
                  <label className="form-label fw-bold">Select Vehicle</label>
                  <select
                    value={carId}
                    onChange={(e) => setCarId(e.target.value)}
                    required
                    className="form-select form-select-lg"
                  >
                    <option value="">-- Choose Vehicle --</option>
                    {cars.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.model} - ${c.pricePerDay}/day
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {(serviceType === "DriverOnly" || serviceType === "CarWithDriver") && (
                <div className="col-md-6">
                  <label className="form-label fw-bold">Select Driver</label>
                  <select
                    value={driverId}
                    onChange={(e) => setDriverId(e.target.value)}
                    required
                    className="form-select form-select-lg"
                  >
                    <option value="">-- Choose Driver --</option>
                    {drivers.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} - ${d.pricePerDay}/day
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Pickup/Drop Locations */}
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label className="form-label fw-bold">Pickup Location</label>
                <input
                  type="text"
                  placeholder="Airport, Hotel, Office..."
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  required
                  className="form-control form-control-lg"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Drop Location</label>
                <input
                  type="text"
                  placeholder="Same as pickup, or other..."
                  value={dropLocation}
                  onChange={(e) => setDropLocation(e.target.value)}
                  required
                  className="form-control form-control-lg"
                />
              </div>
            </div>

            {/* Customer Information */}
            <div className="border-top pt-4 mb-4">
              <h5 className="fw-bold mb-3">Contact Information</h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="form-control form-control-lg"
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="form-control form-control-lg"
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="form-control form-control-lg"
                  />
                </div>
              </div>
            </div>

            {/* Pricing Estimate Card */}
            {priceEstimate > 0 && (
              <div className="alert alert-info d-flex justify-content-between align-items-center mb-4">
                <div>
                  <strong className="d-block">Estimated Total Fare</strong>
                  <small className="text-muted">Includes all taxes and service fees</small>
                </div>
                <div className="fs-3 fw-bold text-primary">${priceEstimate}</div>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary btn-lg w-100"
            >
              {submitting ? "Processing Reservation..." : "Confirm Reservation"}
            </button>
          </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-400">Loading checkout session...</div>}>
      <BookingFormContent />
    </Suspense>
  );
}
