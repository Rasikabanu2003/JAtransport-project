"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { fetchBookings, Booking } from "@/lib/api";

function MyBookingsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [phone, setPhone] = useState(searchParams.get("phone") || "");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const phoneParam = searchParams.get("phone");
    if (phoneParam) {
      setLoading(true);
      fetchBookings(phoneParam)
        .then((data) => {
          setBookings(data);
          setLoading(false);
          setSearched(true);
        })
        .catch(() => {
          setLoading(false);
          setSearched(true);
        });
    }
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    router.push(`/my-bookings?phone=${encodeURIComponent(phone)}`);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-success";
      case "Pending":
        return "bg-warning text-dark";
      case "Completed":
        return "bg-secondary";
      case "Cancelled":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold mb-3">Track Your Bookings</h1>
            <p className="lead text-muted">Enter your phone number to check status details, trip logs, and fare breakdown.</p>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-5">
            <div className="row g-3 justify-content-center">
              <div className="col-md-8">
                <input
                  type="text"
                  placeholder="Enter Phone Number (e.g. 9876543210)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="form-control form-control-lg"
                />
              </div>
              <div className="col-md-4">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100"
                >
                  Search
                </button>
              </div>
            </div>
          </form>

          {/* Results */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3 text-muted">Retrieving records...</p>
            </div>
          ) : searched && bookings.length === 0 ? (
            <div className="card card-custom text-center p-5">
              <div className="mb-4">
                <div className="bg-secondary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                  <span className="fs-1">🔍</span>
                </div>
              </div>
              <h4 className="fw-bold mb-2">No bookings found</h4>
              <p className="text-muted">No bookings are associated with this phone number.</p>
            </div>
          ) : searched ? (
            <div className="row g-4">
              {bookings.map((booking) => (
                <div className="col-12" key={booking.id}>
                  <div className="card card-custom">
                    <div className="card-body p-4">
                      <div className="row align-items-center mb-4 pb-4 border-bottom">
                        <div className="col-md-8">
                          <div className="d-flex align-items-center gap-3 mb-2">
                            <span className="badge bg-secondary">#{booking.id.substring(0, 8)}</span>
                            <span className="fw-bold">{booking.serviceType}</span>
                          </div>
                          <p className="text-muted small mb-0">Booked by: {booking.customerName}</p>
                        </div>
                        <div className="col-md-4 text-md-end">
                          <span className={`badge ${getStatusStyle(booking.status)}`}>
                            {booking.status}
                          </span>
                        </div>
                      </div>

                      <div className="row g-4">
                        {/* Trip Details */}
                        <div className="col-md-6">
                          <div className="d-flex gap-3 mb-3">
                            <div className="bg-secondary bg-opacity-10 rounded d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                              <span>📅</span>
                            </div>
                            <div>
                              <p className="text-muted small fw-bold mb-1">Rental Period</p>
                              <p className="mb-0">{new Date(booking.startDate).toLocaleString()}</p>
                              <p className="text-muted small mb-0">to {new Date(booking.endDate).toLocaleString()}</p>
                            </div>
                          </div>
                          <div className="d-flex gap-3">
                            <div className="bg-secondary bg-opacity-10 rounded d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                              <span>📍</span>
                            </div>
                            <div>
                              <p className="text-muted small fw-bold mb-1">Locations</p>
                              <p className="mb-0 small"><span className="text-muted">Pickup:</span> {booking.pickupLocation}</p>
                              <p className="text-muted small mb-0"><span className="text-muted">Drop:</span> {booking.dropLocation}</p>
                            </div>
                          </div>
                        </div>

                        {/* Fare */}
                        <div className="col-md-6 text-md-end border-start-md ps-md-4">
                          <div>
                            <p className="text-muted small fw-bold mb-1">Total Est. Fare</p>
                            <p className="display-6 fw-bold text-primary mb-2">${booking.estimatedPrice}</p>
                          </div>
                          <div className="d-flex align-items-center gap-2 text-muted small justify-content-md-end">
                            <span>🕐</span>
                            <span>Created: {new Date(booking.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card card-custom text-center p-5">
              <div className="mb-4">
                <div className="bg-secondary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                  <span className="fs-1">🔍</span>
                </div>
              </div>
              <h4 className="fw-bold mb-2">Track Your Bookings</h4>
              <p className="text-muted">Enter your registered contact number above to view booking schedule details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MyBookingsPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-400 font-bold">Loading bookings tracking...</div>}>
      <MyBookingsContent />
    </Suspense>
  );
}
