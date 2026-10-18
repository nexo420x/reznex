"use client";

import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Laptop, Moon, Sun } from "lucide-react";
import { useTheme, type Theme } from "@/context/ThemeContext";
import { useTranslations } from "@/context/LocaleContext";

export default function ThemeToggle({ variant = "icon", className = "" }: { variant?: "icon" | "segmented" | "menu"; className?: string }) {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  const t = useTranslations();
  const id = useId();
  const reduceMotion = useReducedMotion();
  const labels = { light: t("theme.light", "Luminos"), dark: t("theme.dark", "Întunecat"), system: t("theme.system", "Automat") };
  const isDark = resolvedTheme === "dark";
  const options = [{ id: "light", Icon: Sun }, { id: "dark", Icon: Moon }, { id: "system", Icon: Laptop }] as const;

  if (variant === "icon") return (
    <button type="button" onClick={toggleTheme}
      aria-label={isDark ? t("theme.switchLight", "Activează tema luminoasă") : t("theme.switchDark", "Activează tema întunecată")}
      title={`${t("theme.appearance", "Aspect")}: ${labels[theme]}`}
      className={`relative flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.04] bg-black/[0.05] text-amber-700 transition-[transform,background-color,border-color] duration-200 ease-out active:scale-[0.96] hover:bg-black/[0.09] dark:border-white/[0.08] dark:bg-white/[0.08] dark:text-amber-300 dark:hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-white ${className}`}>
      <AnimatePresence initial={false}>
        <motion.span key={resolvedTheme} className="absolute" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.18 }}>
          {isDark ? <Moon size={16} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );

  const select = (value: Theme) => setTheme(value);
  return (
    <div role="radiogroup" aria-label={t("theme.appearance", "Aspect")} className={`relative inline-flex items-center rounded-2xl border border-black/[0.06] bg-black/[0.04] p-1 dark:border-white/[0.08] dark:bg-white/[0.06] ${className}`}>
      {options.map(({ id: value, Icon }, index) => (
        <button key={value} type="button" role="radio" aria-checked={theme === value} tabIndex={theme === value ? 0 : -1}
          onClick={() => select(value)}
          onKeyDown={event => {
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const next = event.key === "Home" ? 0 : event.key === "End" ? 2 : (index + (["ArrowLeft", "ArrowUp"].includes(event.key) ? 2 : 1)) % 3;
            select(options[next].id);
            event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
          }}
          className={`relative flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white sm:px-4 ${theme === value ? "text-zinc-950 dark:text-white" : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"}`}>
          {theme === value && <motion.span layoutId={`${id}-theme-pill`} className="absolute inset-0 rounded-xl bg-white shadow-sm dark:bg-zinc-700" transition={{ type: "spring", bounce: 0, duration: reduceMotion ? 0 : 0.3 }} />}
          <span className="relative z-10 flex items-center gap-2"><Icon size={15} aria-hidden="true" /><span>{labels[value]}</span></span>
        </button>
      ))}
    </div>
  );
}
