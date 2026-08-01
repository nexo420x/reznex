"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import { Mail, CheckCircle2, AlertCircle, Loader2, ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const supabase = createClient();

  const handleReset = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!email) {
      setError("Te rugăm să introduci adresa de email.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    // Corecție: Trimitem parametrul next= explicit către pagina de resetare parolă
    const { error: authError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `https://www.reznex.ro/auth/callback?next=/auth/reset-password`,
    });
    
    setLoading(false);

    if (authError) {
      const opaqueErrors = ["user_not_found", "User not found"];
      const isUserNotFoundError = opaqueErrors.some(msg => authError.message.includes(msg));

      if (!isUserNotFoundError) {
        setError(authError.message);
        return;
      }
    }

    setMessage(
      "Dacă există un cont asociat acestei adrese de email, vei primi în câteva minute un email cu instrucțiunile pentru resetarea parolei."
    );
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-cyan-500 selection:text-white">
      <Navbar />

      <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 overflow-hidden">
        {/* Glow-uri Subtile de Fundal */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-cyan-200/40 to-blue-200/30 blur-[130px]" />
        <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[300px] w-[300px] rounded-full bg-slate-100/80 blur-[80px]" />

        {/* Card Principal */}
        <div className="relative z-10 w-full max-w-[440px] rounded-3xl border border-slate-100 bg-white/90 p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05),0_4px_12px_rgba(0,0,0,0.02)] backdrop-blur-xl">
          
          {/* Logo Reznex + Heading */}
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
              Ai uitat parola?
            </h1>
            <p className="mt-2 text-xs font-medium leading-relaxed text-slate-500 max-w-[310px]">
              Introdu adresa de email asociată contului și îți vom trimite instrucțiunile de resetare.
            </p>
          </div>

          {/* Formular */}
          <form onSubmit={handleReset} className="mt-6 flex flex-col gap-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-slate-800">
                Adresă email
              </label>
              <div className="relative flex items-center">
                <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  placeholder="nume@exemplu.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/50 py-3 pl-10 pr-3.5 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-slate-950 focus:bg-white focus:ring-2 focus:ring-slate-950/5 disabled:opacity-60"
                />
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
                  <span>Se trimite...</span>
                </>
              ) : (
                <>
                  <span>Trimite email de resetare</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Înapoi la login */}
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <a
              href="/login"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-950 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Înapoi la Autentificare</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}