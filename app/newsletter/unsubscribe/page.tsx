"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { CheckCircle2, HeartHandshake, ArrowRight } from "lucide-react";
import { useTranslations } from "@/context/LocaleContext";

function UnsubscribeContent() {
  const t = useTranslations();
  return (
    <div className="max-w-xl mx-auto my-16 p-8 sm:p-12 bg-white dark:bg-[#121215] rounded-3xl border border-slate-200/90 dark:border-white/[0.08] shadow-2xl text-center space-y-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-slate-100 blur-[80px] rounded-full pointer-events-none dark:bg-zinc-800" />

      <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto border border-amber-200/80 shadow-sm dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-400/25 ">
        <HeartHandshake size={32} />
      </div>

      <div className="space-y-3 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-zinc-300 font-black text-xs uppercase tracking-wider">
          <CheckCircle2 size={14} className="text-emerald-500" />
          <span>{t("newsletter.unsubscribe.badge", "DEZABONARE CONFIRMATĂ")}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          {t("newsletter.unsubscribe.title", "Ne pare rău că pleci!")}
        </h1>

        <p className="text-sm font-medium text-slate-600 dark:text-zinc-400 leading-relaxed max-w-md mx-auto">
          {t("newsletter.unsubscribe.text", "Te-ai dezabonat cu succes de la Reznex Newsletter. Adresa ta de e-mail a fost eliminată din lista de trimiteri și nu vei mai primi nicio notificare.")}
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] text-xs font-semibold text-slate-600 dark:text-zinc-400 max-w-md mx-auto">
        {t("newsletter.unsubscribe.note", "Te poți re-abona oricând dorești din subsolul paginii noastre principale dacă te răzgândești.")}
      </div>

      <div className="pt-2 relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-slate-900 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-[#facc15] dark:text-zinc-950 font-black text-xs transition-all shadow-md cursor-pointer"
        >
          <span>{t("newsletter.unsubscribe.back", "Înapoi la Pagina Principală")}</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export default function NewsletterUnsubscribePage() {
  const t = useTranslations();
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs font-bold text-slate-500 dark:text-zinc-400">{t("common.loading", "Loading…")}</div>}>
      <UnsubscribeContent />
    </Suspense>
  );
}
