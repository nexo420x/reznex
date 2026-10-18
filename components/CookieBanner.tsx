"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import styles from "./cookie-banner.module.css";
import { readConsent, clearAnalyticsStorage } from "@/lib/cookie-consent";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useLocale, useTranslations } from "@/context/LocaleContext";

/* ─────────────────────────────────────────────────────────────────────────
   Regulile după care funcționează bannerul (GDPR + ePrivacy):
   1. Nimic non-esențial nu pornește înainte de acord. Bannerul în sine folosește
      doar localStorage pentru a ține minte alegerea (necesar strict, exceptat de la acord).
   2. "Doar esențiale" și "Acceptă tot" au aceeași dimensiune, formă și pondere vizuală.
      Refuzul nu e ascuns și nu cere mai mulți pași decât acceptul.
   3. Nu blochează site-ul (nu e "cookie wall"): paginile rămân utilizabile.
   4. Acordul se poate retrage oricând: evenimentul `reznex:open-cookie-settings`
      redeschide bannerul (vezi butonul "Setări cookie" din subsol).
   5. Alegerea expiră după 12 luni, apoi se cere din nou.
   6. Dacă stocarea e blocată de browser, nu presupunem acord: nu se pornește nimic.
   ───────────────────────────────────────────────────────────────────────── */

const CONSENT_KEY = "reznex_cookie_consent"; // "acceptat" | "refuzat"
const CONSENT_AT_KEY = "reznex_cookie_consent_at"; // ISO timestamp (dovada momentului alegerii)
const VISITOR_KEY = "reznex_analytics_visitor";


export const OPEN_COOKIE_SETTINGS_EVENT = "reznex:open-cookie-settings";
const ACCEPT_EVENT = "reznex:analytics-consent";
const WITHDRAW_EVENT = "reznex:analytics-consent-withdrawn";

type Consent = "acceptat" | "refuzat";

/* Funcție utilitară pentru orice buton "Setări cookie" din site */
export function openCookieSettings() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
}

function writeConsent(value: Consent): boolean {
  try {
    localStorage.setItem(CONSENT_KEY, value);
    localStorage.setItem(CONSENT_AT_KEY, new Date().toISOString());
    return true;
  } catch {
    return false;
  }
}

const EASE = "ease-[cubic-bezier(0.28,0.11,0.32,1)]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

/* Același stil pentru ambele butoane: refuzul nu e mai mic, mai pal sau mai greu de găsit decât acceptul. */
const CHOICE_BTN = `inline-flex h-11 flex-1 items-center justify-center rounded-full bg-black/[0.07] dark:bg-white/[0.08] px-4 text-[14px] font-medium tracking-[-0.01em] text-zinc-950 dark:text-zinc-100 transition-[transform,background-color] duration-200 ${EASE} active:scale-[0.97] active:duration-75 [@media(hover:hover)]:hover:bg-black/[0.12] dark:[@media(hover:hover)]:hover:bg-white/[0.14] ${FOCUS}`;

