"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import { Mail, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async () => {
    if (!email) {
      setError("Te rugăm să introduci adresa de email.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    // CORECTURĂ: Am schimbat parametrul next din /auth/reset-password în /reset-password
    const { error: authError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    });

    setLoading(false);

    // Bune practici de securitate: Dacă eroarea indică faptul că userul nu există,
    // o ignorăm intenționat și afișăm mesajul de succes pentru a preveni email enumeration.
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
    <>
      <Navbar />

      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-50/50 px-6 py-12 animate-fade-in">
        <div className="w-full max-w-[420px] rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">

          <div className="mb-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gray-900 text-white shadow-sm mb-4">
              <Mail className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-gray-900">
              Ai uitat parola?
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Introdu adresa de email și îți vom trimite un link securizat pentru resetare.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Adresă email
              </label>
              <input
                type="email"
                placeholder="nume@exemplu.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400"
              />
            </div>

            {error && (
              <div className="flex gap-2.5 rounded-xl border border-red-100 bg-red-50/50 p-3.5 text-sm font-medium text-red-700">
                <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" />
                <span>{error}</span>
              </div>
            )}

            {message && (
              <div className="flex gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3.5 text-sm font-medium text-emerald-700">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                <span>{message}</span>
              </div>
            )}

            <button
              onClick={handleReset}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 disabled:bg-gray-100 disabled:text-gray-400"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Se trimite...
                </>
              ) : (
                "Trimite email de resetare"
              )}
            </button>
          </div>

        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.35s ease-out forwards;
        }
      `}</style>
    </>
  );
}