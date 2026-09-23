"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  User, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles, 
  UserPlus,
  Wand2,
  Check,
  X
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useTranslations } from "@/context/LocaleContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

type StatusType = "idle" | "checking" | "taken" | "available";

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

// ─── COMPONENTĂ CÂMP EMAIL CU AUTOCOMPLETE ȘI TASTATURĂ ──────────────────

function EmailFieldWithSuggestions({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const atIndex = value.indexOf("@");
  const showSuggestions = atIndex !== -1;
  const usernamePart = showSuggestions ? value.slice(0, atIndex) : value;
  const domainQuery = showSuggestions ? value.slice(atIndex + 1).toLowerCase() : "";

  const filteredDomains = EMAIL_DOMAINS.filter((domain) =>
    domain.startsWith(domainQuery)
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [domainQuery]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (domain: string) => {
    onChange(`${usernamePart}@${domain}`);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || !showSuggestions || filteredDomains.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredDomains.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredDomains.length) % filteredDomains.length);
    } else if (e.key === "Enter" || e.key === "Tab") {
      if (filteredDomains[selectedIndex]) {
        e.preventDefault();
        handleSelect(filteredDomains[selectedIndex]);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div className="space-y-1.5 relative" ref={containerRef}>
      <label htmlFor="email" className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider">
        Email
      </label>
      <div className="relative flex items-center">
        <Mail className="pointer-events-none absolute left-4 h-4 w-4 text-zinc-400 z-10" />
        <input
          id="email"
          type="email"
          value={value}
          onKeyDown={handleKeyDown}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="nume@exemplu.com"
          autoComplete="off"
          className="w-full rounded-2xl border border-zinc-200/80 bg-white/80 py-3.5 pl-11 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 shadow-xs"
        />
      </div>

      <AnimatePresence>
        {isOpen && showSuggestions && filteredDomains.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 right-0 top-full mt-1.5 z-50 overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-1.5 shadow-[0_15px_35px_rgba(0,0,0,0.08)] backdrop-blur-xl"
          >
            <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-zinc-400 flex justify-between">
              <span>Alege un furnizor</span>
              <span className="text-[9px] text-zinc-400 font-normal">Săgeți + Enter</span>
            </div>
            <div className="space-y-0.5">
              {filteredDomains.map((domain, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => handleSelect(domain)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#c8f044] text-black font-bold shadow-xs"
                        : "text-zinc-700 hover:bg-zinc-100"
                    }`}
                  >
                    <span>{usernamePart}</span>
                    <span className={isSelected ? "text-black/70" : "text-zinc-400"}>
                      @{domain}
                    </span>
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

// ─── COMPONENTĂ INDICATOR COMPLEXITATE PAROLĂ ────────────────────────────

function PasswordStrengthIndicator({ password }: { password: string }) {
  if (!password) return null;

  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const score = [hasMinLength, hasNumber, hasSpecialChar, password.length >= 12].filter(Boolean).length;

  const getLabel = () => {
    if (score <= 1) return { text: "Slabă", color: "bg-rose-500", textColor: "text-rose-600" };
    if (score === 2) return { text: "Medie", color: "bg-amber-500", textColor: "text-amber-600" };
    if (score === 3) return { text: "Bună", color: "bg-emerald-500", textColor: "text-emerald-600" };
    return { text: "Excelentă", color: "bg-[#c8f044]", textColor: "text-zinc-900" };
  };

  const status = getLabel();

  return (
    <div className="space-y-2 pt-1 animate-in fade-in duration-200">
      <div className="flex items-center justify-between text-[10px] font-bold">
        <span className="text-zinc-400 uppercase tracking-wider">Complexitate</span>
        <span className={status.textColor}>{status.text}</span>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <div
            key={step}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              step <= score ? status.color : "bg-zinc-100"
            }`}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-semibold text-zinc-500 pt-0.5">
        <span className={`flex items-center gap-1 ${hasMinLength ? "text-emerald-600 font-bold" : ""}`}>
          {hasMinLength ? <Check className="h-3 w-3 stroke-[3]" /> : <X className="h-3 w-3 text-rose-500" />}
          Min. 8 caractere
        </span>
        <span className={`flex items-center gap-1 ${hasNumber ? "text-emerald-600 font-bold" : ""}`}>
          {hasNumber ? <Check className="h-3 w-3 stroke-[3]" /> : <X className="h-3 w-3 text-rose-500" />}
          O cifră
        </span>
        <span className={`flex items-center gap-1 ${hasSpecialChar ? "text-emerald-600 font-bold" : ""}`}>
          {hasSpecialChar ? <Check className="h-3 w-3 stroke-[3]" /> : <X className="h-3 w-3 text-rose-500" />}
          Simbol special
        </span>
      </div>
    </div>
  );
}

// ─── COMPONENTA PRINCIPALĂ REGISTER ──────────────────────────────────────

export default function RegisterPage() {
  const t = useTranslations();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [usernameStatus, setUsernameStatus] = useState<StatusType>("idle");
  const [emailStatus, setEmailStatus] = useState<StatusType>("idle");
  const [shakeCard, setShakeCard] = useState(false);

  // Verificări stricte pentru securitatea parolei
  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const isPasswordValid = hasMinLength && hasNumber && hasSpecialChar;

  const triggerErrorShake = (msg: string) => {
    setError(msg);
    setShakeCard(true);
    setTimeout(() => setShakeCard(false), 500);
  };

  const generateStrongPassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let newPassword = "";
    for (let i = 0; i < 16; i++) {
      newPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(newPassword);
    setConfirmPassword(newPassword);
    setShowPassword(true);
    setShowConfirmPassword(true);
  };

  // Live Username Check cu Debounce
  useEffect(() => {
    if (!username || username.trim().length < 3) {
      setUsernameStatus("idle");
      return;
    }

    setUsernameStatus("checking");

    const timeout = setTimeout(async () => {
      try {
        const { data } = await supabase
          .from("profiles")
          .select("username")
          .eq("username", username.trim())
          .maybeSingle();

        if (data) {
          setUsernameStatus("taken");
        } else {
          setUsernameStatus("available");
        }
      } catch (err) {
        setUsernameStatus("idle");
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [username]);

  // Live Email Check cu Debounce
  useEffect(() => {
    if (!email || !email.includes("@") || email.length < 5) {
      setEmailStatus("idle");
      return;
    }

    setEmailStatus("checking");

    const timeout = setTimeout(async () => {
      try {
        const res = await fetch("/api/check-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        });

        const data = await res.json();

        if (data.exists) {
          setEmailStatus("taken");
        } else {
          setEmailStatus("available");
        }
      } catch (err) {
        setEmailStatus("idle");
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [email]);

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
        triggerErrorShake(error.message);
        setLoading(false);
      }
    } catch (err: any) {
      setLoading(false);
      triggerErrorShake("A apărut o eroare la autentificarea cu Google.");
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
        triggerErrorShake(error.message);
        setLoading(false);
      }
    } catch (err: any) {
      setLoading(false);
      triggerErrorShake("A apărut o eroare la autentificarea cu GitHub.");
    }
  };

  const handleRegister = async () => {
    setError("");
    setSuccess("");

    if (!username || !email || !password || !confirmPassword) {
      triggerErrorShake("Te rugăm să completezi toate câmpurile.");
      return;
    }

    if (!isPasswordValid) {
      triggerErrorShake("Parola trebuie să conțină cel puțin 8 caractere, o cifră și un simbol special.");
      return;
    }

    if (!acceptedTerms) {
      triggerErrorShake("Trebuie să accepți Termenii și Politica de confidențialitate.");
      return;
    }

    if (usernameStatus === "taken") {
      triggerErrorShake("Acest username este deja folosit.");
      return;
    }

    if (emailStatus === "taken") {
      triggerErrorShake("Acest email este deja folosit.");
      return;
    }

    if (password !== confirmPassword) {
      triggerErrorShake("Parolele nu coincid.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
      },
    });

    setLoading(false);

    if (error) {
      const msg = error.message?.toLowerCase?.() || "";
      if (
        msg.includes("user already registered") ||
        msg.includes("already registered")
      ) {
        triggerErrorShake("Acest email este deja folosit.");
        return;
      }
      triggerErrorShake("Nu s-a putut crea contul.");
      return;
    }

    setSuccess("Cont creat! Verifică emailul.");
  };

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#c8f044] selection:text-black relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-32 pb-16 px-4 sm:px-6 flex-1 flex items-center justify-center">
        <div className="w-full max-w-[460px] mx-auto">
          
          {/* HEADER HERO */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center space-y-3 mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 bg-white/80 shadow-sm backdrop-blur-md">
              <UserPlus className="h-4 w-4 text-zinc-900" />
              <span className="text-[11px] font-black uppercase tracking-widest text-zinc-500">
                {t("auth.newMember", "membru nou")}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950">
              {t("auth.createAccount", "creează un cont.")}
            </h1>

            <p className="text-xs sm:text-sm font-semibold text-zinc-500 leading-relaxed max-w-xs mx-auto">
              {t("auth.registerDescription", "intră în comunitatea Reznex și începe să publici proiectele tale.")}
            </p>
          </motion.div>

          {/* CARD PRINCIPAL REGISTER */}
          <motion.div 
            initial="hidden"
            animate={shakeCard ? { x: [-10, 10, -8, 8, -4, 4, 0] } : "visible"}
            transition={{ duration: 0.4 }}
            variants={fadeInUp}
            className="relative"
          >
            <ScatteredGlassBadge variant="lime" className="-top-5 -right-2 sm:-right-3" rotateDeg={5} delay={0.1}>
              <Sparkles size={14} /> Reznex Join
            </ScatteredGlassBadge>

            <div className="rounded-3xl p-6 sm:p-8 bg-white/85 backdrop-blur-2xl border border-white shadow-[0_15px_45px_rgba(0,0,0,0.03)] space-y-5">
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                
                {/* Username */}
                <div>
                  <FormField
                    id="username"
                    label={t("auth.usernameLabel", "Nume utilizator")}
                    type="text"
                    placeholder="ex: maker_ionescu"
                    icon={User}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                  {usernameStatus === "checking" && (
                    <p className="text-[11px] text-zinc-400 mt-1.5 font-bold">{t("auth.checkingUsername", "Se verifică username-ul...")}</p>
                  )}
                  {usernameStatus === "available" && (
                    <p className="text-[11px] text-emerald-600 mt-1.5 font-bold flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {t("auth.usernameAvailable", "Username disponibil")}
                    </p>
                  )}
                  {usernameStatus === "taken" && (
                    <p className="text-[11px] text-rose-600 mt-1.5 font-bold flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" /> {t("auth.usernameTaken", "Username deja folosit")}
                    </p>
                  )}
                </div>

                {/* Email cu Autocomplete */}
                <div>
                  <EmailFieldWithSuggestions
                    value={email}
                    onChange={(newEmail) => setEmail(newEmail)}
                  />
                  {emailStatus === "checking" && (
                    <p className="text-[11px] text-zinc-400 mt-1.5 font-bold">{t("auth.checkingEmail", "Se verifică emailul...")}</p>
                  )}
                  {emailStatus === "available" && (
                    <p className="text-[11px] text-emerald-600 mt-1.5 font-bold flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {t("auth.emailAvailable", "Email disponibil")}
                    </p>
                  )}
                  {emailStatus === "taken" && (
                    <p className="text-[11px] text-rose-600 mt-1.5 font-bold flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" /> {t("auth.emailTaken", "Email deja folosit")}
                    </p>
                  )}
                </div>

                {/* Parolă + Generator */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider">
                      {t("auth.password", "Parolă")}
                    </span>
                    <button
                      type="button"
                      onClick={generateStrongPassword}
                      className="text-[10px] font-bold text-zinc-500 hover:text-black flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Wand2 className="h-3 w-3 text-[#a2cc14]" /> {t("auth.generatePassword", "Generază parolă sigură")}
                    </button>
                  </div>
                  <FormField
                    id="password"
                    label=""
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    icon={Lock}
                    trailingIcon={showPassword ? EyeOff : Eye}
                    onTrailingIconClick={() => setShowPassword(!showPassword)}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <PasswordStrengthIndicator password={password} />
                </div>

                {/* Confirmă parola */}
                <FormField
                  id="confirm-password"
                  label={t("auth.confirmPassword", "Confirmă parola")}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••••••"
                  icon={Lock}
                  trailingIcon={showConfirmPassword ? EyeOff : Eye}
                  onTrailingIconClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                {/* Bifa Termeni */}
                <label
                  htmlFor="accept-terms"
                  className="flex cursor-pointer items-start gap-2.5 text-xs text-zinc-600 font-bold pt-1 select-none"
                >
                  <input
                    id="accept-terms"
                    type="checkbox"
                    required
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded-md border-zinc-300 text-zinc-950 focus:ring-zinc-950 accent-zinc-950 cursor-pointer"
                  />
                  <span className="leading-relaxed">
                    Accept{" "}
                    <a href="/terms" className="font-black text-zinc-950 underline decoration-zinc-300 underline-offset-2 hover:text-[#a2cc14] transition-colors">
                      {t("common.terms", "Termenii")}
                    </a>{" "}
                    și{" "}
                    <a href="/privacy" className="font-black text-zinc-950 underline decoration-zinc-300 underline-offset-2 hover:text-[#a2cc14] transition-colors">
                      Politica de confidențialitate
                    </a>
                  </span>
                </label>

                {/* Mesaj Eroare */}
                {error && (
                  <div className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/80 p-3.5 text-xs font-bold text-rose-600 animate-in fade-in">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    <span>{error}</span>
                  </div>
                )}
                
                {/* Mesaj Succes */}
                {success && (
                  <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs font-bold text-emerald-700 animate-in fade-in">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{success}</span>
                  </div>
                )}

                {/* Buton Trimitere */}
                <button
                  type="button"
                  onClick={handleRegister}
                  disabled={loading || usernameStatus === "taken" || emailStatus === "taken" || !acceptedTerms || !isPasswordValid}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c8f044] hover:bg-[#b5db30] py-3.5 text-xs font-black text-black transition-all shadow-[0_10px_25px_rgba(200,240,68,0.35)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                >
                  {loading ? (
                    <>
                      <span>Se creează contul...</span>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
                    </>
                  ) : (
                    <>
                      <span>{t("auth.create", "Creează cont")}</span>
                      <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                    </>
                  )}
                </button>
              </form>

              {/* Separator */}
              <div className="my-5 flex items-center gap-4">
                <div className="h-px flex-1 bg-zinc-200/60" />
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">sau</span>
                <div className="h-px flex-1 bg-zinc-200/60" />
              </div>

              {/* GitHub */}
              <button
                type="button"
                onClick={handleGithubLogin}
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-3 rounded-2xl border border-zinc-950 bg-zinc-950 py-3 text-xs font-extrabold text-white shadow-sm hover:bg-zinc-800 transition-all active:scale-[0.98] cursor-pointer disabled:opacity-60 mb-2.5"
              >
                <GithubIcon className="h-4 w-4 fill-white" />
                <span>{t("auth.continueGithub", "Continuă cu GitHub")}</span>
              </button>

              {/* Google */}
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/90 py-3 text-xs font-extrabold text-zinc-800 shadow-xs hover:bg-zinc-50 hover:border-zinc-300 transition-all active:scale-[0.98] cursor-pointer disabled:opacity-60"
              >
                <GoogleIcon />
                <span>{t("auth.continueGoogle", "Continuă cu Google")}</span>
              </button>

              {/* Link Sign In */}
              <p className="pt-2 text-center text-xs text-zinc-500 font-bold">
                Ai deja cont?{" "}
                <Link 
                  href="/login" 
                  className="font-black text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:text-[#a2cc14] transition-colors"
                >
                  Autentifică-te
                </Link>
              </p>

            </div>
          </motion.div>

          {/* Footnote */}
          <p className="mt-6 text-center text-[10px] font-semibold leading-relaxed text-zinc-400">
            După înregistrare vei primi un email pentru confirmarea contului.
          </p>

        </div>
      </main>
    </div>
  );
}

// ─── COMPONENTĂ CÂMP FORMULAR GENERICA ───────────────────────────────────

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
  label?: string;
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
      {label && (
        <label htmlFor={id} className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider">
          {label}
        </label>
      )}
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
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.28 1.48-1.13 2.73-2.4 3.58v2.98h3.89c2.28-2.1 3.53-5.19 3.53-8.8z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.89-2.98c-1.08.72-2.46 1.15-4.04 1.15-3.11 0-5.74-2.1-6.68-4.92H1.3v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.32 14.35a7.2 7.2 0 010-4.7V6.56H1.3a12 12 0 000 10.88l4.02-3.09z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.3 6.56l4.02 3.09C6.26 6.87 8.89 4.77 12 4.77z" />
    </svg>
  );
}