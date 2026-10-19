"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, MotionConfig, Variants } from "framer-motion";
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
  KeyRound
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── ANIMAȚII FRAMER MOTION ───────────────────────────────────────────────

const fadeInUp: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
};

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
    <MotionConfig reducedMotion="user">
    <div className={`${inter.variable} min-h-screen bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>

      <Navbar />

      <main className="relative z-10 py-12 px-4 sm:px-8 sm:py-20 flex-1 flex items-center justify-center">
        <div className="w-full max-w-[480px] mx-auto">
          
          {/* HEADER HERO */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center space-y-3 mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-white/[0.08] bg-white/80 dark:bg-[#121215]/80 shadow-sm backdrop-blur-md">
              <KeyRound className="h-4 w-4 text-zinc-900 dark:text-white" />
              <span className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                {t("forgot.badge", "recuperare cont")}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-zinc-950 dark:text-white">
              {t("forgot.title", "ai uitat parola?")}
            </h1>

            <p className="text-base font-normal text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-sm mx-auto">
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

            <div className="rounded-[28px] p-5 sm:rounded-[32px] sm:p-9 bg-white dark:bg-[#161619] border border-zinc-200/80 dark:border-white/10 shadow-[0_16px_64px_-32px_rgba(0,0,0,0.16)] dark:shadow-none space-y-5">
              
              <form onSubmit={handleReset} className="space-y-4">
                
                {/* Email Input */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-900 dark:text-zinc-200">
                    {t("forgot.labelEmail", "Adresă email")}
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                    <input
                      id="email"
                      autoComplete="email"
                      type="email"
                      placeholder={t("forgot.placeholderEmail", "nume@exemplu.com")}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loading}
                      className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 py-3.5 pl-11 pr-4 text-base font-normal text-zinc-900 dark:text-white placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-4 focus:ring-[#facc15]/25 dark:focus:border-white/30 shadow-xs disabled:opacity-60 dark:border-white/10 dark:bg-zinc-900/80 dark:placeholder:text-zinc-400"
                    />
                  </div>
                </div>

                {/* Eroare */}
                {error && (
                  <div role="alert" className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/80 p-3.5 text-sm font-medium text-rose-600  dark:border-rose-400/25 dark:bg-rose-950/30 dark:text-rose-300 ">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Mesaj Succes */}
                {message && (
                  <div role="status" className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-sm font-medium text-emerald-700  dark:border-emerald-400/25 dark:bg-emerald-950/30 dark:text-emerald-300 ">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5 dark:text-emerald-300 " />
                    <span className="leading-relaxed">{message}</span>
                  </div>
                )}

                {/* Buton Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#facc15] hover:bg-[#eab308] min-h-12 px-4 py-3.5 text-[15px] font-medium text-black transition-[background-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-white motion-reduce:transform-none active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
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
              <div className="pt-4 border-t border-zinc-200/60 dark:border-white/[0.08] text-center">
                <Link
                  href="/login"
                  className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors group"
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
    </MotionConfig>
  );
}
