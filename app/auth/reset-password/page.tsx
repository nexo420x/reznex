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
    const urlParams = new URLSearchParams(window.location.search);
    const isVerified = urlParams.get("verified") === "true";

    // Dacă serverul a pus flag-ul în URL, afișăm direct formularul pentru a evita flash-urile de eroare
    if (isVerified) {
      setReady(true);
    }

    const checkSession = async () => {
      // Îi oferim browserului un mic moment (500ms) să scrie și să citească cookie-urile sosite de pe server
      await new Promise((resolve) => setTimeout(resolve, 500));

      const { data } = await supabase.auth.getSession();

      if (data.session) {
        setReady(true);
        setChecking(false);
      } else if (!isVerified) {
        setError("Sesiune lipsă sau link expirat. Te rugăm să soliciți un link nou.");
        setChecking(false);
      } else {
        // Dacă e verificat de server dar cookie-ul e încă invizibil pe client, nu dăm eroare din prima,
        // ci așteptăm evenimentul onAuthStateChange sau lăsăm utilizatorul să încerce actualizarea.
        setChecking(false);
      }
    };

    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        setReady(true);
        setChecking(false);
      }
    });

    return () => {
      subscription.unsubscribe();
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

    // Încercăm actualizarea parolei
    const { error: updateError } = await supabase.auth.updateUser({
      password,
    });

    if (updateError) {
      setLoading(false);
      // Dacă încă zice că sesiunea lipsește, încercăm o ultimă salvare forțată citind sesiunea proaspătă
      if (updateError.message.includes("session missing")) {
        setError("Sincronizare în curs. Te rugăm să mai apeși o dată pe buton.");
        // Forțăm o re-verificare rapidă a sesiunii în fundal
        await supabase.auth.getSession();
      } else {
        setError(updateError.message);
      }
      return;
    }

    setLoading(false);
    setMessage("Parola a fost schimbată cu succes! Acum te poți autentifica.");
    setPassword("");
    setConfirm("");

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
            <h1 className="text-xl font-semibold tracking-tight text-gray-900">Resetare Parolă</h1>
            <p className="mt-2 text-sm text-gray-500">Introdu noua ta parolă de acces pentru contul Reznex.</p>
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
                <label className="mb-2 block text-sm font-medium text-gray-700">Noua parolă</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-400"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Confirmă noua parolă</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-400"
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
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 disabled:bg-gray-100 disabled:text-gray-400"
              >
                {loading ? "Se salvează..." : "Schimbă parola"}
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
    </>
  );
}