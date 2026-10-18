"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Share,
  PlusSquare,
  X,
  CheckCircle2,
  Sparkles,
  Smartphone,
  ShieldCheck,
  ChevronRight
} from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { useTranslations } from "@/context/LocaleContext";

const DISMISS_KEY = "reznex_pwa_prompt_dismissed_until";

export default function PWAInstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showIOSModal, setShowIOSModal] = useState(false);
  const toast = useToast();
  const t = useTranslations();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Verificăm dacă aplicația rulează deja ca PWA Nativ (standalone)
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;

    if (isStandalone) return;

    // 2. Verificăm dacă utilizatorul a închis recent prompt-ul (cooldown 7 zile)
    const dismissedUntil = localStorage.getItem(DISMISS_KEY);
    if (dismissedUntil && Date.now() < parseInt(dismissedUntil, 10)) {
      return;
    }

    // 3. Detectăm dacă dispozitivul este iOS (iPhone/iPad) sau un ecran mobil
    const ua = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(ua) && !(window as any).MSStream;
    setIsIOS(isIosDevice);

    const isMobileWidth = window.innerWidth <= 768;

    // 4. Ascultăm evenimentul nativ Android `beforeinstallprompt`
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setTimeout(() => {
        setShowPrompt(true);
      }, 1500);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // Dacă este iOS sau suntem în vizualizare mobilă (inclusiv pe localhost DevTools), afișăm prompt-ul
    if (isIosDevice || isMobileWidth) {
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 1500);

      return () => {
        clearTimeout(timer);
        window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      };
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleDismiss = () => {
    setShowPrompt(false);
    setShowIOSModal(false);
    // Cooldown 7 zile până la următoarea afișare
    const sevenDays = 7 * 24 * 60 * 60 * 1000;
    localStorage.setItem(DISMISS_KEY, (Date.now() + sevenDays).toString());
  };

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSModal(true);
      return;
    }

    if (!deferredPrompt) {
      toast.info(
        t("pwa.installToastTitle", "Aplicația Reznex"),
        t("pwa.installToastDescription", "Pentru a instala, folosește opțiunea «Adaugă pe ecranul principal» din meniul browserului.")
      );
      return;
    }

    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        toast.success(t("pwa.congratulations", "Felicitări!"), t("pwa.installedToast", "Aplicația Reznex a fost instalată pe ecranul tău principal."));
        setShowPrompt(false);
      }
      setDeferredPrompt(null);
    } catch (e) {
      console.error("Eroare la instalarea PWA:", e);
    }
  };

  if (!showPrompt) return null;

  return (
    <>
      {/* BANNER FLOTANT JOS (LIQUID-GLASS FLOATING BANNER) */}
      <AnimatePresence>
        {showPrompt && !showIOSModal && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-[99998] select-none"
          >
            <div className="relative rounded-3xl p-5 bg-white/90 dark:bg-[#121215]/95 backdrop-blur-2xl border border-white/80 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.18)] overflow-hidden">
              {/* Glow Accent Ambient Background */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#c8f044]/30 rounded-full blur-2xl pointer-events-none" />

              {/* Buton Închidere X */}
              <button
                onClick={handleDismiss}
                className="absolute top-3.5 right-3.5 p-1.5 rounded-full text-zinc-400 hover:text-zinc-800 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                title={t("rezai.close", "Închide")}
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-start gap-3.5">
                {/* ICONIȚĂ APLICAȚIE CU GLOW */}
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-2xl bg-[#c8f044] opacity-50 blur-sm" />
                  <div className="relative h-13 w-13 rounded-2xl bg-zinc-950 p-2 shadow-md flex items-center justify-center border border-zinc-800">
                    <Image
                      src="/logo.png"
                      alt="Reznex App Icon"
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* DETALII APLICAȚIE */}
                <div className="space-y-1 min-w-0 pr-4">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-900 dark:text-zinc-300">
                      {t("pwa.app", "Reznex App")}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#c8f044] text-[9px] font-black text-black border border-[#b5e033]">
                      {t("pwa.official", "OFICIAL")}
                    </span>
                  </div>

                  <h4 className="text-xs font-black text-zinc-950 dark:text-white truncate">
                    {t("pwa.addToHome", "Adaugă pe Ecranul Principal")}
                  </h4>

                  <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 leading-snug">
                    {t("pwa.description", "Acces instantaneu la lecții, pinout-uri și calculatoare RF direct din telefon.")}
                  </p>
                </div>
              </div>

              {/* BUTOANE ACȚIUNE */}
              <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.08] flex items-center justify-between gap-3">
                <button
                  onClick={handleDismiss}
                  className="px-3 py-2 rounded-xl text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {t("pwa.later", "Mai târziu")}
                </button>

                <button
                  onClick={handleInstallClick}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 hover:bg-black text-white text-xs font-black transition-all shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer border border-zinc-800"
                >
                  <Download className="h-3.5 w-3.5 text-[#c8f044]" />
                  <span>{isIOS ? t("pwa.installIos", "Instalează pe iOS") : t("pwa.install", "Instalează Aplicația")}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL INSTRUCȚIUNI DEDICAT iOS (SAFARI) */}
      <AnimatePresence>
        {showIOSModal && (
          <div className="fixed inset-0 z-[999999] flex items-end sm:items-center justify-center p-0 sm:p-4 select-none">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowIOSModal(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xl"
            />

            {/* Modal Card Sheet */}
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative w-full max-w-md bg-white dark:bg-[#121215] rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100 z-10 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-amber-500" />
                  <h3 className="text-sm font-black text-zinc-950 uppercase tracking-wider dark:text-zinc-100">
                    {t("pwa.installTitle", "Instalare Reznex pe iPhone")}
                  </h3>
                </div>
                <button
                  onClick={() => setShowIOSModal(false)}
                  className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-900 cursor-pointer dark:hover:text-zinc-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* PAȘI INSTALARE iOS */}
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/80 dark:bg-zinc-900 dark:border-white/10">
                  <div className="p-2 rounded-xl bg-blue-50 text-blue-600 font-black text-xs shrink-0 dark:bg-blue-950/30 dark:text-blue-300 ">
                    1
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-black text-zinc-900 flex items-center gap-1.5 dark:text-zinc-100">
                      {t("pwa.shareStep", "Apasă pe butonul Trimite / Share")}
                      <Share className="h-4 w-4 text-blue-600 inline dark:text-blue-300 " />
                    </p>
                    <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                      {t("pwa.shareDescription", "În bara de navigare Safari (jos pe iPhone sau sus pe iPad).")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/80 dark:bg-zinc-900 dark:border-white/10">
                  <div className="p-2 rounded-xl bg-amber-50 text-amber-600 font-black text-xs shrink-0 dark:bg-amber-950/30 dark:text-amber-300 ">
                    2
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-black text-zinc-900 flex items-center gap-1.5 dark:text-zinc-100">
                      {t("pwa.addStep", "Derulează și alege „Adaugă pe ecranul principal”")}
                      <PlusSquare className="h-4 w-4 text-zinc-900 inline dark:text-zinc-100" />
                    </p>
                    <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                      {t("pwa.addDescription", "Căutând opțiunea „Add to Home Screen”.")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200/80 dark:bg-emerald-950/30 dark:border-emerald-400/25 ">
                  <div className="p-2 rounded-xl bg-emerald-700 text-white font-black text-xs shrink-0">
                    3
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-black text-emerald-950 flex items-center gap-1.5 dark:text-emerald-300 ">
                      {t("pwa.confirmStep", "Apasă „Adaugă / Add”")}
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 inline dark:text-emerald-300 " />
                    </p>
                    <p className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 ">
                      {t("pwa.confirmDescription", "Aplicația Reznex va fi adăugată instant pe ecranul tău principal!")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleDismiss}
                  className="w-full py-3 rounded-2xl bg-zinc-950 hover:bg-black text-white text-xs font-black transition-all cursor-pointer"
                >
                  {t("pwa.done", "Am înțeles!")}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
