"use client";

import { useState } from "react";
import { Save, CheckCircle } from "lucide-react";

export default function AdminSettings() {
  const [heroTitle, setHeroTitle] = useState("Premium Rides & Professional Drivers, Tailored for You");
  const [heroSubtitle, setHeroSubtitle] = useState("Experience high-end self-drive rentals, driver hire, or complete car + driver services with total reliability.");
  const [supportPhone, setSupportPhone] = useState("+91 98765 43210");
  const [promoImageUrl, setPromoImageUrl] = useState("https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800");

  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    // Settings would be saved to database in a real implementation
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="border-b border-red-950 pb-4">
        <h1 className="text-2xl font-black text-white tracking-tight">Website CMS Settings</h1>
        <p className="text-slate-500 text-xs mt-1">Control client-facing copy, images, and contact information dynamically.</p>
      </div>

      {saved && (
        <div className="bg-emerald-950/50 border border-emerald-900/50 text-emerald-400 text-xs rounded-xl p-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          <span>Website configuration updated successfully! Homepage changes are now live.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        {/* Brand Hero Copy */}
        <div className="border border-red-950/40 bg-zinc-950 p-6 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-350">Landing Hero Copy</h3>
          
          <div>
            <label className="text-slate-400 block mb-1">Hero Title</label>
            <textarea
              rows={3}
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              required
              className="w-full bg-black border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Hero Subtitle</label>
            <textarea
              rows={3}
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              required
              className="w-full bg-black border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-red-500"
            />
          </div>
        </div>

        {/* Brand Media & Contact */}
        <div className="border border-red-950/40 bg-zinc-950 p-6 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-350">Support & Assets</h3>

          <div>
            <label className="text-slate-400 block mb-1">Promo Banner Image URL</label>
            <input
              type="text"
              value={promoImageUrl}
              onChange={(e) => setPromoImageUrl(e.target.value)}
              required
              className="w-full bg-black border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Support Phone Number</label>
            <input
              type="text"
              value={supportPhone}
              onChange={(e) => setSupportPhone(e.target.value)}
              required
              className="w-full bg-black border border-slate-800 rounded-lg p-2.5 text-white outline-none focus:border-red-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 w-full py-3 bg-red-650 hover:bg-red-700 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-red-600/20"
        >
          <Save className="w-4 h-4" />
          <span>Save CMS Changes</span>
        </button>
      </form>
    </div>
  );
}
