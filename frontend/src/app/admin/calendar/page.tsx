"use client";

import { useEffect, useState } from "react";
import { fetchBookings, Booking } from "@/lib/api";
import { Calendar as CalendarIcon, Clock, MapPin } from "lucide-react";

export default function AdminCalendar() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings()
      .then((data) => {
        setBookings(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-slate-500 text-sm">Loading calendar...</div>;

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-900 pb-4">
        <h1 className="text-2xl font-black text-slate-100 tracking-tight">Timeline Calendar</h1>
        <p className="text-slate-500 text-xs mt-1">Timeline logs of reservations and fleet distribution schedules.</p>
      </div>

      <div className="space-y-4">
        {bookings.length === 0 ? (
          <div className="border border-slate-900 bg-slate-950/20 p-12 rounded-2xl text-center text-xs text-slate-500">
            No booking reservations logged.
          </div>
        ) : (
          bookings.map((b) => (
            <div key={b.id} className="border border-slate-900 bg-slate-950 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400">
                  <CalendarIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{b.serviceType}</span>
                  <h3 className="font-extrabold text-sm text-slate-200 mt-1">{b.customerName}</h3>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-2">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>{new Date(b.startDate).toLocaleDateString()} — {new Date(b.endDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:items-end justify-between text-xs text-slate-400 gap-2 border-t md:border-t-0 border-slate-900 pt-4 md:pt-0">
                <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5 text-slate-500" /> {b.pickupLocation} → {b.dropLocation}</span>
                <div className="flex items-center gap-3 mt-2">
                  <span className="font-bold text-emerald-400 text-sm">${b.estimatedPrice}</span>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold border ${
                    b.status === "Confirmed" ? "bg-emerald-950/60 border-emerald-900/40 text-emerald-400" :
                    b.status === "Pending" ? "bg-amber-950/60 border-amber-900/40 text-amber-400" :
                    "bg-slate-900 border-slate-800 text-slate-400"
                  }`}>
                    {b.status}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
