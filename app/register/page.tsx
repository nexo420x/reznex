"use client"

import Navbar from "@/src/components/Navbar";
import { Lock, Mail, User } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase"

type StatusType = "idle" | "checking" | "taken" | "available";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [usernameStatus, setUsernameStatus] = useState<StatusType>("idle");
  const [emailStatus, setEmailStatus] = useState<StatusType>("idle");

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
    }, 500); // Debounce de 500ms

    return () => clearTimeout(timeout);
  }, [email]);

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "https://reznex.ro/auth/callback",
      },
    });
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
    <>
      <Navbar />

      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-50 px-6 py-16">
        <div className="w-full max-w-[460px] rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
          {/* Logo + heading */}
          <div className="flex flex-col items-center text-center">
            <span className="text-lg font-semibold tracking-tight text-gray-900">
              Reznex
            </span>
            <h1 className="mt-5 text-2xl font-semibold tracking-tight text-gray-900">
              Creează un cont
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Intră în comunitatea Reznex și începe să publici proiectele tale.
            </p>
          </div>

          {/* Form */}
          <form className="mt-8 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <FormField
                id="username"
                label="Nume utilizator"
                type="text"
                placeholder="ex: maker_ionescu"
                icon={User}
                value={username}
                onChange={(e) => {
                  const value = e.target.value;
                  setUsername(value);

                  if (value.length < 3) {
                    setUsernameStatus("idle");
                    return;
                  }

                  setUsernameStatus("checking");

                  supabase
                    .from("profiles")
                    .select("username")
                    .eq("username", value)
                    .maybeSingle()
                    .then(({ data }) => {
                      if (data) {
                        setUsernameStatus("taken");
                      } else {
                        setUsernameStatus("available");
                      }
                    });
                }}
              />
              {usernameStatus === "checking" && (
                <p className="text-sm text-gray-500 mt-1">Se verifică username-ul...</p>
              )}
              {usernameStatus === "available" && (
                <p className="text-sm text-green-600 mt-1">Username disponibil</p>
              )}
              {usernameStatus === "taken" && (
                <p className="text-sm text-red-600 mt-1">Username deja folosit</p>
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
                <p className="text-sm text-gray-500 mt-1">Se verifică emailul...</p>
              )}
              {emailStatus === "available" && (
                <p className="text-sm text-green-600 mt-1">Email disponibil</p>
              )}
              {emailStatus === "taken" && (
                <p className="text-sm text-red-600 mt-1">Email deja folosit</p>
              )}
            </div>

            <FormField
              id="password"
              label="Parolă"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <FormField
              id="confirm-password"
              label="Confirmă parola"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <label
              htmlFor="accept-terms"
              className="flex cursor-pointer items-start gap-2.5 text-sm text-gray-600"
            >
              <input
                id="accept-terms"
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-gray-900 accent-gray-900"
              />
              <span>
                Accept{" "}
                <a href="/terms" className="font-medium text-gray-900 underline decoration-gray-300 hover:text-gray-700">
                  Termenii
                </a>{" "}
                și{" "}
                <a href="/privacy" className="font-medium text-gray-900 underline decoration-gray-300 hover:text-gray-700">
                  Politica de confidențialitate
                </a>
              </span>
            </label>

            {error && <p className="text-sm text-red-600">{error}</p>}
            {success && <p className="text-sm text-green-600">{success}</p>}

            <button
              type="button"
              onClick={handleRegister}
              disabled={loading || usernameStatus === "taken" || emailStatus === "taken" || !acceptedTerms}
              className="mt-1 w-full rounded-xl bg-gray-900 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Se creează contul..." : "Creează cont"}
            </button>
          </form>

          {/* Separator */}
          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs font-medium uppercase tracking-wide text-gray-400">sau</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* Google */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white py-3 text-sm font-medium text-gray-700 shadow-sm transition hover:border-gray-300 hover:shadow-md"
          >
            <GoogleIcon />
            Continuă cu Google
          </button>

          {/* Sign in */}
          <p className="mt-7 text-center text-sm text-gray-500">
            Ai deja cont?{" "}
            <a href="/login" className="font-medium text-gray-900 transition hover:text-gray-700">
              Autentifică-te
            </a>
          </p>

          {/* Discreet footnote */}
          <p className="mt-6 text-center text-xs leading-relaxed text-gray-400">
            După înregistrare vei primi un email pentru confirmarea contului.
          </p>
        </div>
      </main>
    </>
  );
}

function FormField({
  id,
  label,
  type,
  placeholder,
  icon: Icon,
  value,
  onChange,
}: {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-900">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-400"
        />
      </div>
    </div>
  );
}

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