"use client";

import Navbar from "@/src/components/Navbar";
import { Eye, EyeOff, Lock, Mail, User, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

type StatusType = "idle" | "checking" | "taken" | "available";

export default function RegisterPage() {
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
        // Redirecționăm către ruta de callback creată pentru Supabase SSR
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

  const handleRegister = async () => {
    setError("");
    setSuccess("");

    if (!username || !email || !password || !confirmPassword) {
      setError("Te rugăm să completezi toate câmpurile.");
      return;
    }

    if (!acceptedTerms) {
      setError("Trebuie să accepți Termenii și Politica de confidențialitate.");
      return;
    }

    if (usernameStatus === "taken") {
      setError("Acest username este deja folosit.");
      return;
    }

    if (emailStatus === "taken") {
      setError("Acest email este deja folosit.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Parolele nu coincid.");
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
        setError("Acest email este deja folosit.");
        return;
      }
      setError("Nu s-a putut crea contul.");
      return;
    }

    setSuccess("Cont creat! Verifică emailul.");
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-cyan-500 selection:text-white">
      <Navbar />

      <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 overflow-hidden">
        {/* Glow-uri Subtile de Fundal */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-cyan-200/40 to-blue-200/30 blur-[130px]" />
        <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[300px] w-[300px] rounded-full bg-slate-100/80 blur-[80px]" />

        {/* Card Principal */}
        <div className="relative z-10 w-full max-w-[460px] rounded-3xl border border-slate-100 bg-white/90 p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05),0_4px_12px_rgba(0,0,0,0.02)] backdrop-blur-xl">
          
          {/* Logo Reznex + Heading */}
          <div className="flex flex-col items-center text-center">
            <a href="/" className="mb-6 inline-block transition-transform hover:scale-105">
              <Image
                src="/logo.png"
                alt="Reznex Logo"
                width={280}
                height={70}
                priority
                className="h-14 w-auto object-contain"
              />
            </a>

            <h1 className="text-2xl font-black tracking-tight text-slate-950">
              Creează un cont
            </h1>
            <p className="mt-2 text-xs font-medium leading-relaxed text-slate-500 max-w-[310px]">
              Intră în comunitatea Reznex și începe să publici proiectele tale.
            </p>
          </div>

          {/* Form */}
          <form className="mt-8 flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <FormField
                id="username"
                label="Nume utilizator"
                type="text"
                placeholder="ex: maker_ionescu"
                icon={User}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              {usernameStatus === "checking" && (
                <p className="text-xs text-slate-400 mt-1.5 font-medium">Se verifică username-ul...</p>
              )}
              {usernameStatus === "available" && (
                <p className="text-xs text-emerald-600 mt-1.5 font-medium flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Username disponibil
                </p>
              )}
              {usernameStatus === "taken" && (
                <p className="text-xs text-rose-600 mt-1.5 font-medium flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" /> Username deja folosit
                </p>
              )}
            </div>

            <div>
              <FormField
                id="email"
                label="Email"
                type="email"
                placeholder="nume@exemplu.com"
                icon={Mail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {emailStatus === "checking" && (
                <p className="text-xs text-slate-400 mt-1.5 font-medium">Se verifică emailul...</p>
              )}
              {emailStatus === "available" && (
                <p className="text-xs text-emerald-600 mt-1.5 font-medium flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Email disponibil
                </p>
              )}
              {emailStatus === "taken" && (
                <p className="text-xs text-rose-600 mt-1.5 font-medium flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" /> Email deja folosit
                </p>
              )}
            </div>

            <FormField
              id="password"
              label="Parolă"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              icon={Lock}
              trailingIcon={showPassword ? EyeOff : Eye}
              onTrailingIconClick={() => setShowPassword(!showPassword)}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <FormField
              id="confirm-password"
              label="Confirmă parola"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              icon={Lock}
              trailingIcon={showConfirmPassword ? EyeOff : Eye}
              onTrailingIconClick={() => setShowConfirmPassword(!showConfirmPassword)}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <label
              htmlFor="accept-terms"
              className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600 font-medium pt-1"
            >
              <input
                id="accept-terms"
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded-md border-slate-300 text-slate-950 focus:ring-slate-950 accent-slate-950 cursor-pointer"
              />
              <span className="leading-relaxed">
                Accept{" "}
                <a href="/terms" className="font-bold text-slate-950 underline decoration-slate-300 underline-offset-2 hover:text-cyan-600 transition-colors">
                  Termenii
                </a>{" "}
                și{" "}
                <a href="/privacy" className="font-bold text-slate-950 underline decoration-slate-300 underline-offset-2 hover:text-cyan-600 transition-colors">
                  Politica de confidențialitate
                </a>
              </span>
            </label>

            {error && (
              <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50/80 p-3 text-xs font-medium text-rose-600 animate-in fade-in">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                <span>{error}</span>
              </div>
            )}
            
            {success && (
              <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3 text-xs font-medium text-emerald-700 animate-in fade-in">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{success}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleRegister}
              disabled={loading || usernameStatus === "taken" || emailStatus === "taken" || !acceptedTerms}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 py-3.5 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <span>Se creează contul...</span>
              ) : (
                <>
                  <span>Creează cont</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Separator */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-100" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">sau</span>
            <div className="h-px flex-1 bg-slate-100" />
          </div>

          {/* Google */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white py-3 text-xs font-bold text-slate-700 shadow-xs hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-[0.98] cursor-pointer disabled:opacity-60"
          >
            <GoogleIcon />
            Continuă cu Google
          </button>

          {/* Sign in */}
          <p className="mt-6 text-center text-xs text-slate-500 font-medium">
            Ai deja cont?{" "}
            <a href="/login" className="font-bold text-slate-950 underline decoration-slate-300 underline-offset-4 hover:text-cyan-600 transition-colors">
              Autentifică-te
            </a>
          </p>

          {/* Discreet footnote */}
          <p className="mt-5 text-center text-[10px] leading-relaxed text-slate-400">
            După înregistrare vei primi un email pentru confirmarea contului.
          </p>
        </div>
      </main>
    </div>
  );
}

// ------------------------------------------------------------------------
// FormField Component
// ------------------------------------------------------------------------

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
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold text-slate-800">
        {label}
      </label>
      <div className="relative flex items-center">
        <Icon className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full rounded-2xl border border-slate-200/80 bg-slate-50/50 py-3 pl-10 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-slate-950 focus:bg-white focus:ring-2 focus:ring-slate-950/5 ${
            TrailingIcon ? "pr-10" : "pr-3.5"
          }`}
        />
        {TrailingIcon && (
          <button
            type="button"
            onClick={onTrailingIconClick}
            className="absolute right-3.5 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            aria-label="Comută vizibilitatea parolei"
          >
            <TrailingIcon className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------------
// Google Icon
// ------------------------------------------------------------------------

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