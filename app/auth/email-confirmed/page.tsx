"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "@/context/LocaleContext";

export default function EmailConfirmedPage() {
  const router = useRouter();
  const t = useTranslations();

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-[#09090b]">
      <div className="text-center bg-white dark:bg-[#121215] p-10 rounded-2xl border border-zinc-200 dark:border-white/[0.08] shadow-sm max-w-md">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          {t("auth.emailConfirmedTitle", "Email confirmat!")}
        </h1>

        <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400">
          {t("auth.emailConfirmedText", "Contul tău a fost activat cu succes.")}
        </p>

        <button
          onClick={() => router.push("/login")}
          className="mt-6 bg-gray-900 dark:bg-white text-white dark:text-zinc-950 px-5 py-2 rounded-xl"
        >
          {t("auth.goToLogin", "Mergi la login")}
        </button>
      </div>
    </main>
  );
}