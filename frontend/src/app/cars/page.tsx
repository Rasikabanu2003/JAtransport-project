"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchCars, Car } from "@/lib/api";
import { Users, Info } from "lucide-react";

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [seatsFilter, setSeatsFilter] = useState<string>("All");

  useEffect(() => {
    fetchCars()
      .then((data) => {
        setCars(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredCars = seatsFilter === "All" 
    ? cars 
    : cars.filter(c => c.seats.toString() === seatsFilter);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-red-950 pb-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">Our Premium Cars</h1>
          <p className="text-slate-400 mt-2 text-sm font-medium">Select from our fleet of pristine, fully-insured self-drive or chauffeur vehicles.</p>
        </div>
        
        {/* Filters */}
        <div className="mt-4 md:mt-0 flex items-center space-x-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Seats:</span>
          <select 
            value={seatsFilter} 
            onChange={(e) => setSeatsFilter(e.target.value)}
            className="bg-zinc-950 border border-slate-800 text-xs text-slate-200 rounded-md p-2 outline-none focus:border-red-500"
          >
            <option value="All">All Seats</option>
            <option value="5">5 Seats</option>
            <option value="7">7 Seats</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-400 font-bold">Loading premium fleet...</div>
      ) : filteredCars.length === 0 ? (
        <div className="text-center py-20 text-slate-400 border border-dashed border-red-950 rounded-2xl">
          No cars match the selected filters.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car) => (
            <div key={car.id} className="group overflow-hidden rounded-2xl border border-zinc-900 bg-black hover:border-red-950 transition-all duration-300">
              {/* Car Photo */}
              <div className="h-48 overflow-hidden bg-zinc-950 relative">
                <img 
                  src={car.photoUrl || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500"} 
                  alt={car.model}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 text-[10px] font-black uppercase tracking-wider bg-red-950/90 text-red-500 border border-red-900/50 px-2.5 py-1 rounded-md">
                  {car.status}
                </span>
              </div>

              {/* Detail Info */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white">{car.model}</h3>
                <p className="text-xs text-slate-500 mt-1 font-mono">{car.plateNumber}</p>
                
                <div className="flex items-center space-x-4 mt-4 text-xs text-slate-300 font-medium">
                  <span className="flex items-center"><Users className="w-4 h-4 mr-1 text-slate-500" /> {car.seats} Seats</span>
                  <span className="flex items-center"><Info className="w-4 h-4 mr-1 text-slate-500" /> Auto Trans</span>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-900 mt-6 pt-4">
                  <div>
                    <span className="text-xs text-slate-500 block">Rate / Day</span>
                    <span className="text-xl font-black text-red-500">${car.pricePerDay}</span>
                  </div>

                  <Link 
                    href={`/book?carId=${car.id}&service=SelfDrive`}
                    className="bg-red-650 hover:bg-red-700 text-white font-extrabold px-4 py-2.5 rounded-lg text-xs transition-all shadow-md shadow-red-600/10"
                  >
                    Reserve Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
