"use client"

import Navbar from "@/src/components/Navbar";
import { Eye, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    window.location.href = "/";
  };

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-50 px-6 py-16">
        <div className="w-full max-w-[450px] rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
          {/* Logo + heading */}
          <div className="flex flex-col items-center text-center">
            <span className="text-lg font-semibold tracking-tight text-gray-900">
              Reznex
            </span>
            <h1 className="mt-5 text-2xl font-semibold tracking-tight text-gray-900">
              Autentificare
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Conectează-te pentru a publica proiecte, comenta și participa în
              comunitatea Reznex.
            </p>
          </div>

          {/* Form */}
          <form className="mt-8 flex flex-col gap-5">
           <FormField
  id="email"
  label="Email"
  type="email"
  placeholder="nume@exemplu.com"
  icon={Mail}
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

            <FormField
  id="password"
  label="Parolă"
  type="password"
  placeholder="••••••••"
  icon={Lock}
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>

            <div className="flex items-center justify-between text-sm">
              <label
                htmlFor="remember-me"
                className="flex cursor-pointer items-center gap-2 text-gray-600"
              >
                <input
                  id="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-gray-900 accent-gray-900"
                />
                Ține-mă minte
              </label>

              <a
                href="/forgot-password"
                className="font-medium text-gray-500 transition hover:text-gray-900"
              >
                Ai uitat parola?
              </a>
            </div>

           <button
  type="button"
  onClick={handleLogin}
  disabled={loading}
  className="mt-1 w-full rounded-xl bg-gray-900 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow-md disabled:opacity-60"
>
  {loading ? "Se autentifică..." : "Autentificare"}
</button>
{error && (
  <p className="text-center text-sm text-red-500">
    {error}
  </p>
)}
          </form>

          {/* Separator */}
          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
              sau
            </span>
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

          {/* Sign up */}
          <p className="mt-7 text-center text-sm text-gray-500">
            Nu ai cont?{" "}
            <a
              href="/register"
              className="font-medium text-gray-900 transition hover:text-gray-700"
            >
              Creează unul
            </a>
          </p>

          {/* Disclaimer */}
          <p className="mt-6 text-center text-xs leading-relaxed text-gray-400">
            Prin autentificare accepți{" "}
            <a href="/terms" className="underline decoration-gray-300 hover:text-gray-600">
              Termenii
            </a>{" "}
            și{" "}
            <a href="/privacy" className="underline decoration-gray-300 hover:text-gray-600">
              Politica de confidențialitate
            </a>
            .
          </p>
        </div>
      </main>
    </>
  );
}

// ------------------------------------------------------------------------
// Reusable form field
// ------------------------------------------------------------------------

function FormField({
  id,
  label,
  type,
  placeholder,
  icon: Icon,
  trailingIcon: TrailingIcon,
  value,
  onChange,
}: {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  icon: React.ComponentType<{ className?: string }>;
  trailingIcon?: React.ComponentType<{ className?: string }>;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-gray-900"
      >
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
          className={`w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-400 ${
            TrailingIcon ? "pr-11" : "pr-4"
          }`}
        />
        {TrailingIcon && (
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600"
            aria-label="Arată parola"
          >
            <TrailingIcon className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------------
// Google icon (official multi-color mark, no invented style)
// ------------------------------------------------------------------------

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