"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  AlertCircle, 
  Sparkles, 
  ShieldCheck,
  Check,
  Fingerprint
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useTranslations } from "@/context/LocaleContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

const EMAIL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
  "proton.me"
];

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

// ─── COMPONENTA PRINCIPALĂ LOGIN ──────────────────────────────────────────

export default function LoginPage() {
  const t = useTranslations();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      // Traducem eroarea implicită Supabase într-un mesaj prietenos
      if (
        error.message.includes("Invalid login credentials") || 
        error.message.includes("invalid_credentials")
      ) {
        setError("Emailul sau parola introduse sunt incorecte.");
      } else if (error.message.includes("Email not confirmed")) {
        setError("Adresa de email nu a fost confirmată încă.");
      } else {
        setError("A apărut o eroare la autentificare. Încearcă din nou.");
      }
      return;
    }

    window.location.href = "/";
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setError(error.message);
        setLoading(false);
      }
    } catch (err: any) {
      setLoading(false);
      setError("A apărut o eroare la autentificarea cu Google.");
    }
  };

  const handleGithubLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "github",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setError(error.message);
        setLoading(false);
      }
    } catch (err: any) {
      setLoading(false);
      setError("A apărut o eroare la autentificarea cu GitHub.");
    }
  };

  const handlePasskeyLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const { data, error } = await supabase.auth.signInWithPasskey();

      if (error) {
        setLoading(false);
        let msg = error.message;
        if (msg.includes("not allowed") || msg.includes("denied permission") || error.name === "NotAllowedError") {
          msg = "Autentificarea a fost anulată de pe dispozitiv.";
        } else {
          msg = "Autentificarea cu Passkey a eșuat. Verifică dacă ai adăugat un passkey contului tău.";
        }
        setError(msg);
        return;
      }

      window.location.href = "/";
    } catch (err: any) {
      setLoading(false);
      let msg = err?.message || "";
      if (msg.includes("not allowed") || msg.includes("denied permission") || err?.name === "NotAllowedError") {
        setError("Autentificarea a fost anulată.");
      } else {
        setError("A apărut o eroare la autentificarea cu Passkey.");
      }
    }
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
              <ShieldCheck className="h-4 w-4 text-zinc-900" />
              <span className="text-[11px] font-black uppercase tracking-widest text-zinc-500">
                {t("auth.secure", "autentificare securizată")}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
              {t("auth.welcomeBack", "bine ai revenit.")}
            </h1>

            <p className="text-xs sm:text-sm font-semibold text-zinc-500 leading-relaxed max-w-xs mx-auto">
              {t("auth.loginDescription", "conectează-te pentru a publica proiecte, comenta și participa în comunitate.")}
            </p>
          </motion.div>

          {/* CARD PRINCIPAL LOGIN */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="relative"
          >
            <ScatteredGlassBadge variant="lime" className="-top-5 -right-2 sm:-right-3" rotateDeg={5} delay={0.1}>
              <Sparkles size={14} /> Reznex ID
            </ScatteredGlassBadge>

            <div className="rounded-3xl p-6 sm:p-8 bg-white/85 backdrop-blur-2xl border border-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] space-y-5">
              
              {/* MESAJ EROARE */}
              {error && (
                <div className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/80 p-3.5 text-xs font-bold text-rose-600 animate-in fade-in">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                  <span>{error}</span>
                </div>
              )}

              {/* FORMULAR */}
              <form onSubmit={handleLogin} className="space-y-4">
                
                {/* Email cu Auto-Suggest */}
                <EmailFormField
                  id="email"
                  label="Email"
                  placeholder="nume@exemplu.com"
                  icon={Mail}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onSelectDomain={(selectedEmail) => setEmail(selectedEmail)}
                />

                {/* Parolă */}
                <FormField
                  id="password"
                  label={t("auth.password", "Parolă")}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••••"
                  icon={Lock}
                  trailingIcon={showPassword ? EyeOff : Eye}
                  onTrailingIconClick={() => setShowPassword(!showPassword)}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                {/* Opțiuni suplimentare */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <label
                    htmlFor="remember-me"
                    className="flex cursor-pointer items-center gap-2 text-zinc-600 hover:text-zinc-950 font-bold transition-colors"
                  >
                    <input
                      id="remember-me"
                      type="checkbox"
                      className="h-4 w-4 rounded-md border-zinc-300 text-zinc-950 focus:ring-zinc-950 accent-zinc-950 cursor-pointer"
                    />
                    {t("auth.remember", "Ține-mă minte")}
                  </label>

                  <a
                    href="/forgot-password"
                    className="font-black text-zinc-500 hover:text-zinc-950 transition-colors"
                  >
                    {t("auth.forgot", "Ai uitat parola?")}
                  </a>
                </div>

                {/* Buton Autentificare */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] py-3.5 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.35)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <span>{t("auth.signingIn", "Se autentifică...")}</span>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                    </>
                  ) : (
                    <>
                      <span>{t("nav.login", "Autentificare")}</span>
                      <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                    </>
                  )}
                </button>
              </form>

              {/* Separator */}
              <div className="my-5 flex items-center gap-4">
                <div className="h-px flex-1 bg-zinc-200/60" />
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                  {t("common.or", "sau")}
                </span>
                <div className="h-px flex-1 bg-zinc-200/60" />
              </div>

              {/* Buton GitHub */}
              <button
                type="button"
                onClick={handleGithubLogin}
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-3 rounded-2xl border border-zinc-950 bg-zinc-950 py-3 text-xs font-extrabold text-white shadow-sm hover:bg-zinc-800 transition-all active:scale-[0.98] cursor-pointer disabled:opacity-60 mb-2.5"
              >
                <GithubIcon className="h-4 w-4 fill-white" />
                <span>{t("auth.github", "Continuă cu GitHub")}</span>
              </button>

              {/* Buton Google */}
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/90 py-3 text-xs font-extrabold text-zinc-800 shadow-xs hover:bg-zinc-50 hover:border-zinc-300 transition-all active:scale-[0.98] cursor-pointer disabled:opacity-60 mb-2.5"
              >
                <GoogleIcon />
                <span>{t("auth.google", "Continuă cu Google")}</span>
              </button>

              {/* Buton Passkey */}
              <button
                type="button"
                onClick={handlePasskeyLogin}
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/90 py-3 text-xs font-extrabold text-zinc-800 shadow-xs hover:bg-zinc-50 hover:border-zinc-300 transition-all active:scale-[0.98] cursor-pointer disabled:opacity-60"
              >
                <Fingerprint className="h-4 w-4" />
                {t("auth.passkey", "Conectează-te cu Passkey")}
              </button>

              {/* Sign up Link */}
              <p className="pt-2 text-center text-xs text-zinc-500 font-bold">
                {t("auth.noAccount", "Nu ai cont?")}{" "}
                <Link
                  href="/register"
                  className="font-black text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:text-[#a2cc14] transition-colors"
                >
                  {t("auth.createOne", "Creează unul")}
                </Link>
              </p>

            </div>
          </motion.div>

          {/* Disclaimer */}
          <p className="mt-6 text-center text-[10px] font-semibold leading-relaxed text-zinc-400">
            {t("auth.acceptLogin", "Prin autentificare accepți")}{" "}
            <a href="/terms" className="underline decoration-zinc-300 hover:text-zinc-600">
              {t("common.terms", "Termenii")}
            </a>{" "}
            și{" "}
            <a href="/privacy" className="underline decoration-zinc-300 hover:text-zinc-600">
              {t("common.privacy", "Politica de confidențialitate")}
            </a>
            .
          </p>

        </div>
      </main>
    </div>
  );
}

