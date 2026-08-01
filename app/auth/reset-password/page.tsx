"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import { Lock, CheckCircle2, AlertCircle, Loader2, Eye, EyeOff, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [checking, setChecking] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      // 1. Verificăm mai întâi dacă există deja o sesiune validă salvată
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session && mounted) {
        setReady(true);
        setChecking(false);
        return;
      }

      // 2. Dacă nu e gata instant, ascultăm schimbarea stării (declanșată de scrierea cookie-ului din callback)
      const { data: { subscription } } = supabase.auth.onAuthStateChange((event, currentSession) => {
        if (!mounted) return;

        if (currentSession || event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") {
          setReady(true);
          setChecking(false);
        } else {
          // Oferim o scurtă fereastră de grație pentru ca procesul asincron să nu dea erori false
          const timer = setTimeout(() => {
            if (mounted && !ready) {
              setError("Sesiune lipsă sau link expirat. Te rugăm să soliciți un link nou din pagina de autentificare.");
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

  const handleUpdate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    setMessage("");

    if (!password || !confirm) {
      setError("Te rugăm să completezi ambele câmpuri.");
      return;
    }

    if (password !== confirm) {
      setError("Parolele nu coincid.");
      return;
    }

    if (password.length < 6) {
      setError("Parola trebuie să aibă cel puțin 6 caractere.");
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
    setMessage("Parola a fost schimbată cu succes! Acum te poți autentifica.");
    setPassword("");
    setConfirm("");

    // Opțional: deconectăm sesiunea curentă de recuperare după succes
    await supabase.auth.signOut();
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-cyan-500 selection:text-white">
      <main className="relative flex min-h-screen items-center justify-center px-4 py-12 overflow-hidden">
        {/* Glow-uri Subtile de Fundal */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-cyan-200/40 to-blue-200/30 blur-[130px]" />
        <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[300px] w-[300px] rounded-full bg-slate-100/80 blur-[80px]" />

        {/* Card Principal Premium */}
        <div className="relative z-10 w-full max-w-[440px] rounded-3xl border border-slate-100 bg-white/90 p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05),0_4px_12px_rgba(0,0,0,0.02)] backdrop-blur-xl">
          
          {/* Logo Reznex + Titlu */}
          <div className="flex flex-col items-center text-center">
            <a href="/" className="mb-6 inline-block transition-transform hover:scale-105">
              <Image
                src="/logo.png"
                alt="Reznex Logo"
                width={260}
                height={70}
                priority
                className="h-14 w-auto object-contain"
              />
            </a>

            <h1 className="text-2xl font-black tracking-tight text-slate-950">
              Setează noua parolă
            </h1>
            <p className="mt-2 text-xs font-medium leading-relaxed text-slate-500 max-w-[310px]">
              Alege o parolă sigură pe care să o folosești pentru accesarea contului tău Reznex.
            </p>
          </div>

          {/* Starea de Verificare */}
          {checking && (
            <div className="mt-8 flex flex-col items-center justify-center py-8 gap-3 text-xs font-medium text-slate-500 rounded-2xl border border-slate-100 bg-slate-50/50">
              <Loader2 className="h-5 w-5 animate-spin text-slate-950" />
              <span>Se autorizează sesiunea de resetare...</span>
            </div>
          )}

          {/* Formular de Schimbare Parolă */}
          {!checking && ready && (
            <form onSubmit={handleUpdate} className="mt-6 flex flex-col gap-4">
              <div>
                <label htmlFor="password" className="mb-1.5 block text-xs font-bold text-slate-800">
                  Noua parolă
                </label>
                <div className="relative flex items-center">
                  <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/50 py-3 pl-10 pr-10 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-slate-950 focus:bg-white focus:ring-2 focus:ring-slate-950/5 disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="confirm" className="mb-1.5 block text-xs font-bold text-slate-800">
                  Confirmă noua parolă
                </label>
                <div className="relative flex items-center">
                  <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    id="confirm"
                    type={showConfirm ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    disabled={loading}
                    className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/50 py-3 pl-10 pr-10 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-slate-950 focus:bg-white focus:ring-2 focus:ring-slate-950/5 disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3.5 text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/80 p-3.5 text-xs font-medium text-rose-600 animate-in fade-in">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                  <span>{error}</span>
                </div>
              )}

              {message && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs font-medium text-emerald-700 animate-in fade-in">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span className="leading-relaxed">{message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 py-3.5 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Se salvează...</span>
                  </>
                ) : (
                  <>
                    <span>Schimbă parola</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Eroare Sesiune Expirată / Invalida */}
          {!checking && !ready && error && (
            <div className="mt-6 flex flex-col items-center gap-4 text-center">
              <div className="flex items-start gap-2.5 text-left rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-xs font-medium text-rose-600">
                <AlertCircle className="h-5 w-5 shrink-0 text-rose-500 mt-0.5" />
                <span className="leading-relaxed">{error}</span>
              </div>
            </div>
          )}

          {/* Link înapoi la Autentificare */}
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <a
              href="/login"
              className="font-bold text-xs text-slate-950 underline decoration-slate-300 underline-offset-4 hover:text-cyan-600 transition-colors"
            >
              Mergi la Autentificare
            </a>
          </div>

        </div>
      </main>
    </div>
  );
}