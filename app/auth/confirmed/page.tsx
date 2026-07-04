"use client";

import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function EmailConfirmedPage() {
  return (
    <>
      <Navbar />

      <main className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-gray-50/50 px-6 py-12 animate-fade-in">
        <div className="w-full max-w-[420px] rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10 text-center">
          
          {/* Iconiță succes animată discret */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-6 shadow-sm">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <h1 className="text-xl font-semibold tracking-tight text-gray-900">
            Cont activat cu succes!
          </h1>
          
          <p className="mt-3 text-sm text-gray-500 leading-relaxed">
            Adresa ta de email a fost confirmată. Acum te poți conecta la contul tău Reznex folosind credențialele alese.
          </p>

          <div className="mt-8">
            <Link
              href="/login"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800"
            >
              Mergi la Autentificare
              <ArrowRight className="h-4 w-4" />
            </Link>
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