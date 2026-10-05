"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cookie, ShieldCheck } from "lucide-react";
import { useLocale, useTranslations } from "@/context/LocaleContext";

export default function CookieBanner() {
  const [afiseazaBanner, setAfiseazaBanner] = useState(false);
  const pathname = usePathname();
  const { locale } = useLocale();
  const t = useTranslations();
  const localizedHref = (path: string) => path;

  useEffect(() => {
    // Verificăm dacă utilizatorul a făcut deja o alegere
    const consimtamantSalvat = localStorage.getItem("reznex_cookie_consent");

    if (!consimtamantSalvat) {
      setAfiseazaBanner(true);
    } else if (consimtamantSalvat === "acceptat") {
      initScripturiTracking();
    }
  }, []);

  const initScripturiTracking = () => {
    console.log("Reznex GDPR: Scripturile de analiză au fost activate.");
  };

  const handleAccept = () => {
    localStorage.setItem("reznex_cookie_consent", "acceptat");
    setAfiseazaBanner(false);
    initScripturiTracking();
    window.dispatchEvent(new Event("reznex:analytics-consent"));
  };

  const handleRefuz = () => {
    localStorage.setItem("reznex_cookie_consent", "refuzat");
    localStorage.removeItem("reznex_analytics_visitor");
    setAfiseazaBanner(false);
  };

  // Blochează afișarea bannerului pe pagina de mentenanță
  if (!afiseazaBanner || pathname === "/maintenance-login") {
    return null;
  }

  return (
    <div
      className="fixed bottom-24 left-6 right-6 md:left-auto md:max-w-md bg-[#0a0a0c]/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-50 flex flex-col gap-4 text-white selection:bg-[#c8f044] selection:text-black"
      style={{ animation: "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) both" }}
    >
      <div className="flex items-start gap-3.5">
        <div className="p-2.5 bg-zinc-900 border border-white/10 rounded-2xl text-[#c8f044] shrink-0 shadow-[0_0_15px_rgba(200,240,68,0.1)]">
          <Cookie className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              {t("cookies.title", "Confidențialitate")}
            </h4>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#c8f044]/10 border border-[#c8f044]/20 text-[9px] font-extrabold text-[#c8f044]">
              <ShieldCheck className="h-2.5 w-2.5" />
              GDPR Safe
            </span>
          </div>
          <p className="text-xs font-semibold text-zinc-400 leading-relaxed">
            {t("cookies.description", "Folosim cookie-uri esențiale și analize anonime de trafic pentru a optimiza comunitatea Reznex. Fără reclame sau urmărire invazivă.")}
          </p>
        </div>
      </div>

      <div className="text-[11px] font-medium text-zinc-500 border-t border-white/5 pt-3">
        {t("cookies.browseAgreement", "Navigând pe site, ești de acord cu")}{" "}
        <Link href={localizedHref("/terms")} className="text-zinc-300 underline hover:text-[#c8f044] transition-colors">
          {t("common.terms", "Termenii")}
        </Link>{" "}
        {t("common.and", "and")}{" "}
        <Link href={localizedHref("/privacy")} className="text-zinc-300 underline hover:text-[#c8f044] transition-colors">
          {t("common.privacy", "Politica de Confidențialitate")}
        </Link>.
      </div>

      <div className="flex items-center gap-2.5 justify-end pt-1">
        <button
          onClick={handleRefuz}
          className="px-4 py-2 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-800/60 border border-transparent hover:border-white/10 transition-all cursor-pointer"
        >
          {t("cookies.essential", "Doar esențiale")}
        </button>
        <button
          onClick={handleAccept}
          className="px-5 py-2 rounded-xl text-xs font-black bg-[#c8f044] text-black hover:bg-[#b5db30] transition-all shadow-[0_8px_20px_rgba(200,240,68,0.2)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          {t("cookies.acceptAll", "Acceptă tot")}
        </button>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
