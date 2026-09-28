"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { CheckCircle2, HeartHandshake, ArrowRight } from "lucide-react";
import { useTranslations } from "@/context/LocaleContext";

function UnsubscribeContent() {
  const t = useTranslations();
  return (
    <div className="max-w-xl mx-auto my-16 p-8 sm:p-12 bg-white rounded-3xl border border-slate-200/90 shadow-2xl text-center space-y-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-slate-100 blur-[80px] rounded-full pointer-events-none" />

      <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto border border-amber-200/80 shadow-sm">
        <HeartHandshake size={32} />
      </div>

      <div className="space-y-3 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-black text-xs uppercase tracking-wider">
          <CheckCircle2 size={14} className="text-emerald-500" />
          <span>{t("newsletter.unsubscribe.badge", "DEZABONARE CONFIRMATĂ")}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {t("newsletter.unsubscribe.title", "Ne pare rău că pleci!")}
        </h1>

        <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-md mx-auto">
          {t("newsletter.unsubscribe.text", "Te-ai dezabonat cu succes de la Reznex Newsletter. Adresa ta de e-mail a fost eliminată din lista de trimiteri și nu vei mai primi nicio notificare.")}
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600 max-w-md mx-auto">
        {t("newsletter.unsubscribe.note", "Te poți re-abona oricând dorești din subsolul paginii noastre principale dacă te răzgândești.")}
      </div>

      <div className="pt-2 relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-slate-900 hover:bg-black text-[#facc15] font-black text-xs transition-all shadow-md cursor-pointer"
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
    <Suspense fallback={<div className="p-12 text-center text-xs font-bold text-slate-500">{t("common.loading", "Loading…")}</div>}>
      <UnsubscribeContent />
    </Suspense>
  );
}
