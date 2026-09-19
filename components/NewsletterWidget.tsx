"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Mail, Send, CheckCircle2, Sparkles, ShieldCheck, AlertCircle } from "lucide-react";
import { triggerHaptic } from "@/lib/audio-haptics";

export default function NewsletterWidget({ className = "" }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Introdu o adresă de email validă.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    triggerHaptic("send");

    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        triggerHaptic("success");
        setIsSuccess(true);
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#facc15", "#eab308", "#10b981", "#000000"],
        });
      } else {
        setErrorMsg(data.error || "A apărut o eroare la abonare.");
      }
    } catch (err) {
      setErrorMsg("Eroare de rețea. Te rugăm să încerci din nou.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`p-6 sm:p-8 rounded-3xl bg-zinc-950 text-white border border-zinc-800/90 shadow-2xl relative overflow-hidden ${className}`}>
      {/* Background Subtle Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 blur-[90px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-[#facc15] font-black text-[10px] uppercase tracking-wider">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>REZNEX NEWSLETTER</span>
        </div>

        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            Noutățile din tehnologie &amp; RF, o dată la 4 zile.
          </h3>
          <p className="text-xs sm:text-sm font-medium text-zinc-400 leading-relaxed">
            Primește în inbox top proiecte cu ESP32, ghiduri de cybersecurity și noutăți din comunitate. Fără spam, doar conținut tehnic curat.
          </p>
        </div>

        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 space-y-1 text-xs font-bold"
          >
            <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Verifică-ți Inbox-ul! 📩</span>
            </div>
            <p className="text-zinc-300 font-medium">
              Am trimis un link de confirmare la <span className="text-amber-400 font-extrabold">{email}</span>. Apasă pe el pentru a activa abonarea gratuită!
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nume@domeniu.ro"
                  className="w-full bg-zinc-900/90 border border-zinc-700/80 rounded-2xl px-4 py-3 pl-10 text-xs font-semibold text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
                />
                <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#facc15] hover:bg-[#ebd024] text-black font-black text-xs transition-all duration-200 shadow-md active:scale-95 disabled:opacity-50 cursor-pointer shrink-0"
              >
                <span>{isSubmitting ? "Se trimite..." : "Abonează-te Gratuit"}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {errorMsg && (
              <div className="text-rose-400 text-xs font-bold flex items-center gap-1.5 pt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex items-center gap-4 text-[11px] font-semibold text-zinc-400 pt-1">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                0% Spam (Double Opt-In)
              </span>
              <span>•</span>
              <span>Deabonare în 1-click oricând</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

