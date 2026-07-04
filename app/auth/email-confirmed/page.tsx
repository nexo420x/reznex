"use client";

import { useRouter } from "next/navigation";

export default function EmailConfirmedPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="text-center bg-white p-10 rounded-2xl border shadow-sm max-w-md">
        <h1 className="text-2xl font-semibold text-gray-900">
          Email confirmat!
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          Contul tău a fost activat cu succes.
        </p>

        <button
          onClick={() => router.push("/login")}
          className="mt-6 bg-gray-900 text-white px-5 py-2 rounded-xl"
        >
          Mergi la login
        </button>
      </div>
    </main>
  );
}