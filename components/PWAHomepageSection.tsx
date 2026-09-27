"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Share,
  PlusSquare,
  Smartphone,
  CheckCircle2,
  Zap,
  WifiOff,
  ShieldCheck,
  Sparkles,
  Award,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";

export default function PWAHomepageSection() {
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const toast = useToast();
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const tr = (ro: string, en: string) => isEnglish ? en : ro;
  const t = useTranslations();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Detectăm dacă e deja instalat ca PWA (standalone)
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;
    setIsInstalled(standalone);

    // Detectare OS / Browser
    const ua = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(ua) && !(window as any).MSStream;
    const isAndroidDevice = /android/.test(ua);

    setIsIOS(isIosDevice);
    setIsAndroid(isAndroidDevice);

    // Capturează evenimentul Android/Desktop `beforeinstallprompt`
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
          toast.success(
            t("pwa.congratulations", "Felicitări! 🎉"),
            t("pwa.installedToast", "Aplicația Reznex a fost adăugată pe ecranul tău principal.")
          );
          setIsInstalled(true);
        }
        setDeferredPrompt(null);
      } catch (err) {
        console.error("Eroare la instalare:", err);
      }
    } else {
      toast.info(
        t("pwa.installToastTitle", "Instalare Aplicație"),
        t("pwa.installToastDescription", "Apasă pe meniul browserului tău (cele 3 puncte sau Share) și alege «Adaugă pe ecranul principal».")
      );
    }
  };

  return (
    <section className="py-10 px-4 sm:px-6 relative z-10 select-none">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl p-6 sm:p-8 bg-white border border-amber-200/80 shadow-[0_20px_50px_rgba(255,160,0,0.12)] overflow-hidden">
          {/* Ambient Gold Glow Backgrounds */}
          <div className="absolute -top-16 -right-16 w-56 h-56 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-amber-300/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
            {/* STÂNGA: Icon Auriu Premium & Detalii */}
            <div className="flex-1 space-y-4 text-center md:text-left">
              {/* Badge Detectare Dispozitiv */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-black text-amber-950 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_#e58200]" />
                <span>
                  {isIOS
                    ? t("pwa.deviceIos", "Dispozitiv: iPhone / iPad")
                    : isAndroid
                    ? t("pwa.deviceAndroid", "Dispozitiv: Android")
                    : t("pwa.deviceDesktop", "Dispozitiv: Desktop / PWA Ready")}
                </span>
              </div>

              {/* Titlu & Icon Auriu Fără Logo */}
              <div className="flex items-center justify-center md:justify-start gap-3.5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-2xl bg-amber-400 opacity-60 blur-xs" />
                  <div className="relative h-12 w-12 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-slate-950 p-2.5 shadow-md flex items-center justify-center border border-amber-300">
                    <Smartphone className="h-6 w-6 stroke-[2.5]" />
                  </div>
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <h3 className="text-lg sm:text-xl font-black text-slate-950 tracking-tight">
                      {tr("Atelierul Reznex", "Reznex Workshop")}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-[9px] font-black text-amber-900 uppercase">
                      PREMIUM
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-600">
                    {tr("Caiet, lecturi salvate și unelte. Pregătește accesul offline din atelier.", "Your notebook, saved reads, and tools. Get your workshop ready for offline use.")}
                  </p>
                </div>
              </div>

              {/* Avantaje Cheie Aurii */}
              <div className="grid grid-cols-3 gap-2 pt-1 max-w-md mx-auto md:mx-0">
                <div className="flex items-center justify-center md:justify-start gap-1.5 p-2 rounded-xl bg-amber-50/70 border border-amber-200/70 text-[11px] font-bold text-amber-950">
                  <Zap className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                  <span className="truncate">{t("pwa.instantAccess", "Acces Instant")}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-1.5 p-2 rounded-xl bg-amber-50/70 border border-amber-200/70 text-[11px] font-bold text-amber-950">
                  <WifiOff className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                  <span className="truncate">{tr("Unelte offline", "Offline tools")}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-1.5 p-2 rounded-xl bg-amber-50/70 border border-amber-200/70 text-[11px] font-bold text-amber-950">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                  <span className="truncate">{t("pwa.noStore", "Fără Store")}</span>
                </div>
              </div>
            </div>

            {/* DREAPTA: Ghid Pași / Buton Auriu */}
            <div className="w-full md:w-auto shrink-0 md:max-w-xs space-y-3">
              {isInstalled ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-1">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600 mx-auto" />
                  <p className="text-xs font-black text-emerald-950">
                    {t("pwa.alreadyInstalled", "Aplicația Reznex este deja instalată!")}
                  </p>
                  <p className="text-[11px] font-medium text-emerald-700">
                    {t("pwa.openHome", "Deschide-o direct de pe ecranul tău principal.")}
                  </p>
                </div>
              ) : isIOS ? (
                // Pași specifici iOS (Safari) - Stil Auriu Deschis
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2.5 text-left shadow-2xs">
                  <div className="text-[11px] font-black text-amber-950 uppercase tracking-wider flex items-center justify-between border-b border-amber-200/80 pb-1.5">
                    <span>{t("pwa.installOnIphone", "Cum instalezi pe iPhone:")}</span>
                    <Smartphone className="h-3.5 w-3.5 text-amber-600" />
                  </div>
                  <div className="space-y-2 text-[11px] font-semibold text-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white font-black text-[10px]">
                        1
                      </span>
                      <span>
                        {tr("Apasă", "Tap")} <Share className="h-3.5 w-3.5 text-blue-600 inline mx-0.5" /> <strong>{tr("Trimite / Share", "Share")}</strong> {tr("(în Safari)", "(in Safari)")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white font-black text-[10px]">
                        2
                      </span>
                      <span>
                        {tr("Alege", "Choose")} <PlusSquare className="h-3.5 w-3.5 text-slate-900 inline mx-0.5" /> <strong>{tr("Adaugă pe ecran", "Add to Home Screen")}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white font-black text-[10px]">
                        3
                      </span>
                      <span>{tr("Apasă", "Tap")} <strong>{tr("„Adaugă”", "Add")}</strong> {tr("sus în dreapta", "in the top-right corner")}</span>
                    </div>
                  </div>
                </div>
              ) : (
                // Buton Auriu Premium Android / Chrome / Desktop
                <div className="space-y-2 text-center md:text-right">
                  <button
                    onClick={handleInstallClick}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-slate-950 font-black text-xs transition-all shadow-[0_10px_25px_rgba(255,160,0,0.35)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer border border-amber-300"
                  >
                    <Download className="h-4 w-4 stroke-[2.5]" />
                    <span>{t("pwa.install", "Instalează Aplicația Reznex")}</span>
                  </button>

                  <p className="text-[10px] font-semibold text-slate-500 text-center">
                    {t("pwa.compatible", "Compatibil Android & Chrome. Fără magazin de aplicații.")}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
