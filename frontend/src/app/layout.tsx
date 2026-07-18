import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "JA Transport | Premium Car & Driver Booking Platform",
  description: "Experience premium self-drive rentals, driver-only hire, or full car + driver services with JA Transport.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-vh-100 d-flex flex-column">
        {/* Navigation Header */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-lg">
          <div className="container">
            <Link className="navbar-brand fw-bold fs-4" href="/">
              <span className="text-danger">JA</span> TRANSPORT
            </Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" href="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/cars">Browse Cars</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/drivers">Our Drivers</Link>
                </li>
                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                    Book Service
                  </a>
                  <ul className="dropdown-menu">
                    <li><Link className="dropdown-item" href="/book">Self-Drive Rental</Link></li>
                    <li><Link className="dropdown-item" href="/hire-driver">Hire a Driver</Link></li>
                    <li><Link className="dropdown-item" href="/car-driver-bundle">Car & Driver Bundle</Link></li>
                  </ul>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/my-bookings">Track Booking</Link>
                </li>
                <li className="nav-item ms-3">
                  <Link className="btn btn-danger" href="/book">Book Now</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-light py-4 border-top">
          <div className="container text-center">
            <p className="mb-0 text-muted">© {new Date().getFullYear()} JA Transport. All rights reserved.</p>
          </div>
        </footer>

        {/* Bootstrap JS */}
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
