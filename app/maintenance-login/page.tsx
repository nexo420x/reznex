"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ArrowRight, AlertCircle, Loader2, KeyRound } from "lucide-react";

export default function PublicMaintenancePage() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAdminInput, setShowAdminInput] = useState(false);
  const router = useRouter();

  const handleBypass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/maintenance-bypass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push("/");
        router.refresh();
      } else {
        setError("Cheie de acces incorectă.");
      }
    } catch (err) {
      setError("Eroare la verificare. Încearcă din nou.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white font-sans relative flex flex-col justify-between overflow-hidden selection:bg-[#c8f044] selection:text-black">
      
      {/* Visual Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{
            backgroundImage: `radial-gradient(#fff 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
        <div className="w-[500px] h-[500px] bg-[#c8f044]/10 blur-[150px] rounded-full" />
      </div>

      {/* Header Minimalist */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <Image 
          src="/logo.png" 
          alt="Reznex" 
          width={110} 
          height={30} 
          className="h-7 w-auto object-contain brightness-200" 
          priority 
        />
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[11px] font-bold text-zinc-400 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          Mentenanță În Curs
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md mx-auto text-center space-y-8">
          
          {/* Status Badge & Icon */}
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-3xl bg-zinc-900 border border-white/10 text-[#c8f044] shadow-[0_0_30px_rgba(200,240,68,0.12)]">
            <Lock className="h-7 w-7" />
          </div>

          {/* Public Messaging */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Reznex este în mentenanță
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-zinc-400 max-w-sm mx-auto leading-relaxed">
              Efectuăm actualizări importante de sistem. Platforma va fi disponibilă din nou în curând.
            </p>
          </div>

          {/* Admin Bypass Form Toggle */}
          <div className="pt-4">
            {!showAdminInput ? (
              <button
                onClick={() => setShowAdminInput(true)}
                type="button"
                className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>Ești administrator? Introdu cheia de acces</span>
              </button>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleBypass}
                className="rounded-3xl p-5 bg-zinc-900/80 backdrop-blur-xl border border-white/10 shadow-2xl space-y-3 text-left"
              >
                <label className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">
                  Cheie de Acces Administrator
                </label>

                <div className="relative">
                  <input
                    type="password"
                    placeholder="Introdu parola..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-black/50 py-3 px-4 text-xs font-bold text-white placeholder:text-zinc-600 outline-none focus:border-[#c8f044] focus:ring-1 focus:ring-[#c8f044]"
                    autoFocus
                  />
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-xs font-bold text-rose-400 pt-1">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || !password}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] py-3 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.2)] disabled:opacity-40 cursor-pointer"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <span>Accesează Platforma</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-[11px] font-semibold text-zinc-600">
        &copy; {new Date().getFullYear()} Reznex. Toate drepturile rezervate.
      </footer>

    </div>
  );
}