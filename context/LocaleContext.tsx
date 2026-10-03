"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translate } from "@/lib/i18n";

export const SUPPORTED_LOCALES = ["ro", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

type LocaleContextValue = {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children, initialLocale = "ro" }: { children: React.ReactNode; initialLocale?: Locale }) {
  const [storedLocale, setStoredLocale] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = storedLocale;
  }, [storedLocale]);

  const value = useMemo(
    () => ({
      locale: storedLocale,
      setLocale: (nextLocale: Locale) => {
        if (nextLocale === storedLocale) return;
        document.cookie = `NEXT_LOCALE=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;
        setStoredLocale(nextLocale);
      },
    }),
    [storedLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

const defaultLocaleContext: LocaleContextValue = {
  locale: "ro",
  setLocale: () => {},
};

export function useLocale() {
  const context = useContext(LocaleContext);
  return context ?? defaultLocaleContext;
}

export function useTranslations() {
  const { locale } = useLocale();
  return (key: string, fallback: string) => translate(locale, key, fallback);
}
