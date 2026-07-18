"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@veloce.com");
  const [password, setPassword] = useState("password123");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    // Simulate mock authenticate
    setTimeout(() => {
      if (email === "admin@veloce.com" && password === "password123") {
        if (typeof window !== "undefined") {
          localStorage.setItem("admin_token", "mock_jwt_token");
        }
        router.push("/admin/dashboard");
      } else {
        setErrorMsg("Invalid credentials. Try admin@veloce.com / password123");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md border border-slate-900 bg-slate-950/70 backdrop-blur-md p-8 rounded-3xl shadow-2xl">
        <div className="text-center mb-8">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">Security Gate</span>
          <h2 className="text-2xl font-black text-slate-100 mt-2">Veloce Terminal</h2>
          <p className="text-slate-500 text-xs mt-1">Authorized scheduling coordinators only.</p>
        </div>

        {errorMsg && (
          <div className="bg-rose-950/50 border border-rose-900/50 text-rose-300 text-xs p-3.5 rounded-xl mb-6">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-200 outline-none focus:border-emerald-500"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-200 outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-bold rounded-xl text-sm transition-all"
          >
            {loading ? "Verifying Token..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
