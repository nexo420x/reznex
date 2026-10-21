"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, SlidersHorizontal, Sun, Moon, Laptop, type LucideIcon } from "lucide-react";
import { useTranslations } from "@/context/LocaleContext";
import { useTheme, type Theme } from "@/context/ThemeContext";
import HapticsToggle from "@/components/HapticsToggle";
import { HalloweenToggle } from "@/components/seasonal/Halloween";

function PreferenceSegments({ label, value, options, onChange }: {
  label: string;
  value: string;
  options: { value: string; label: string; icon?: LucideIcon }[];
  onChange: (value: string) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1 rounded-[14px] bg-black/[0.045] p-1 dark:bg-black/25">
      {options.map((option, index) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          tabIndex={value === option.value ? 0 : -1}
          onClick={() => onChange(option.value)}
          onKeyDown={event => {
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const next = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : (index + (["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 1) + options.length) % options.length;
            onChange(options[next].value);
            event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('button')[next]?.focus();
          }}
          className={`flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[11px] px-2 text-[12px] font-medium transition-[background-color,color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-700 dark:focus-visible:outline-zinc-200 motion-reduce:transition-none ${option.icon ? "flex-col py-2" : ""} ${value === option.value ? "bg-white text-zinc-950 shadow-[0_1px_5px_rgba(0,0,0,0.1)] dark:bg-[#414144] dark:text-white" : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"}`}
        >
          {option.icon && <option.icon size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />}
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function NavigationPreferences({ mobile = false }: { mobile?: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const { theme, setTheme } = useTheme();
  const t = useTranslations();

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !ref.current?.contains(event.target) && ref.current) ref.current.open = false;
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <details
      ref={ref}
      className={`group/preferences relative ${mobile ? "w-full" : "shrink-0"}`}
      onKeyDown={event => {
        if (event.key === "Escape" && ref.current?.open) {
          event.stopPropagation();
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget) && ref.current) ref.current.open = false;
      }}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-[13px] font-medium text-zinc-600 transition-colors hover:bg-black/[0.04] hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white [&::-webkit-details-marker]:hidden group-open/preferences:bg-black/[0.04] dark:group-open/preferences:bg-white/[0.06]">
        <SlidersHorizontal size={16} strokeWidth={1.75} aria-hidden="true" />
        {t("nav.preferences", "Preferințe")}
        <ChevronDown size={13} aria-hidden="true" className="transition-transform group-open/preferences:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className={`${mobile ? "absolute bottom-full mb-3 w-full" : "absolute right-0 top-full mt-3 w-[336px]"} z-20 max-h-[min(440px,60dvh)] overflow-y-auto rounded-[24px] border border-black/[0.07] bg-[#fdfdfd] p-4 shadow-[0_16px_60px_-12px_rgba(0,0,0,0.22)] dark:border-white/10 dark:bg-[#1c1c1e] dark:shadow-[0_16px_60px_-12px_rgba(0,0,0,0.5)]`}>
        <div className="space-y-2 pb-4">
          <p className="px-1 text-[12px] font-medium text-zinc-500 dark:text-zinc-400">{t("theme.appearance", "Aspect")}</p>
          <PreferenceSegments label={t("theme.appearance", "Aspect")} value={theme} onChange={value => setTheme(value as Theme)} options={[
            { value: "light", label: t("theme.light", "Luminos"), icon: Sun },
            { value: "dark", label: t("theme.dark", "Întunecat"), icon: Moon },
            { value: "system", label: t("theme.system", "Automat"), icon: Laptop },
          ]} />
        </div>
        <div className="mx-3 my-1 h-px bg-black/[0.06] dark:bg-white/[0.08]" />
        <div className="flex min-h-14 items-center justify-between gap-3 px-3 py-2">
          <span className="text-[13px] font-medium text-zinc-700 dark:text-zinc-200">{t("nav.preferencesFeedback", "Sunete și vibrații")}</span>
          <HapticsToggle variant="icon" className="h-11 w-11 shrink-0" />
        </div>
        <div className="flex min-h-14 items-center justify-between gap-3 px-3 py-2 not-has-[button]:hidden">
          <span className="text-[13px] font-medium text-zinc-700 dark:text-zinc-200">{t("nav.preferencesDecor", "Decor sezonier")}</span>
          <HalloweenToggle />
        </div>
      </div>
    </details>
  );
}
