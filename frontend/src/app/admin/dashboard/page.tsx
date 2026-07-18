"use client";

import { useEffect, useState } from "react";
import { fetchBookings, fetchCars, fetchDrivers, updateBookingStatus, Booking } from "@/lib/api";
import { Calendar, CheckCircle2, XCircle, TrendingUp, Car, Users, ClipboardList } from "lucide-react";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [carsCount, setCarsCount] = useState(0);
  const [driversCount, setDriversCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [bookingsData, carsData, driversData] = await Promise.all([
        fetchBookings(),
        fetchCars(),
        fetchDrivers()
      ]);
      setBookings(bookingsData);
      setCarsCount(carsData.length);
      setDriversCount(driversData.length);
    } catch {
      // Ignore errors
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApprove = async (id: string) => {
    await updateBookingStatus(id, "Confirmed");
    loadData();
  };

  const handleReject = async (id: string) => {
    await updateBookingStatus(id, "Cancelled");
    loadData();
  };

  const stats = {
    totalBookings: bookings.length,
    pendingBookings: bookings.filter(b => b.status === "Pending").length,
    confirmedBookings: bookings.filter(b => b.status === "Confirmed").length,
    revenue: bookings
      .filter(b => b.status === "Confirmed" || b.status === "Completed")
      .reduce((sum, b) => sum + b.estimatedPrice, 0)
  };

  if (loading) {
    return <div className="text-sm text-slate-500">Loading dashboard...</div>;
  }

  const pendingList = bookings.filter(b => b.status === "Pending");

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-100 tracking-tight">Dashboard Overview</h1>
        <p className="text-slate-500 text-xs mt-1">Real-time indicators, operational status, and system controls.</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Revenue */}
        <div className="border border-slate-900 bg-slate-950 p-6 rounded-2xl">
          <div className="flex items-center justify-between text-slate-500 mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider">Est. Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-2xl font-black text-slate-100">${stats.revenue}</span>
          <span className="text-[10px] text-slate-500 block mt-1">Confirmed + Completed trips</span>
        </div>

        {/* Pending Requests */}
        <div className="border border-slate-900 bg-slate-950 p-6 rounded-2xl">
          <div className="flex items-center justify-between text-slate-500 mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider">Pending Orders</span>
            <ClipboardList className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-2xl font-black text-slate-100">{stats.pendingBookings}</span>
          <span className="text-[10px] text-slate-500 block mt-1">Awaiting dispatch validation</span>
        </div>

        {/* Cars Fleet */}
        <div className="border border-slate-900 bg-slate-950 p-6 rounded-2xl">
          <div className="flex items-center justify-between text-slate-500 mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider">Cars Registered</span>
            <Car className="w-4 h-4 text-sky-400" />
          </div>
          <span className="text-2xl font-black text-slate-100">{carsCount}</span>
          <span className="text-[10px] text-slate-500 block mt-1">Active local garage count</span>
        </div>

        {/* Drivers */}
        <div className="border border-slate-900 bg-slate-950 p-6 rounded-2xl">
          <div className="flex items-center justify-between text-slate-500 mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider">Active Drivers</span>
            <Users className="w-4 h-4 text-violet-400" />
          </div>
          <span className="text-2xl font-black text-slate-100">{driversCount}</span>
          <span className="text-[10px] text-slate-500 block mt-1">Assigned trip crew</span>
        </div>
      </div>

      {/* Grid of details */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Pending approvals section */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            Pending Dispatch Approvals <span className="bg-amber-950 border border-amber-900/50 text-amber-400 text-[10px] px-2 py-0.5 rounded-full">{pendingList.length}</span>
          </h3>

          {pendingList.length === 0 ? (
            <div className="border border-slate-900 bg-slate-950/20 p-8 rounded-2xl text-center text-xs text-slate-500">
              All bookings are current. No pending items.
            </div>
          ) : (
            <div className="space-y-4">
              {pendingList.map((booking) => (
                <div key={booking.id} className="border border-slate-900 bg-slate-950 p-5 rounded-2xl flex items-center justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-slate-200">{booking.customerName}</span>
                      <span className="text-[10px] font-mono text-slate-500">({booking.customerPhone})</span>
                    </div>
                    <div className="text-xs text-slate-400">
                      <span><strong>Type:</strong> {booking.serviceType}</span>
                      <span className="mx-2 text-slate-600">|</span>
                      <span><strong>Est. Price:</strong> ${booking.estimatedPrice}</span>
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Period: {new Date(booking.startDate).toLocaleDateString()} — {new Date(booking.endDate).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleReject(booking.id)}
                      className="p-2 border border-slate-800 hover:border-rose-900 hover:bg-rose-950/15 rounded-lg text-slate-500 hover:text-rose-400 transition-colors"
                      title="Decline Booking"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleApprove(booking.id)}
                      className="p-2 border border-slate-800 hover:border-emerald-900 hover:bg-emerald-950/15 rounded-lg text-slate-500 hover:text-emerald-400 transition-colors"
                      title="Confirm Booking"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Small operations helper */}
        <div className="border border-slate-900 bg-slate-950 p-6 rounded-2xl space-y-4 h-fit">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Operations Checklist</h3>
          <ul className="text-xs text-slate-400 space-y-3">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
              <span>Ensure all 5 cars have correct plate registrations.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
              <span>Validate driver license photos before setting status to Available.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
              <span>Cross-check manual blocks on the Timeline Calendar.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