// ─── COMPONENTĂ CÂMP EMAIL CU DROPDOWN INTELIGENT ─────────────────────────

function EmailFormField({
  id,
  label,
  placeholder,
  icon: Icon,
  value,
  onChange,
  onSelectDomain,
}: {
  id: string;
  label: string;
  placeholder: string;
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectDomain: (email: string) => void;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Verificăm dacă utilizatorul a scris caracterul '@'
  const hasAtSymbol = value.includes("@");
  const [username, domainQuery] = hasAtSymbol ? value.split("@") : [value, ""];

  // Filtrăm domeniile în funcție de ce tastați după '@'
  const filteredDomains = EMAIL_DOMAINS.filter((domain) =>
    domain.toLowerCase().startsWith((domainQuery || "").toLowerCase())
  );

  const showSuggestions = isFocused && hasAtSymbol && username.length > 0 && filteredDomains.length > 0;

  // Închidem lista dacă utilizatorul dă click în afara componentei
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="space-y-1.5 relative">
      <label
        htmlFor={id}
        className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider"
      >
        {label}
      </label>
      
      <div className="relative flex items-center">
        <Icon className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
        <input
          id={id}
          type="email"
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs"
        />
      </div>

      {/* DROPDOWN SUGESTII POPULARE */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-0 right-0 top-full mt-2 z-50 overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-1.5 backdrop-blur-2xl shadow-[0_20px_40px_rgba(0,0,0,0.12)]"
          >
            <div className="px-3 py-1.5 text-[10px] font-black text-zinc-400 uppercase tracking-widest border-b border-zinc-100 mb-1">
              Completare automată
            </div>
            
            <div className="max-h-48 overflow-y-auto space-y-0.5 custom-scrollbar">
              {filteredDomains.map((domain) => {
                const fullEmail = `${username}@${domain}`;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => {
                      onSelectDomain(fullEmail);
                      setIsFocused(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-zinc-700 hover:text-black hover:bg-[#c8f044]/30 transition-all text-left cursor-pointer group"
                  >
                    <span className="truncate">
                      <span className="text-zinc-900">{username}</span>
                      <span className="text-[#88ad08] font-black">@{domain}</span>
                    </span>
                    <Check className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 text-zinc-900 transition-opacity" />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── COMPONENTĂ CÂMP FORMULAR GENERICĂ ───────────────────────────────────

function FormField({
  id,
  label,
  type,
  placeholder,
  icon: Icon,
  trailingIcon: TrailingIcon,
  onTrailingIconClick,
  value,
  onChange,
}: {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  icon: React.ComponentType<{ className?: string }>;
  trailingIcon?: React.ComponentType<{ className?: string }>;
  onTrailingIconClick?: () => void;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <Icon className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400" />
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full rounded-2xl border border-zinc-200/80 bg-white/80 py-3.5 pl-11 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs ${
            TrailingIcon ? "pr-11" : "pr-4"
          }`}
        />
        {TrailingIcon && (
          <button
            type="button"
            onClick={onTrailingIconClick}
            className="absolute right-4 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
            aria-label="Comută vizibilitatea parolei"
          >
            <TrailingIcon className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

// ─── GITHUB ICON ──────────────────────────────────────────────────────────

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

// ─── GOOGLE ICON ──────────────────────────────────────────────────────────

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.28 1.48-1.13 2.73-2.4 3.58v2.98h3.89c2.28-2.1 3.53-5.19 3.53-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.89-2.98c-1.08.72-2.46 1.15-4.04 1.15-3.11 0-5.74-2.1-6.68-4.92H1.3v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.32 14.35a7.2 7.2 0 010-4.7V6.56H1.3a12 12 0 000 10.88l4.02-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.3 6.56l4.02 3.09C6.26 6.87 8.89 4.77 12 4.77z"
      />
    </svg>
  );
}