const LINK = `rounded-sm font-medium text-zinc-950 dark:text-zinc-100 underline decoration-zinc-400 dark:decoration-zinc-600 underline-offset-2 transition-colors hover:decoration-zinc-950 dark:hover:decoration-zinc-100 ${FOCUS}`;

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [reopened, setReopened] = useState(false);
  const [current, setCurrent] = useState<Consent | null>(null);
  const pathname = usePathname();
  const { locale } = useLocale();
  const t = useTranslations();
  const firstBtnRef = useRef<HTMLButtonElement>(null);
  const en = locale === "en";

  // La încărcare: dacă nu există o alegere valabilă, arătăm bannerul. Nimic nu pornește până atunci.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const existing = readConsent();
      setCurrent(existing);
      setVisible(!existing);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Redeschidere din "Setări cookie" + sincronizare între taburi
  useEffect(() => {
    const onOpen = () => {
      setCurrent(readConsent());
      setReopened(true);
      setVisible(true);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === CONSENT_KEY || e.key === null) {
        const next = readConsent();
        setCurrent(next);
        setVisible(!next);
      }
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpen);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpen);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  // Dacă utilizatorul a cerut explicit setările, mutăm focusul pe prima alegere
  useEffect(() => {
    if (visible && reopened) firstBtnRef.current?.focus();
  }, [visible, reopened]);

  const close = useCallback(() => {
    setVisible(false);
    setReopened(false);
  }, []);

  const handleAccept = () => {
    if (writeConsent("acceptat")) {
      setCurrent("acceptat");
      // Analizele anonime pornesc DOAR de aici: componenta de analytics ascultă acest eveniment
      window.dispatchEvent(new Event(ACCEPT_EVENT));
    }
    close();
  };

  const handleRefuse = () => {
    const wasAccepted = current === "acceptat";
    writeConsent("refuzat");
    setCurrent("refuzat");
    try {
      localStorage.removeItem(VISITOR_KEY);
    } catch {
      /* stocare indisponibilă: nu avem ce șterge */
    }
    // Retragerea acordului: componentele de analiză trebuie să se oprească imediat
    clearAnalyticsStorage();
    window.dispatchEvent(new Event(WITHDRAW_EVENT));
    if (wasAccepted) window.location.reload();
    close();
  };

  // Pagina de mentenanță nu afișează bannerul
  const show = visible && pathname !== "/maintenance-login";

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {show && (
          <motion.div
            data-cookie-banner
            role="region"
            aria-labelledby="cookie-title"
            aria-describedby="cookie-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.5, ease: [0.28, 0.11, 0.32, 1] }}
            className={`${styles.banner} fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[90] rounded-[28px] bg-white/80 dark:bg-[#121215]/90 p-5 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.3)] dark:shadow-[0_24px_70px_-20px_rgba(0,0,0,0.7)] ring-1 ring-black/[0.06] dark:ring-white/[0.08] backdrop-blur-2xl backdrop-saturate-150 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-[400px] [@media(prefers-reduced-transparency:reduce)]:bg-white dark:[@media(prefers-reduced-transparency:reduce)]:bg-[#121215] [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none`}
          >
            <h2 id="cookie-title" className="text-[15px] font-semibold tracking-[-0.015em] text-zinc-950 dark:text-zinc-100">
              {t("cookies.title", en ? "Privacy" : "Confidențialitate")}
            </h2>

            <p id="cookie-desc" className="mt-1.5 text-[13px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
              {t(
                "cookies.description",
                "Folosim stocare esențială și, cu acordul tău, Reznex Analytics, Google Analytics, Vercel Analytics și Speed Insights pentru statistici de trafic și performanță. Analizele pot utiliza identificatori online și date despre dispozitiv."
              )}{" "}
              {t(
                "cookies.consentNote",
                "Cookie-urile esențiale sunt necesare ca site-ul să funcționeze. Analizele pornesc doar dacă accepți."
              )}
            </p>

            <p className="mt-2.5 text-[12px] leading-[1.5] text-zinc-500 dark:text-zinc-400">
              {t("cookies.browseAgreement", en ? "Read our" : "Detalii în")}{" "}
              <Link href="/terms" className={LINK}>{t("common.terms", en ? "Terms" : "Termeni")}</Link>{" "}
              {en ? "and" : "și"}{" "}
              <Link href="/privacy" className={LINK}>{t("common.privacy", en ? "Privacy Policy" : "Politica de Confidențialitate")}</Link>.
            </p>

            {reopened && current && (
              <p className="mt-2.5 text-[12px] font-medium text-zinc-700 dark:text-zinc-300" role="status">
                {en ? "Your current choice: " : "Alegerea ta curentă: "}
                {current === "acceptat" ? (en ? "accept all" : "acceptat tot") : (en ? "essential only" : "doar esențiale")}
              </p>
            )}

            <div className="mt-4 flex gap-2.5">
              <button ref={firstBtnRef} type="button" onClick={handleRefuse} className={CHOICE_BTN}>
                {t("cookies.essential", "Doar esențiale")}
              </button>
              <button type="button" onClick={handleAccept} className={CHOICE_BTN}>
                {t("cookies.acceptAll", "Acceptă tot")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
