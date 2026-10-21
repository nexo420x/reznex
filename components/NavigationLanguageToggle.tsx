"use client";

import { useLocale, useTranslations } from "@/context/LocaleContext";

export default function NavigationLanguageToggle() {
  const { locale, setLocale } = useLocale();
  const t = useTranslations();
  const nextLocale = locale === "ro" ? "en" : "ro";
  const label = nextLocale === "en"
    ? t("nav.switchEnglish", "Schimbă limba în engleză")
    : t("nav.switchRomanian", "Schimbă limba în română");

  return (
    <button
      type="button"
      data-navigation-language
      onClick={() => setLocale(nextLocale)}
      aria-label={label}
      title={nextLocale === "en" ? "English" : "Română"}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold tracking-wide text-zinc-600 transition-colors hover:bg-black/[0.05] hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-zinc-300 dark:hover:bg-white/[0.08] dark:hover:text-white motion-reduce:transition-none"
    >
      <span lang={nextLocale}>{nextLocale.toUpperCase()}</span>
    </button>
  );
}
