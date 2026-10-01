"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import {
  Lock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  Sparkles,
} from "lucide-react";
import { useTranslations } from "@/context/LocaleContext";
import { createClient } from "@/lib/supabase";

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

// ─── BACKGROUND REZNEX ────────────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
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

// ─── PAGINA RESET PASSWORD ────────────────────────────────────────────────

export default function ResetPasswordPage() {
  const t = useTranslations();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [checking, setChecking] = useState(true);
  const [pendingTokenHash, setPendingTokenHash] = useState<string | null>(null);
  const [verifyingLink, setVerifyingLink] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      const searchParams = new URLSearchParams(window.location.search);
      const recoveryError = searchParams.get("error");
      if (recoveryError === "invalid_recovery_link") {
        setError(t("auth.resetRecoveryError", "Linkul de resetare a expirat sau nu mai este valid. Cere un link nou pentru a continua."));
        setChecking(false);
        return;
      }

      const tokenHash = searchParams.get("token_hash");
      if (tokenHash && searchParams.get("type") === "recovery") {
        setPendingTokenHash(tokenHash);
        setChecking(false);
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session && mounted) {
        setReady(true);
        setChecking(false);
        return;
      }

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((event, currentSession) => {
        if (!mounted) return;

        if (currentSession || event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") {
          setReady(true);
          setChecking(false);
        } else {
          const timer = setTimeout(() => {
            if (mounted && !ready) {
            setError(t("auth.resetExpired", "Sesiune lipsă sau link expirat. Te rugăm să soliciți un link nou din pagina de autentificare."));
              setChecking(false);
            }
          }, 1500);
          return () => clearTimeout(timer);
        }
      });

      return subscription;
    };

    let authSubscription: { unsubscribe: () => void } | null = null;

    initializeAuth().then((sub) => {
      if (sub) authSubscription = sub;
    });

    return () => {
      mounted = false;
      if (authSubscription) {
        authSubscription.unsubscribe();
      }
    };
  }, [ready]);

  const handleVerifyRecoveryLink = async () => {
    if (!pendingTokenHash || verifyingLink) return;
    setVerifyingLink(true);
    setError("");

    const { error: verifyError } = await supabase.auth.verifyOtp({
      token_hash: pendingTokenHash,
      type: "recovery",
    });

    setVerifyingLink(false);
    if (verifyError) {
      setPendingTokenHash(null);
      setError(t("auth.resetRecoveryError", "Linkul de resetare a expirat sau nu mai este valid. Cere un link nou pentru a continua."));
      return;
    }

    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete("token_hash");
    cleanUrl.searchParams.delete("type");
    window.history.replaceState(null, "", `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
    setPendingTokenHash(null);
    setReady(true);
  };

  const handleUpdate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    setMessage("");

    if (!password || !confirm) {
      setError(t("auth.errorRequiredBoth", "Te rugăm să completezi ambele câmpuri."));
      return;
    }

    if (password !== confirm) {
      setError(t("auth.errorMismatch", "Parolele nu coincid."));
      return;
    }

    if (password.length < 12) {
      setError(t("auth.errorShort", "Parola trebuie să aibă cel puțin 12 caractere."));
      return;
    }

    setLoading(true);

    const { error: updateError } = await supabase.auth.updateUser({
      password,
    });

    if (updateError) {
      setLoading(false);
      setError(updateError.message);
      return;
    }

    setLoading(false);
    setMessage(t("auth.resetSuccess", "Parola a fost schimbată cu succes! Acum te poți autentifica."));
    setPassword("");
    setConfirm("");

    await supabase.auth.signOut();
  };

  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#c8f044] selection:text-black relative flex flex-col items-center justify-center px-4 py-12 overflow-hidden`}
    >
      <ReznexBackgroundLogo />

      <main className="relative z-10 w-full max-w-[440px]">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="relative">
          <ScatteredGlassBadge variant="lime" className="-top-5 -right-3" rotateDeg={5} delay={0.1}>
            <Sparkles size={14} /> {t("auth.resetBadge", "Securitate")}
          </ScatteredGlassBadge>

          <div className="rounded-3xl p-6 sm:p-10 bg-white/85 backdrop-blur-2xl border border-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] space-y-6">
            {/* Header / Logo */}
            <div className="flex flex-col items-center text-center space-y-3">
              <a href="/" className="inline-block transition-transform hover:scale-105 cursor-pointer">
                <Image
                  src="/logo.png"
                  alt="Reznex Logo"
                  width={260}
                  height={70}
                  priority
                  className="h-12 w-auto object-contain"
                />
              </a>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 bg-white/80 shadow-xs">
                <KeyRound className="h-3.5 w-3.5 text-zinc-900" />
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                  {t("forgot.badge", "recuperare cont")}
                </span>
              </div>

              <h1 className="text-2xl font-black tracking-tight text-zinc-950">
                {t("auth.resetTitle", "Setează noua parolă")}
              </h1>

              <p className="text-xs font-semibold text-zinc-500 leading-relaxed max-w-[310px]">
                {t("auth.resetSubtitle", "Alege o parolă sigură pe care să o folosești pentru accesarea contului tău Reznex.")}
              </p>
            </div>

            {/* Starea de Verificare */}
            {checking && (
              <div className="flex flex-col items-center justify-center py-8 gap-3 text-xs font-bold text-zinc-500 rounded-2xl border border-zinc-200/80 bg-white/60">
                <Loader2 className="h-5 w-5 animate-spin text-zinc-900" />
                <span>{t("auth.resetChecking", "Se autorizează sesiunea de resetare...")}</span>
              </div>
            )}

            {/* Formular Schimbare Parolă */}
            {!checking && ready && (
              <form onSubmit={handleUpdate} className="space-y-4">
                <div>
                  <label htmlFor="password" className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                    {t("auth.resetPassword", "Noua parolă")}
                  </label>
                  <div className="relative flex items-center">
                    <Lock className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      minLength={12}
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={loading}
                      className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 py-3.5 pl-11 pr-11 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs disabled:opacity-60"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirm" className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider mb-1.5">
                    {t("auth.resetConfirm", "Confirmă noua parolă")}
                  </label>
                  <div className="relative flex items-center">
                    <Lock className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
                    <input
                      id="confirm"
                      type={showConfirm ? "text" : "password"}
                      minLength={12}
                      placeholder="••••••••••••"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      disabled={loading}
                      className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 py-3.5 pl-11 pr-11 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs disabled:opacity-60"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-4 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/80 p-3.5 text-xs font-bold text-rose-600 animate-in fade-in">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    <span>{error}</span>
                  </div>
                )}

                {message && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs font-bold text-emerald-700 animate-in fade-in">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                    <span className="leading-relaxed">{message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] py-3.5 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.35)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <span>{t("auth.resetSaving", "Se salvează...")}</span>
                      <Loader2 className="h-4 w-4 animate-spin text-black" />
                    </>
                  ) : (
                    <>
                      <span>{t("auth.resetSubmit", "Schimbă parola")}</span>
                      <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                    </>
                  )}
                </button>
              </form>
            )}

            {!checking && !ready && pendingTokenHash && (
              <div className="space-y-3 text-center">
                <p className="text-sm font-semibold leading-relaxed text-zinc-600">
                  {t("auth.resetLinkReady", "Linkul este pregătit. Continuă pentru a confirma că vrei să schimbi parola.")}
                </p>
                <button
                  type="button"
                  onClick={handleVerifyRecoveryLink}
                  disabled={verifyingLink}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#c8f044] px-5 text-sm font-black text-black transition hover:bg-[#b5db30] disabled:pointer-events-none disabled:opacity-60"
                >
                  {verifyingLink ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                  {verifyingLink
                    ? t("auth.resetVerifyingLink", "Se verifică linkul...")
                    : t("auth.resetVerifyLink", "Continuă în siguranță")}
                </button>
              </div>
            )}

            {/* Eroare Sesiune Expirată / Invalida */}
            {!checking && !ready && error && (
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex items-start gap-2.5 text-left rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-xs font-bold text-rose-600">
                  <AlertCircle className="h-5 w-5 shrink-0 text-rose-500 mt-0.5" />
                  <span className="leading-relaxed">{error}</span>
                </div>
                <Link
                  href="/forgot-password"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-zinc-950 px-5 text-xs font-black text-white transition hover:bg-zinc-700"
                >
                  {t("auth.resetRequestNewLink", "Cere un link nou")}
                </Link>
              </div>
            )}

            {/* Link Înapoi la Autentificare */}
            <div className="pt-4 border-t border-zinc-100 text-center">
              <a
                href="/login"
                className="text-xs font-extrabold text-zinc-950 hover:text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition-colors cursor-pointer"
              >
                {t("auth.resetBackToLogin", "Mergi la Autentificare")}
              </a>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
