"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isHapticsEnabled, toggleHaptics } from "@/lib/audio-haptics";
import { useTranslations } from "@/context/LocaleContext";

interface HapticsToggleProps {
  variant?: "icon" | "compact" | "full";
  className?: string;
}

export default function HapticsToggle({
  variant = "icon",
  className = "",
}: HapticsToggleProps) {
  const [enabled, setEnabled] = useState<boolean>(true);
  const [mounted, setMounted] = useState<boolean>(false);
  const t = useTranslations();

  useEffect(() => {
    setMounted(true);
    setEnabled(isHapticsEnabled());

    const handleHapticChange = (e: Event) => {
      const customEv = e as CustomEvent;
      setEnabled(Boolean(customEv.detail));
    };

    window.addEventListener("reznex_haptics_changed", handleHapticChange);
    return () => {
      window.removeEventListener("reznex_haptics_changed", handleHapticChange);
    };
  }, []);

  if (!mounted) return null;

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextState = toggleHaptics();
    setEnabled(nextState);
  };

  const titleText = enabled
    ? t("haptics.activeTitle", "Sunete & Vibrații UI Active (Apasă pentru dezactivare)")
    : t("haptics.inactiveTitle", "Sunete & Vibrații UI Dezactivate (Apasă pentru activare)");

  if (variant === "icon") {
    return (
      <button
        onClick={handleToggle}
        type="button"
        title={titleText}
        aria-label={titleText}
        className={`relative inline-flex items-center justify-center p-2 rounded-full transition-all duration-200 active:scale-90 border backdrop-blur-md ${
          enabled
            ? "bg-amber-400/15 border-amber-400/40 text-amber-700 hover:bg-amber-400/30 hover:text-amber-900 shadow-xs dark:text-amber-300 dark:hover:text-amber-300 "
            : "bg-zinc-100/60 border-zinc-200/80 text-zinc-400 hover:bg-zinc-200/80 hover:text-zinc-700 dark:bg-zinc-800/60 dark:border-white/10 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-200 "
        } ${className}`}
      >
        {enabled ? (
          <Volume2 size={15} className="stroke-[2.3] text-amber-600 dark:text-amber-300 " />
        ) : (
          <VolumeX size={15} className="stroke-[2] text-zinc-400" />
        )}
      </button>
    );
  }

  if (variant === "compact") {
    return (
      <button
        onClick={handleToggle}
        type="button"
        title={titleText}
        aria-label={titleText}
        className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-extrabold transition-all duration-200 active:scale-95 border ${
          enabled
            ? "bg-amber-400/15 border-amber-400/30 text-amber-900 hover:bg-amber-400/25 dark:text-amber-300 "
            : "bg-zinc-100 border-zinc-200/80 text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-800 dark:bg-zinc-800 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-200 "
        } ${className}`}
      >
        {enabled ? (
          <>
            <Volume2 size={14} className="stroke-[2.3] text-amber-600 shrink-0 dark:text-amber-300 " />
            <span>{t("haptics.on", "Sunete UI: Pornit")}</span>
          </>
        ) : (
          <>
            <VolumeX size={14} className="stroke-[2] text-zinc-400 shrink-0" />
            <span>{t("haptics.off", "Sunete UI: Oprit")}</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleToggle}
      type="button"
      title={titleText}
      aria-label={titleText}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all duration-300 shadow-xs border backdrop-blur-md active:scale-95 select-none ${
        enabled
          ? "bg-amber-500/10 border-amber-500/30 text-amber-900 hover:bg-amber-500/20 dark:text-amber-300 "
          : "bg-zinc-200/50 border-zinc-300/60 text-zinc-500 hover:bg-zinc-200/80 hover:text-zinc-800 dark:bg-zinc-800/50 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-200 "
      } ${className}`}
    >
      {enabled ? (
        <>
          <Volume2 size={13} className="text-amber-600 stroke-[2.5] dark:text-amber-300 " />
          <span>{t("haptics.onFull", "Sunete & Haptics ON")}</span>
        </>
      ) : (
        <>
          <VolumeX size={13} className="text-zinc-400 stroke-[2]" />
          <span>{t("haptics.offFull", "Sunete & Haptics OFF")}</span>
        </>
      )}
    </button>
  );
}
