"use client";

import React from "react";
import {
  Award,
  Radio,
  Cpu,
  Layers,
  Globe,
  ShieldCheck,
  Lock,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { UserBadgeState } from "@/src/lib/badges";
import { useLocale, useTranslations } from "@/context/LocaleContext";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface BadgeCardProps {
  item: UserBadgeState;
  compact?: boolean;
}

export function BadgeCard({ item, compact = false }: BadgeCardProps) {
  const { badge, isUnlocked } = item;
  const t = useTranslations();
  const { locale } = useLocale();
  const englishCopy: Record<string, { title: string; description: string; hint: string }> = {
    pioneer: { title: "Reznex Pioneer", description: "A founding member from the Reznex community’s early days.", hint: "Awarded to the first founding members of the community." },
    radio_op: { title: "Certified Radio Operator", description: "A licensed radio operator with a verified callsign.", hint: "Add a callsign in your account settings." },
    maker_pro: { title: "Active Maker", description: "Published at least one technical project on Reznex.", hint: "Publish a project in the Reznex community." },
    maker_elite: { title: "Prolific Maker", description: "An outstanding contributor with 3 or more published technical projects.", hint: "Publish at least three projects on Reznex." },
    github_linked: { title: "Open Source Contributor", description: "A fan of open source with a linked GitHub profile.", hint: "Add your GitHub profile link in your account settings." },
    website_linked: { title: "Web Contributor", description: "Owns a personal technology website or blog.", hint: "Add a link to your personal website in your account settings." },
    security_first: { title: "Security Minded", description: "A complete, privacy-conscious bio and location.", hint: "Complete your bio and location in your account settings." },
  };
  const copy = englishCopy[badge.id];
  const title = locale === "en" ? copy?.title || badge.title : badge.title;
  const description = locale === "en" ? copy?.description || badge.description : badge.description;
  const unlockHint = locale === "en" ? copy?.hint || badge.unlockHint : badge.unlockHint;

  const renderIcon = (className: string) => {
    switch (badge.iconName) {
      case "award":
        return <Award className={className} />;
      case "radio":
        return <Radio className={className} />;
      case "cpu":
        return <Cpu className={className} />;
      case "layers":
        return <Layers className={className} />;
      case "github":
        return <GithubIcon className={className} />;
      case "globe":
        return <Globe className={className} />;
      case "shield":
        return <ShieldCheck className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  if (compact) {
    if (!isUnlocked) return null;

    return (
      <div
        title={`${title} — ${description}`}
        className={`group relative inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl ${badge.colorClass.bg} ${badge.colorClass.border} border text-xs font-black ${badge.colorClass.text} shadow-xs hover:scale-105 transition-all duration-200 cursor-pointer overflow-hidden`}
      >
        <div className={`absolute inset-0 ${badge.colorClass.glow} opacity-0 group-hover:opacity-100 transition-opacity blur-md pointer-events-none`} />
        <div className="relative z-10 shrink-0">
          {renderIcon(`h-4 w-4 ${badge.colorClass.iconColor}`)}
        </div>
        <span className="relative z-10 tracking-tight">{title}</span>
      </div>
    );
  }

  return (
    <div
      className={`group relative rounded-3xl p-5 border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
        isUnlocked
          ? `bg-white/95 backdrop-blur-xl  dark:bg-zinc-900/95 ${badge.colorClass.border} shadow-xs hover:shadow-lg hover:-translate-y-1`
          : "bg-zinc-100/50 border-zinc-200/60 opacity-60 grayscale hover:grayscale-0 hover:opacity-90 dark:bg-zinc-800/50 dark:border-white/10 "
      }`}
    >
      {/* DECORATIVE GLOW FOR UNLOCKED BADGES */}
      {isUnlocked && (
        <div
          className={`absolute top-0 right-0 w-32 h-32 ${badge.colorClass.glow} blur-[40px] pointer-events-none rounded-full group-hover:scale-125 transition-transform duration-500`}
        />
      )}

      <div className="relative z-10 space-y-3">
        <div className="flex items-center justify-between">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-xs transition-transform group-hover:scale-110 ${
              isUnlocked
                ? `${badge.colorClass.bg} ${badge.colorClass.border}`
                : "bg-zinc-200 border-zinc-300 text-zinc-400 dark:bg-zinc-800 dark:border-white/10 "
            }`}
          >
            {renderIcon(
              `h-6 w-6 ${isUnlocked ? badge.colorClass.iconColor : "text-zinc-400"}`
            )}
          </div>

          <div className="shrink-0">
            {isUnlocked ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-950 text-[10px] font-black uppercase tracking-wider dark:text-emerald-300 ">
                <CheckCircle2 className="h-3 w-3 text-emerald-600 dark:text-emerald-300 " />
                <span>{t("badges.unlocked", "Obținut")}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-200/80 text-zinc-600 text-[10px] font-bold uppercase tracking-wider dark:bg-zinc-800/80 dark:text-zinc-400">
                <Lock className="h-3 w-3 text-zinc-400" />
                <span>{t("badges.locked", "Închis")}</span>
              </span>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-black text-zinc-950 tracking-tight dark:text-zinc-100">
              {title}
            </h4>
          </div>
          <p className="text-xs font-medium text-zinc-600 leading-relaxed dark:text-zinc-400">
            {description}
          </p>
        </div>
      </div>

      <div className="relative z-10 pt-4 mt-3 border-t border-zinc-100/80 text-[11px] font-semibold text-zinc-500 dark:border-white/10 dark:text-zinc-400">
        {isUnlocked ? (
          <span className="text-emerald-950 font-bold flex items-center gap-1 dark:text-emerald-300 ">
            <Sparkles className="h-3 w-3 text-amber-500" />
            <span>{t("badges.unlockedOn", "Deblocat pe Reznex")}</span>
          </span>
        ) : (
          <span className="text-zinc-600 flex items-center gap-1 dark:text-zinc-400">
            <span>{t("badges.unlockHow", "Cum deblochezi:")}</span>
            <strong className="text-zinc-900 font-bold dark:text-zinc-100">{unlockHint}</strong>
          </span>
        )}
      </div>
    </div>
  );
}
