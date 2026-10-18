"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ArrowRight, AlertCircle, Loader2, KeyRound, Wrench } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

export default function MaintenanceLoginPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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
      const res = await fetch("/api/maintenance-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push("/");
        router.refresh();
      } else {
        setError(tr("Cheie de acces incorectă.", "That access key is incorrect."));
      }
    } catch (err) {
      setError(tr("A apărut o eroare la verificare.", "We couldn’t verify the access key. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white font-sans relative flex flex-col justify-between overflow-hidden selection:bg-[#c8f044] selection:text-black">
      
      {/* GLOW-URI ŞI LINIUŢE RETICULARE BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{
            backgroundImage: `radial-gradient(#fff 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
        <div className="w-[500px] h-[500px] bg-[#c8f044]/10 blur-[160px] rounded-full" />
      </div>

      {/* HEADER CU LOGO REZNEX */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image 
            src="/logo.png" 
            alt="Reznex Logo" 
            width={130} 
            height={36} 
            className="h-8 w-auto object-contain" 
            priority 
          />
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[11px] font-bold text-zinc-400 backdrop-blur-md dark:bg-zinc-900/5">
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          {tr("Mentenanță În Curs", "Maintenance in progress")}
        </div>
      </header>

      {/* CONTINUT PRINCIPAL VIZIBIL DE VIZITATORI */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md mx-auto text-center space-y-8">
          
          {/* ICONIŢĂ CENTRALĂ */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center justify-center h-20 w-20 rounded-3xl bg-zinc-900/90 border border-white/10 text-[#c8f044] shadow-[0_0_40px_rgba(200,240,68,0.12)] relative"
          >
            <Wrench className="h-9 w-9" />
          </motion.div>

          {/* MESAJUL PENTRU UTILIZATORI */}
          <motion.div 
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="space-y-3"
          >
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              {tr("Reznex este în mentenanță", "Reznex is under maintenance")}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-zinc-400 max-w-sm mx-auto leading-relaxed">
              {tr("Efectuăm optimizări și actualizări de sistem. Platforma va fi disponibilă din nou în cel mai scurt timp.", "We’re making improvements and updating our systems. Reznex will be back as soon as possible.")}
            </p>
          </motion.div>

          {/* SECTIUNEA PENTRU ADMINISTRATOR (DISCRETĂ) */}
          <motion.div 
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="pt-2"
          >
            {!showAdminInput ? (
              <button
                onClick={() => setShowAdminInput(true)}
                type="button"
                className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-[#c8f044] transition-colors duration-200 cursor-pointer group dark:text-zinc-400 "
              >
                <KeyRound className="h-3.5 w-3.5 group-hover:rotate-45 transition-transform duration-300" />
                <span>{tr("Ești administrator? Introdu cheia de acces", "Administrator? Enter your access key")}</span>
              </button>
            ) : (
              <AnimatePresence>
                <motion.form
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onSubmit={handleBypass}
                  className="rounded-3xl p-6 bg-zinc-900/90 backdrop-blur-xl border border-white/10 shadow-2xl space-y-4 text-left relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                      <Lock className="h-3 w-3 text-[#c8f044]" />
                      {tr("Acces Privat Administrator", "Private administrator access")}
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowAdminInput(false)}
                      className="text-[10px] font-bold text-zinc-500 hover:text-white transition-colors dark:text-zinc-400"
                    >
                      {tr("Închide", "Close")}
                    </button>
                  </div>

                  <div className="relative">
                    <input
                      type="password"
                      placeholder={tr("Introdu cheia de acces...", "Enter your access key...")}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-black/60 py-3.5 px-4 text-xs font-bold text-white placeholder:text-zinc-600 outline-none transition-all focus:border-[#c8f044] focus:ring-1 focus:ring-[#c8f044] dark:placeholder:text-zinc-400"
                      autoFocus
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-500/20 p-3 text-xs font-bold text-rose-400">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading || !password}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] py-3.5 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.2)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin stroke-[2.5]" />
                    ) : (
                      <>
                        <span>{tr("Intră pe site", "Enter site")}</span>
                        <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                      </>
                    )}
                  </button>
                </motion.form>
              </AnimatePresence>
            )}
          </motion.div>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 py-6 text-center text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 ">
        &copy; {new Date().getFullYear()} Reznex. {tr("Toate drepturile rezervate.", "All rights reserved.")}
      </footer>

    </div>
  );
}
