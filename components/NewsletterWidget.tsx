"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Mail, Send, CheckCircle2, AlertCircle, UserCheck } from "lucide-react";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";

// ICONIȚE SVG CUSTOM PREMIUM CREATE PENTRU REZNEX
function CustomSparkleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="16" height="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" fillOpacity="0.25" />
    </svg>
  );
}

function VerifiedShieldIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="16" height="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.8 17 5 19 5a1 1 0 0 1 1 1z" fill="currentColor" fillOpacity="0.15" />
      <path d="m9 12 2 2 4-4" strokeWidth="2.5" />
    </svg>
  );
}

function MailBadgeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="16" height="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="16" x="2" y="4" rx="4" fill="currentColor" fillOpacity="0.1" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export default function NewsletterWidget({ className = "" }: { className?: string }) {
  const { user } = useAuth();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const t = useTranslations();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isAlreadySubscribed, setIsAlreadySubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Autocompletare premium & verificare automată dacă e deja abonat
  useEffect(() => {
    if (user?.email) {
      if (!email) {
        setEmail(user.email);
      }

      // Verificare proactivă în baza de date Supabase
      fetch('/api/newsletter/subscribe')
        .then((res) => res.json())
        .then((data) => {
          if (data.isSubscribed) {
            setIsAlreadySubscribed(true);
          }
        })
        .catch(() => {});
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg(t("newsletter.invalid", "Introdu o adresă de email validă."));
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
        if (data.isAlreadySubscribed || (data.message && data.message.includes("deja abonat"))) {
          setIsAlreadySubscribed(true);
        } else {
          setIsSuccess(true);
          confetti({
            particleCount: 65,
            spread: 65,
            origin: { y: 0.8 },
            colors: ["#facc15", "#eab308", "#10b981", "#000000"],
          });
        }
      } else {
        setErrorMsg(locale === "en" && data.error ? "We couldn't subscribe you. Please try again." : data.error || t("newsletter.error", "A apărut o eroare la abonare."));
      }
    } catch (err) {
      setErrorMsg(t("newsletter.network", "Eroare de rețea. Te rugăm să încerci din nou."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`w-full max-w-2xl mx-auto p-4 sm:p-5 rounded-2xl bg-zinc-950 text-white border border-zinc-800/90 shadow-[0_12px_35px_rgba(0,0,0,0.12)] relative overflow-hidden ${className}`}>
      {/* Background Subtle Glows */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/10 blur-[75px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-emerald-400/5 blur-[70px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto space-y-3">
        {/* INSIGNĂ HEADER CU SVG CUSTOM */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-[#facc15] font-bold text-[9px] uppercase tracking-[0.12em]">
          <CustomSparkleIcon className="w-3 h-3 text-amber-400" />
          <span>REZNEX NEWSLETTER</span>
        </div>

        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
            {t("newsletter.title", "Noutățile din tehnologie & RF, direct în inbox.")}
          </h3>
          <p className="text-xs font-medium text-zinc-400 leading-relaxed max-w-2xl">
            {t("newsletter.description", "Proiecte, ghiduri și noutăți tehnice. Fără spam, doar conținut curat.")}
          </p>
        </div>

        {/* STARE 1: EJA ABONAT CONFIRMAT */}
        {isAlreadySubscribed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-300 space-y-1.5 text-xs font-bold"
          >
            <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0 text-amber-400" />
              <span>{t("newsletter.already", "Ești deja abonat la Reznex Newsletter!")} 🎉</span>
            </div>
            <p className="text-zinc-300 font-medium leading-relaxed">
              {tr("Adresa", "The address")} <span className="text-amber-300 font-extrabold">{email || user?.email}</span> {tr("este activă în baza noastră de date. Vei primi toate edițiile viitoare direct în inbox!", "is on our list. You'll receive future editions straight to your inbox!")}
            </p>
            <button
              onClick={() => setIsAlreadySubscribed(false)}
              className="text-[11px] text-zinc-400 hover:text-white underline transition-colors cursor-pointer pt-1 block"
            >
              {t("newsletter.subscribeAnother", "Vrei să abonezi o altă adresă de e-mail?")}
            </button>
          </motion.div>
        ) : isSuccess ? (
          /* STARE 2: TRIMIS EMAIL DE CONFIRMARE */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 space-y-1 text-xs font-bold"
          >
            <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{t("newsletter.confirm", "Verifică-ți Inbox-ul!")} 📩</span>
            </div>
            <p className="text-zinc-300 font-medium">
              {t("newsletter.confirmDescription", "Am trimis un link de confirmare la")} <span className="text-amber-400 font-extrabold">{email}</span>. {tr("Apasă pe el pentru a activa abonarea gratuită!", "Click it to confirm your free subscription!")}
            </p>
          </motion.div>
        ) : (
          /* STARE 3: FORMULAR ABONARE */
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* INSIGNĂ UTILIZATOR AUTENTIFICAT / AUTOCOMPLETARE PREMIUM */}
            {user?.email && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300 font-bold text-[11px]">
                <UserCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  {tr("Completat automat din contul tău:", "Filled in from your account:")} <strong className="text-white">{user.email}</strong>
                </span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tr("nume@domeniu.ro", "name@example.com")}
                  className={`w-full bg-zinc-900/90 border rounded-xl px-4 py-2.5 pl-10 text-xs font-semibold text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all ${
                    user?.email ? "border-amber-400/50 bg-amber-950/10" : "border-zinc-700/80"
                  }`}
                />
                <MailBadgeIcon className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3" />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#facc15] hover:bg-[#ebd024] text-black font-bold text-xs transition-all duration-200 shadow-md active:scale-95 disabled:opacity-50 cursor-pointer shrink-0"
              >
                <span>{isSubmitting ? tr("Se trimite...", "Submitting...") : tr("Abonează-te gratuit", "Subscribe for free")}</span>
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
              <span className="flex items-center gap-1">
                <VerifiedShieldIcon className="w-4 h-4 text-emerald-400" />
                0% Spam
              </span>
              <span>•</span>
              <span>{tr("Dezabonare cu un clic, oricând", "One-click unsubscribe, anytime")}</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
