"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchDrivers, Driver } from "@/lib/api";
import { Phone, Award, ShieldCheck } from "lucide-react";

export default function DriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDrivers()
      .then((data) => {
        setDrivers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="mb-8 border-b border-red-950 pb-6">
        <h1 className="text-3xl font-black text-white tracking-tight uppercase">Our Professional Drivers</h1>
        <p className="text-slate-400 mt-2 text-sm font-medium">Vetted, background-checked, and reliable route specialists for a smooth trip.</p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-400 font-bold">Loading professional driver directory...</div>
      ) : drivers.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          No drivers available.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {drivers.map((driver) => (
            <div key={driver.id} className="group rounded-2xl border border-zinc-900 bg-black p-6 hover:border-red-950 transition-all duration-300">
              <div className="flex items-center space-x-4 mb-4">
                {/* Mock avatar */}
                <div className="w-14 h-14 bg-gradient-to-tr from-red-600 to-red-800 rounded-full flex items-center justify-center text-white font-black text-lg">
                  {driver.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{driver.name}</h3>
                  <span className="text-[10px] font-black uppercase tracking-wider text-red-500 mt-1 block">
                    {driver.status}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-350 border-t border-zinc-900 pt-4 mt-4 font-medium">
                <p className="flex items-center"><Award className="w-4 h-4 mr-2 text-slate-500" /> License: {driver.licenseNumber}</p>
                <p className="flex items-center"><Phone className="w-4 h-4 mr-2 text-slate-500" /> {driver.phone}</p>
                <p className="flex items-center"><ShieldCheck className="w-4 h-4 mr-2 text-slate-500" /> Background Checked</p>
              </div>

              <div className="flex items-center justify-between border-t border-zinc-900 mt-6 pt-4">
                <div>
                  <span className="text-xs text-slate-500 block">Rate / Day</span>
                  <span className="text-lg font-black text-red-500">${driver.pricePerDay}</span>
                </div>

                <Link 
                  href={`/book?driverId=${driver.id}&service=DriverOnly`}
                  className="bg-red-650 hover:bg-red-700 text-white font-extrabold px-4 py-2 rounded-lg text-xs transition-all shadow-md shadow-red-600/10"
                >
                  Hire Driver
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
