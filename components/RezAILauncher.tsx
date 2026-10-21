"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTranslations } from "@/context/LocaleContext";

export default function RezAILauncher({ compact = false }: { compact?: boolean }) {
  const t = useTranslations();
  const pathname = usePathname();
  if (["/login", "/register", "/pregatire/simulare", "/radio/examen", "/maintenance-login"].some(route => pathname === route || pathname.startsWith(`${route}/`))) return null;

  return (
    <button
      type="button"
      data-rezai-launcher
      aria-label={t("rezai.open", "Deschide RezAI")}
      title={t("rezai.open", "Deschide RezAI")}
      aria-haspopup="dialog"
      onClick={() => window.dispatchEvent(new Event("reznex:open-ai"))}
      className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-black/[0.08] bg-white/80 text-zinc-900 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-white hover:shadow-[0_3px_12px_rgba(0,0,0,0.08)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-100 dark:hover:bg-white/10 dark:focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none ${compact ? "w-11" : "px-4"}`}
    >
      <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
      {!compact && <span className="text-[13px] font-medium tracking-[-0.01em]">Rez AI</span>}
    </button>
  );
}
