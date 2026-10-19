"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Download,
  PlusSquare,
  Share,
  ShieldCheck,
  Smartphone,
  WifiOff,
  Zap,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function PWAHomepageSection() {
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<InstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const toast = useToast();
  const { locale } = useLocale();
  const t = useTranslations();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua) && !(window as unknown as { MSStream?: unknown }).MSStream);
    setIsAndroid(/android/.test(ua));

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as InstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
          toast.success(
            t("pwa.congratulations", "Felicitări!"),
            t("pwa.installedToast", "Aplicația Reznex a fost adăugată pe ecranul principal.")
          );
          setIsInstalled(true);
        }
        setDeferredPrompt(null);
      } catch (error) {
        console.error("Eroare la instalarea aplicației:", error);
      }
      return;
    }

    toast.info(
      t("pwa.installToastTitle", "Instalează aplicația"),
      t("pwa.installToastDescription", "Deschide meniul browserului și alege «Adaugă pe ecranul principal».")
    );
  };

  const deviceLabel = isIOS
    ? t("pwa.deviceIos", "Dispozitiv: iPhone / iPad")
    : isAndroid
      ? t("pwa.deviceAndroid", "Dispozitiv: Android")
      : t("pwa.deviceDesktop", "Dispozitiv: Desktop / PWA Ready");

  return (
    <section className="relative z-10 px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="mx-auto max-w-[1120px]">
        <div className="rounded-[28px] border border-zinc-200/80 dark:border-white/10 bg-white dark:bg-[#121215] p-5 shadow-[0_12px_36px_rgba(24,24,27,0.045)] sm:rounded-[32px] sm:p-8">
          <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="min-w-0 flex-1 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-white/5 px-3 py-1.5 text-xs font-medium tracking-[-0.01em] text-zinc-600 dark:text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d6a900]" aria-hidden="true" />
                {deviceLabel}
              </span>

              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[17px] bg-[#facc15] text-zinc-950">
                  <Smartphone className="h-[22px] w-[22px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-semibold leading-tight tracking-[-0.035em] text-zinc-950 dark:text-white sm:text-2xl">
                      {tr("Atelierul Reznex", "Reznex Workshop")}
                    </h2>
                    <span className="rounded-full bg-[#f5f5f7] dark:bg-white/10 px-2 py-1 text-[10px] font-semibold tracking-[0.04em] text-zinc-600 dark:text-zinc-300">
                      {tr("APLICAȚIE", "APP")}
                    </span>
                  </div>
                  <p className="mt-1 max-w-2xl text-sm leading-[1.5] text-zinc-600 dark:text-zinc-400">
                    {tr(
                      "Caietul, lecturile salvate și uneltele tale, într-un spațiu pregătit pentru acces rapid.",
                      "Your notebook, saved reads, and tools in one place, ready for quick access."
                    )}
                  </p>
                </div>
              </div>

              <ul className="flex flex-wrap gap-2" aria-label={tr("Avantajele aplicației", "App benefits")}>
                <li className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-white/5 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  <Zap className="h-3.5 w-3.5 text-amber-600 dark:text-amber-300 " aria-hidden="true" />
                  {t("pwa.instantAccess", "Acces rapid")}
                </li>
                <li className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-white/5 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  <WifiOff className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                  {tr("Unelte offline", "Offline tools")}
                </li>
                <li className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] dark:bg-white/5 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                  {t("pwa.noStore", "Fără magazin de aplicații")}
                </li>
              </ul>
            </div>

            <div className="w-full shrink-0 md:max-w-[300px]">
              {isInstalled ? (
                <div role="status" className="rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold tracking-[-0.01em] text-zinc-900 dark:text-white">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-300 " aria-hidden="true" />
                    {t("pwa.alreadyInstalled", "Aplicația Reznex este deja instalată!")}
                  </div>
                  <p className="mt-1 pl-7 text-sm leading-[1.45] text-zinc-600 dark:text-zinc-400">
                    {t("pwa.openHome", "Deschide-o direct de pe ecranul principal.")}
                  </p>
                </div>
              ) : isIOS ? (
                <div className="rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] p-4">
                  <p className="mb-3 text-sm font-semibold tracking-[-0.015em] text-zinc-900 dark:text-white">
                    {t("pwa.installOnIphone", "Instalează pe iPhone")}
                  </p>
                  <ol className="space-y-2 text-sm leading-[1.4] text-zinc-600 dark:text-zinc-400">
                    <li className="flex items-center gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200">1</span>
                      <span>{tr("Apasă", "Tap")} <Share className="mx-0.5 inline h-4 w-4" aria-hidden="true" /> <strong className="font-semibold text-zinc-800 dark:text-zinc-200">{tr("Partajează", "Share")}</strong> {tr("în Safari", "in Safari")}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200">2</span>
                      <span>{tr("Alege", "Choose")} <PlusSquare className="mx-0.5 inline h-4 w-4" aria-hidden="true" /> <strong className="font-semibold text-zinc-800 dark:text-zinc-200">{tr("Adaugă pe ecranul principal", "Add to Home Screen")}</strong></span>
                    </li>
                  </ol>
                </div>
              ) : (
                <div>
                  <button
                    type="button"
                    onClick={handleInstallClick}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#facc15] px-5 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 transition-[transform,background-color] duration-200 ease-out hover:bg-[#eab308] active:scale-[0.97] active:duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 motion-reduce:transition-none"
                  >
                    <Download className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                    {t("pwa.install", "Instalează aplicația Reznex")}
                  </button>
                  <p className="mt-2 text-center text-xs leading-[1.4] text-zinc-500 dark:text-zinc-400">
                    {t("pwa.compatible", "Compatibilă cu Android și Chrome. Fără magazin de aplicații.")}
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
