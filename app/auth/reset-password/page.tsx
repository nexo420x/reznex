"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import { Lock, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // 1. Verificăm dacă URL-ul conține parametrul adăugat de server-ul nostru de callback
    const urlParams = new URLSearchParams(window.location.search);
    const isVerified = urlParams.get("verified") === "true";

    // 2. Verificăm dacă există deja o sesiune validă (pusă în cookies de server)
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setReady(true);
        setChecking(false);
      } else if (!isVerified) {
        // Dacă nu are sesiune și nici nu vine din callback-ul de pe server, link-ul e invalid
        setError("Sesiune lipsă sau link expirat. Te rugăm să soliciți un link nou.");
        setChecking(false);
      }
    });

    // 3. Ascultăm în continuare modificările stării de auth ca plasă de siguranță pe client
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "PASSWORD_RECOVERY" || session) {
        setReady(true);
        setChecking(false);
      }
    });

    // 4. Timeout de siguranță crescut la 4 secunde în caz de latență a rețelei
    const safetyTimeout = setTimeout(() => {
      setChecking((stillChecking) => {
        if (stillChecking) {
          setError("Sesiunea a expirat sau conexiunea cu baza de date este prea lentă. Încearcă din nou.");
          return false;
        }
        return stillChecking;
      });
    }, 4000);

    return () => {
      subscription.unsubscribe();
      clearTimeout(safetyTimeout);
    };
  }, []);

  const handleUpdate = async () => {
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

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage("Parola a fost schimbată cu succes! Acum te poți autentifica.");
    setPassword("");
    setConfirm("");

    // Deconectăm utilizatorul după resetare pentru a-l forța să treacă prin pagina de Login normală
    await supabase.auth.signOut();
  };

  return (
    <>
      <Navbar />

      <main className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-gray-50/50 px-6 py-12 animate-fade-in">
        <div className="w-full max-w-[420px] rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">

          <div className="mb-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gray-900 text-white shadow-sm mb-4">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-gray-900">
              Resetare Parolă
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Introdu noua ta parolă de acces pentru contul Reznex.
            </p>
          </div>

          {checking && (
            <div className="flex flex-col items-center justify-center py-6 gap-3 text-sm text-gray-500">
              <Loader2 className="h-5 w-5 animate-spin text-gray-900" />
              <span>Se autorizează sesiunea de resetare...</span>
            </div>
          )}

          {!checking && ready && (
            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Noua parolă
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Confirmă noua parolă
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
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
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                  <span>{message}</span>
                </div>
              )}

              <button
                onClick={handleUpdate}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Se salvează...
                  </>
                ) : (
                  "Schimbă parolă"
                )}
              </button>
            </div>
          )}

          {!checking && !ready && error && (
            <div className="flex gap-2.5 rounded-xl border border-red-100 bg-red-50/50 p-3.5 text-sm font-medium text-red-700">
              <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" />
              <span>{error}</span>
            </div>
          )}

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