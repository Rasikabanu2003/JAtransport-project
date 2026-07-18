"use client";

import { useEffect, useState } from "react";
import { fetchBookings, fetchCars, fetchDrivers, updateBookingStatus, assignBooking, Booking, Car, Driver } from "@/lib/api";
import { Edit2, ShieldAlert } from "lucide-react";

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [cars, setCars] = useState<Car[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("All");

  // Edit states
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [editCarId, setEditCarId] = useState("");
  const [editDriverId, setEditDriverId] = useState("");
  const [editStatus, setEditStatus] = useState("");

  const loadData = async () => {
    try {
      const [bookingsData, carsData, driversData] = await Promise.all([
        fetchBookings(),
        fetchCars(),
        fetchDrivers()
      ]);
      setBookings(bookingsData);
      setCars(carsData);
      setDrivers(driversData);
    } catch {
      // Ignore errors
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const startEdit = (b: Booking) => {
    setEditingBooking(b);
    setEditCarId(b.carId || "");
    setEditDriverId(b.driverId || "");
    setEditStatus(b.status);
  };

  const handleSave = async () => {
    if (!editingBooking) return;
    try {
      if (editStatus !== editingBooking.status) {
        await updateBookingStatus(editingBooking.id, editStatus);
      }
      await assignBooking(editingBooking.id, editCarId || null, editDriverId || null);
      setEditingBooking(null);
      loadData();
    } catch {
      alert("Failed to update booking.");
    }
  };

  const filteredBookings = filterStatus === "All"
    ? bookings
    : bookings.filter(b => b.status === filterStatus);

  if (loading) return <div className="text-slate-500 text-sm">Loading bookings...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-900 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-100 tracking-tight">Booking Lifecycles</h1>
          <p className="text-slate-500 text-xs mt-1">Review active orders, assign cars/drivers, and toggle trip statuses.</p>
        </div>

        {/* Filter */}
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Status:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-md p-2 outline-none"
          >
            <option value="All">All Bookings</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="border border-slate-900 bg-slate-950/20 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-900 bg-slate-950 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
              <th className="p-4">Customer</th>
              <th className="p-4">Service</th>
              <th className="p-4">Period</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-900 text-xs text-slate-300">
            {filteredBookings.map((b) => (
              <tr key={b.id} className="hover:bg-slate-950/40 transition-colors">
                <td className="p-4">
                  <div className="font-bold text-slate-200">{b.customerName}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{b.customerPhone}</div>
                </td>
                <td className="p-4">{b.serviceType}</td>
                <td className="p-4">
                  <div>{new Date(b.startDate).toLocaleDateString()} — {new Date(b.endDate).toLocaleDateString()}</div>
                  <div className="text-[9px] text-slate-500 mt-0.5">{b.pickupLocation} → {b.dropLocation}</div>
                </td>
                <td className="p-4 font-semibold text-emerald-400">${b.estimatedPrice}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-md text-[9px] font-bold border ${
                    b.status === "Confirmed" ? "bg-emerald-950/60 border-emerald-900/40 text-emerald-400" :
                    b.status === "Pending" ? "bg-amber-950/60 border-amber-900/40 text-amber-400" :
                    b.status === "Completed" ? "bg-slate-900 border-slate-800 text-slate-400" :
                    "bg-rose-950/60 border-rose-900/40 text-rose-400"
                  }`}>
                    {b.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => startEdit(b)}
                    className="p-1.5 border border-slate-850 hover:border-slate-700 bg-slate-950 rounded-lg text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal (Overlay) */}
      {editingBooking && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="border border-slate-800 bg-slate-950 max-w-md w-full rounded-2xl p-6 shadow-2xl relative">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Assign & Update Booking</h3>
            
            <div className="mt-6 space-y-4 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Status</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 outline-none focus:border-emerald-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {editingBooking.serviceType !== "DriverOnly" && (
                <div>
                  <label className="text-slate-400 block mb-1">Assign Car</label>
                  <select
                    value={editCarId}
                    onChange={(e) => setEditCarId(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 outline-none focus:border-emerald-500"
                  >
                    <option value="">-- None --</option>
                    {cars.map((c) => (
                      <option key={c.id} value={c.id}>{c.model} ({c.plateNumber})</option>
                    ))}
                  </select>
                </div>
              )}

              {editingBooking.serviceType !== "SelfDrive" && (
                <div>
                  <label className="text-slate-400 block mb-1">Assign Driver</label>
                  <select
                    value={editDriverId}
                    onChange={(e) => setEditDriverId(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 outline-none focus:border-emerald-500"
                  >
                    <option value="">-- None --</option>
                    {drivers.map((d) => (
                      <option key={d.id} value={d.id}>{d.name} ({d.phone})</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="mt-8 flex justify-end space-x-3 text-xs">
              <button
                onClick={() => setEditingBooking(null)}
                className="px-4 py-2.5 border border-slate-800 hover:border-slate-700 bg-slate-950 rounded-lg font-bold text-slate-400"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-lg"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
