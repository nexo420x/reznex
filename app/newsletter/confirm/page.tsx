"use client";

import React, { useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Radio, Cpu, Lightbulb, ArrowRight, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";
import { triggerHaptic } from "@/lib/audio-haptics";
import { useTranslations } from "@/context/LocaleContext";

function ConfirmContent() {
  const searchParams = useSearchParams();
  const t = useTranslations();
  const email = searchParams.get("email");
  const status = searchParams.get("status");

  useEffect(() => {
    if (status !== "error") {
      triggerHaptic("success");
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#facc15", "#eab308", "#10b981", "#000000"],
      });
    }
  }, [status]);

  if (status === "error") {
    return (
      <div className="max-w-xl mx-auto p-8 bg-white dark:bg-[#121215] rounded-3xl border border-rose-200 dark:border-rose-500/20 shadow-xl text-center space-y-6 my-12">
        <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto dark:bg-rose-950/30 dark:text-rose-300 ">
          <ShieldCheck size={32} />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {t("newsletter.confirm.invalidTitle", "Link-ul de Confirmare a Expirat sau este Invalid")}
          </h1>
          <p className="text-sm font-medium text-slate-600 dark:text-zinc-400">
            {t("newsletter.confirm.invalidText", "Abonarea nu a putut fi confirmată cu acest token. Te rugăm să introduci din nou adresa de e-mail în footer.")}
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-900 text-[#facc15] font-black text-xs transition-all hover:bg-black shadow-md"
        >
          <span>{t("newsletter.confirm.backHome", "Înapoi la Pagina Principală")}</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto my-12 p-6 sm:p-10 bg-white dark:bg-[#121215] rounded-3xl border border-slate-200/90 dark:border-white/[0.08] shadow-2xl space-y-8 relative overflow-hidden">
      {/* Glow Ambient Subtle */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-amber-200/40 dark:bg-amber-500/10 blur-[90px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-200/40 dark:bg-emerald-500/10 blur-[90px] rounded-full pointer-events-none" />

      <div className="relative z-10 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-900 font-black text-xs uppercase tracking-wider dark:bg-emerald-950/30 dark:border-emerald-400/25 dark:text-emerald-300 ">
          <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-300 " />
          <span>{t("newsletter.confirm.successBadge", "ABONARE CONFIRMATĂ CU SUCCES! 🎉")}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          {t("newsletter.confirm.welcome", "Bine ai venit în Reznex Newsletter!")}
        </h1>

        <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-zinc-400 max-w-lg mx-auto leading-relaxed">
          {email ? (
            <>
              {t("newsletter.confirm.emailText", "Adresa {email} a fost verificată cu succes. De acum ești conectat la comunitatea noastră!").replace("{email}", email)}
            </>
          ) : (
            t("newsletter.confirm.defaultText", "Adresa ta de e-mail a fost verificată cu succes. De acum vei primi cele mai interesante noutăți din tehnologie, ghiduri RF & proiecte hardware!")
          )}
        </p>
      </div>

      {/* SECTIUNE RAPIDA CE SA EXPLOREZI */}
      <div className="relative z-10 space-y-3">
        <p className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-zinc-400 text-center">
          {t("newsletter.confirm.resources", "⚡ Descoperă Resursele Reznex:")}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link
            href="/radio/calculator-antene"
            className="p-4 rounded-2xl bg-slate-50 hover:bg-amber-50/60 border border-slate-200 hover:border-amber-300 transition-all text-center space-y-1.5 group dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-amber-950/30 dark:hover:border-amber-400/25 "
          >
            <Radio className="w-6 h-6 text-amber-500 mx-auto group-hover:scale-110 transition-transform" />
            <div className="text-xs font-black text-slate-900 dark:text-white">{t("newsletter.confirm.antennas", "Calculatoare Antene")}</div>
            <div className="text-[10px] text-slate-600 dark:text-zinc-400 font-medium">{t("newsletter.confirm.antennasDesc", "SWR, Dipol, Yagi &amp; RF")}</div>
          </Link>

          <Link
            href="/radio/proiecte-esp32"
            className="p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-300 transition-all text-center space-y-1.5 group dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-emerald-950/30 dark:hover:border-emerald-400/25 "
          >
            <Cpu className="w-6 h-6 text-emerald-500 mx-auto group-hover:scale-110 transition-transform" />
            <div className="text-xs font-black text-slate-900 dark:text-white">{t("newsletter.confirm.projects", "Proiecte ESP32")}</div>
            <div className="text-[10px] text-slate-600 dark:text-zinc-400 font-medium">{t("newsletter.confirm.projectsDesc", "Microcontrollere &amp; IoT")}</div>
          </Link>

          <Link
            href="/sugestii"
            className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200 hover:border-blue-300 transition-all text-center space-y-1.5 group dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-blue-950/30 dark:hover:border-blue-400/25 "
          >
            <Lightbulb className="w-6 h-6 text-blue-500 mx-auto group-hover:scale-110 transition-transform" />
            <div className="text-xs font-black text-slate-900 dark:text-white">{t("newsletter.confirm.suggestion", "Trimite O Sugestie")}</div>
            <div className="text-[10px] text-slate-600 dark:text-zinc-400 font-medium">{t("newsletter.confirm.suggestionDesc", "Propune o idee pe site")}</div>
          </Link>
        </div>
      </div>

      {/* BUTON ACCES ACASA */}
      <div className="relative z-10 text-center pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-slate-900 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-[#facc15] dark:text-zinc-950 font-black text-xs transition-all shadow-lg hover:shadow-xl cursor-pointer"
        >
          <span>{t("newsletter.confirm.homeButton", "Mersi, Du-mă pe Pagina Principală →")}</span>
        </Link>
      </div>
    </div>
  );
}

export default function NewsletterConfirmPage() {
  const t = useTranslations();
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs font-bold text-slate-500 dark:text-zinc-400">{t("common.loading", "Loading…")}</div>}>
      <ConfirmContent />
    </Suspense>
  );
}
