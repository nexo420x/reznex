"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { translate } from "@/lib/i18n";

export const SUPPORTED_LOCALES = ["ro"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

type LocaleContextValue = {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function getLocaleFromPathname(pathname: string): Locale {
  return "ro";
}

function getLocalizedPath(pathname: string, locale: Locale) {
  return pathname.replace(/^\/(ro|en)(?=\/|$)/, "") || "/";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const locale = getLocaleFromPathname(pathname);
  const [storedLocale, setStoredLocale] = useState<Locale>(locale);

  useEffect(() => {
    setStoredLocale(locale);
    document.cookie = `NEXT_LOCALE=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(
    () => ({
      locale: storedLocale,
      setLocale: (nextLocale: Locale) => {
        if (nextLocale !== "ro" || nextLocale === storedLocale) return;
        document.cookie = "NEXT_LOCALE=ro; Path=/; Max-Age=31536000; SameSite=Lax";
        router.push(getLocalizedPath(pathname, "ro"));
      },
    }),
    [pathname, router, storedLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return context;
}

export function useTranslations() {
  const { locale } = useLocale();
  return (key: string, fallback: string) => translate(locale, key, fallback);
}
