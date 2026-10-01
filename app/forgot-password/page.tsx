"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { 
  Mail, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ArrowLeft, 
  ArrowRight, 
  KeyRound, 
  Sparkles 
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── ANIMAȚII FRAMER MOTION ───────────────────────────────────────────────

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0, y: 20, rotate: -10 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: 0,
    transition: { type: "spring", stiffness: 260, damping: 14, delay: customDelay },
  }),
};

// ─── BACKGROUND SUBTIL REZNEX ──────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.015]" 
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], scale: [1, 1.05, 1] }}
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: "linear" },
          scale: { duration: 12, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[850px] h-[850px] sm:w-[1100px] sm:h-[1100px] relative opacity-[0.02] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Logo Background" fill priority className="object-contain" />
      </motion.div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[#c8f044]/10 blur-[180px] rounded-full" />
    </div>
  );
}

// ─── BADGE LIQUID GLASS ───────────────────────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "lime",
  rotateDeg = 0,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "lime" | "pink" | "dark" | "glass";
  rotateDeg?: number;
  delay?: number;
}) {
  const bgStyles = {
    lime: "bg-[#c8f044] text-black font-extrabold shadow-[0_12px_35px_rgba(200,240,68,0.45)] border border-[#e1f88a]",
    pink: "bg-[#ff9e99]/90 backdrop-blur-2xl text-black font-extrabold shadow-[0_12px_35px_rgba(255,158,153,0.35)] border border-[#ffc4c1]",
    dark: "bg-zinc-900/90 backdrop-blur-2xl text-white font-extrabold shadow-[0_14px_40px_rgba(0,0,0,0.6)] border border-white/20",
    glass: "bg-white/85 backdrop-blur-2xl text-zinc-950 font-extrabold shadow-[0_12px_35px_rgba(255,255,255,0.4)] border border-white",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10px" }}
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none cursor-pointer ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [rotateDeg, rotateDeg + 3, rotateDeg] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay * 0.2 }}
        whileHover={{ scale: 1.1, rotate: 0 }}
        className={`px-4 py-2 rounded-full text-xs sm:text-sm flex items-center gap-2 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── COMPONENTA PRINCIPALĂ FORGOT PASSWORD ─────────────────────────────────

export default function ForgotPasswordPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!email) {
      setError(t("forgot.errorRequired", "Te rugăm să introduci adresa de email."));
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    let requestError: string | null = null;
    try {
      const response = await fetch("/api/auth/password-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), locale }),
      });
      if (!response.ok) requestError = t("forgot.sendFailed", "Nu am putut trimite emailul acum. Încearcă din nou peste puțin timp.");
    } catch {
      requestError = t("forgot.sendFailed", "Nu am putut trimite emailul acum. Încearcă din nou peste puțin timp.");
    }

    setLoading(false);

    if (requestError) {
      setError(requestError);
      return;
    }

    setMessage(
      t("forgot.info", "Dacă există un cont asociat acestei adrese de email, vei primi în câteva minute un email cu instrucțiunile pentru resetarea parolei.")
    );
  };

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#c8f044] selection:text-black relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-32 pb-16 px-4 sm:px-6 flex-1 flex items-center justify-center">
        <div className="w-full max-w-[440px] mx-auto">
          
          {/* HEADER HERO */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center space-y-3 mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 bg-white/80 shadow-sm backdrop-blur-md">
              <KeyRound className="h-4 w-4 text-zinc-900" />
              <span className="text-[11px] font-black uppercase tracking-widest text-zinc-500">
                {t("forgot.badge", "recuperare cont")}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
              {t("forgot.title", "ai uitat parola?")}
            </h1>

            <p className="text-xs sm:text-sm font-semibold text-zinc-500 leading-relaxed max-w-xs mx-auto">
              {t("forgot.subtitle", "introdu adresa de email asociată contului și îți vom trimite instrucțiunile de resetare.")}
            </p>
          </motion.div>

          {/* CARD PRINCIPAL */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="relative"
          >
            <ScatteredGlassBadge variant="lime" className="-top-5 -right-2 sm:-right-3" rotateDeg={6} delay={0.1}>
              <Sparkles size={14} /> Forgot Password
            </ScatteredGlassBadge>

            <div className="rounded-3xl p-6 sm:p-8 bg-white/85 backdrop-blur-2xl border border-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] space-y-5">
              
              <form onSubmit={handleReset} className="space-y-4">
                
                {/* Email Input */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider">
                    {t("forgot.labelEmail", "Adresă email")}
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                    <input
                      id="email"
                      type="email"
                      placeholder={t("forgot.placeholderEmail", "nume@exemplu.com")}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loading}
                      className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Eroare */}
                {error && (
                  <div className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/80 p-3.5 text-xs font-bold text-rose-600 animate-in fade-in">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Mesaj Succes */}
                {message && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs font-bold text-emerald-700 animate-in fade-in">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                    <span className="leading-relaxed">{message}</span>
                  </div>
                )}

                {/* Buton Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] py-3.5 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.35)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin stroke-[2.5]" />
                      <span>{t("forgot.submitting", "Se trimite...")}</span>
                    </>
                  ) : (
                    <>
                      <span>{t("forgot.submit", "Trimite email de resetare")}</span>
                      <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                    </>
                  )}
                </button>
              </form>

              {/* Înapoi la login */}
              <div className="pt-4 border-t border-zinc-200/60 text-center">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 text-xs font-black text-zinc-600 hover:text-zinc-950 transition-colors group"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  <span>{t("forgot.backToLogin", "Înapoi la Autentificare")}</span>
                </Link>
              </div>

            </div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
