"use client";

import { useEffect, useState } from "react";
import { fetchCars, createCar, Car } from "@/lib/api";
import { Plus } from "lucide-react";

export default function AdminCars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Car State
  const [model, setModel] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [seats, setSeats] = useState(5);
  const [pricePerDay, setPricePerDay] = useState(100);
  const [photoUrl, setPhotoUrl] = useState("");

  const loadCars = async () => {
    try {
      const data = await fetchCars();
      setCars(data);
    } catch {
      // Ignore errors
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCars();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!model || !plateNumber) return;
    try {
      await createCar({
        model,
        plateNumber,
        seats,
        pricePerDay,
        photoUrl: photoUrl || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500",
        status: "Available"
      });
      setShowAddModal(false);
      setModel("");
      setPlateNumber("");
      loadCars();
    } catch {
      alert("Failed to add car.");
    }
  };

  if (loading) return <div className="text-slate-500 text-sm">Loading cars fleet...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-100 tracking-tight">Fleet Inventory</h1>
          <p className="text-slate-500 text-xs mt-1">Manage active rental vehicles, update states, and register new cars.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shadow-md shadow-emerald-500/15"
        >
          <Plus className="w-4 h-4" />
          <span>Add Car</span>
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <div key={car.id} className="border border-slate-900 bg-slate-950 p-5 rounded-2xl flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-slate-200">{car.model}</h3>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5">{car.plateNumber}</p>
              <div className="text-xs text-slate-400 mt-3 space-x-3">
                <span>Seats: {car.seats}</span>
                <span>•</span>
                <span className="font-bold text-emerald-400">${car.pricePerDay}/day</span>
              </div>
            </div>
            <span className={`text-[9px] font-bold border px-2 py-1 rounded-md ${
              car.status === "Available" ? "bg-emerald-950/40 border-emerald-900/40 text-emerald-400" : "bg-amber-950/40 border-amber-900/40 text-amber-400"
            }`}>
              {car.status}
            </span>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSubmit} className="border border-slate-800 bg-slate-950 max-w-md w-full rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Add New Fleet Car</h3>
            
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Model Name</label>
                <input
                  type="text"
                  placeholder="Tesla Model 3, Toyota Fortuner..."
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  required
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Plate Number</label>
                <input
                  type="text"
                  placeholder="KA-03-MY-1234"
                  value={plateNumber}
                  onChange={(e) => setPlateNumber(e.target.value)}
                  required
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 outline-none focus:border-emerald-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Seats Count</label>
                  <input
                    type="number"
                    value={seats}
                    onChange={(e) => setSeats(parseInt(e.target.value))}
                    required
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Price / Day ($)</label>
                  <input
                    type="number"
                    value={pricePerDay}
                    onChange={(e) => setPricePerDay(parseInt(e.target.value))}
                    required
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Photo URL (Optional)</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3 text-xs">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2.5 border border-slate-800 bg-slate-950 rounded-lg text-slate-400 font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-lg"
              >
                Submit Car
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
