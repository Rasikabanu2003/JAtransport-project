"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="hero-section position-relative overflow-hidden">
        <div className="container">
          <div className="row align-items-center min-vh-75">
            <div className="col-lg-6">
              <div className={`animate-fadeInUp ${isVisible ? 'visible' : ''}`}>
                <span className="badge bg-danger text-white mb-3 animate-pulse">JA TRANSPORT SERVICES</span>
                <h1 className="display-2 fw-bold mb-4">
                  Premium Rides & Professional Drivers
                </h1>
                <p className="lead mb-4 text-secondary">
                  Experience high-end self-drive rentals, driver hire, or complete car + driver services with total reliability.
                </p>
                <div className="d-flex gap-3 mt-4">
                  <Link href="/book" className="btn btn-danger btn-lg animate-pulse">
                    Book Now
                  </Link>
                  <Link href="/cars" className="btn btn-outline-danger btn-lg">
                    View Fleet
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className={`animate-slideInRight ${isVisible ? 'visible' : ''}`}>
                <img 
                  src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800" 
                  alt="Premium Car Service" 
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ maxHeight: '500px', objectFit: 'cover', width: '100%' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-custom bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">Choose Your Service</h2>
            <p className="text-muted">Select the perfect transportation solution for your needs</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card card-custom h-100 p-4 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                <div className="card-body text-center">
                  <div className="mb-4">
                    <div className="bg-danger bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                      <span className="fs-1">🚗</span>
                    </div>
                  </div>
                  <h3 className="card-title fw-bold mb-3">Car Rental</h3>
                  <p className="card-text text-muted mb-4">
                    Take the wheel and explore at your own pace. Choose from our premium range of pristine cars.
                  </p>
                  <Link href="/book" className="btn btn-outline-danger w-100">
                    Book Self-Drive
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card card-custom h-100 p-4 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                <div className="card-body text-center">
                  <div className="mb-4">
                    <div className="bg-danger bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                      <span className="fs-1">👨‍✈️</span>
                    </div>
                  </div>
                  <h3 className="card-title fw-bold mb-3">Hire a Driver</h3>
                  <p className="card-text text-muted mb-4">
                    Already have a vehicle but need a professional driver? Hire one of our vetted, courteous drivers.
                  </p>
                  <Link href="/book?service=DriverOnly" className="btn btn-outline-danger w-100">
                    Hire Driver
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card card-custom h-100 p-4 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
                <div className="card-body text-center">
                  <div className="mb-4">
                    <div className="bg-danger bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                      <span className="fs-1">🚙</span>
                    </div>
                  </div>
                  <h3 className="card-title fw-bold mb-3">Car + Driver</h3>
                  <p className="card-text text-muted mb-4">
                    The ultimate stress-free travel experience. Sit back and enjoy while our driver steers.
                  </p>
                  <Link href="/car-driver-bundle" className="btn btn-outline-danger w-100">
                    Book Bundle
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-custom">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="animate-slideInLeft">
                <h2 className="display-5 fw-bold mb-4">Why Travel With Us</h2>
                <p className="lead mb-4 text-muted">
                  Whether you need a quick airport transfer, local business chauffeur, or week-long road trip, JA Transport guarantees immaculate fleet maintenance and expert drivers.
                </p>
                <div className="row g-3 mt-4">
                  <div className="col-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                        <span className="text-danger">⭐</span>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">5-Star Drivers</h5>
                        <p className="small text-muted mb-0">Background-checked experts</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                        <span className="text-danger">📅</span>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">Flexible Schedule</h5>
                        <p className="small text-muted mb-0">Easy booking modifications</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                        <span className="text-danger">🛡️</span>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">Safe & Secure</h5>
                        <p className="small text-muted mb-0">Your safety is our priority</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                        <span className="text-danger">💰</span>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-1">Best Prices</h5>
                        <p className="small text-muted mb-0">Competitive rates guaranteed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="animate-slideInRight">
                <div className="card card-custom overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800" 
                    alt="Premium Fleet" 
                    className="card-img-top"
                    style={{ height: '300px', objectFit: 'cover' }}
                  />
                  <div className="card-body text-center bg-light">
                    <h4 className="fw-bold mb-2">5 Premium Vehicles</h4>
                    <p className="text-muted mb-3">Starting from $50/day with daily maintenance checks</p>
                    <Link href="/cars" className="btn btn-danger w-100">
                      Browse Fleet
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-custom bg-dark text-white">
        <div className="container text-center">
          <h2 className="display-4 fw-bold mb-4">Ready to Book Your Ride?</h2>
          <p className="lead mb-4 text-white-50">Experience premium transportation services with JA Transport</p>
          <Link href="/book" className="btn btn-danger btn-lg animate-pulse">
            Book Your Ride Now
          </Link>
        </div>
      </section>
    </div>
  );
}
