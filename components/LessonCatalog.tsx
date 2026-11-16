"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig, motion, useReducedMotion, type Variants } from "framer-motion";
import { Inter } from "next/font/google";
import { Clock, ChevronRight, Search, AlertTriangle, Sparkles } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import { useTranslations } from "@/context/LocaleContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

/* ─────────────────────────────────────────────────────────────────────────
   Same system as the homepage, with type one step heavier:
   headings 700, UI labels 600, body 500 (was 400/600/400).
   Yellow only appears on the hero's solder pads on this page.
   ───────────────────────────────────────────────────────────────────────── */

const YELLOW = "#facc15";
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const H2 =
  "[font-size:clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-zinc-950 dark:text-white [text-wrap:balance]";

/* ─── Hero motion ──────────────────────────────────────────────────────── */

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const TRACES: { d: string; pad: [number, number] }[] = [
  { d: "M-40 560H150L200 510H340L400 450H520", pad: [520, 450] },
  { d: "M-40 630H230L266 594H390", pad: [390, 594] },
  { d: "M1480 510H1290L1240 460H1100L1040 400H920", pad: [920, 400] },
  { d: "M1480 590H1230L1194 554H1080", pad: [1080, 554] },
];

function HeroTraces() {
  const reduce = useReducedMotion();
  const mask = "radial-gradient(ellipse 62% 72% at 50% 38%, transparent 34%, #000 86%)";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 700"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {TRACES.map((trace, i) => {
        const delay = 0.35 + i * 0.12;
        return (
          <g key={trace.d}>
            <motion.path
              d={trace.d}
              fill="none"
              stroke="currentColor" className="text-zinc-900 dark:text-zinc-300"
              strokeOpacity={0.16}
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1], delay }}
            />
            <motion.circle
              cx={trace.pad[0]}
              cy={trace.pad[1]}
              r={4}
              fill={YELLOW}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: delay + 1.4 }}
            />
          </g>
        );
      })}
    </svg>
  );
}

export interface CatalogLesson {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  analogy: string;
  unlockedSkill: string;
  durationMinutes: number;
  difficulty: string;
  icon: React.ElementType;
  isNew?: boolean;
}

type LessonCatalogProps = {
  basePath: string;
  title: React.ReactNode;
  titleAccent: React.ReactNode;
  description: React.ReactNode;
  searchPlaceholder: string;
  lessons: CatalogLesson[];
  tabs: { id: string; label: string }[];
  noticeTitle: string;
  noticeBody: React.ReactNode;
  noticeFooter: React.ReactNode;
  newLessonNotice?: { eyebrow: string; title: string; description: string; href: string; action: string };
  rulesTitle: string;
  rulesDescription: React.ReactNode;
  rules: { title: string; desc: string }[];
  rulesFooter: React.ReactNode;
  renderLessonAction?: (lesson: CatalogLesson) => React.ReactNode;
};

type CardLabels = { learn: string; level: string; read: string; start: string; new: string };

function LessonCard({
  lesson,
  featured,
  labels,
  basePath,
  action,
}: {
  lesson: CatalogLesson;
  featured: boolean;
  labels: CardLabels;
  basePath: string;
  action?: React.ReactNode;
}) {
  const Icon = lesson.icon;

  return (
    <article id={lesson.id === "10" ? "new-lessons" : undefined} className={`relative ${featured ? "lg:col-span-3" : ""}`}>
    <Link
      href={`${basePath}/${lesson.slug}`}
      className={[
        "group flex h-full flex-col justify-between rounded-[28px] bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/60 dark:border-white/[0.08] p-7 sm:p-8",
        "transition-[transform,background-color] duration-200 ease-out active:scale-[0.985] active:duration-75",
        "[@media(hover:hover)]:hover:bg-[#efeff2] dark:[@media(hover:hover)]:hover:bg-[#18181b]",
        featured ? "lg:rounded-[32px] lg:p-12" : "",
        FOCUS,
      ].join(" ")}
    >
      <div className={featured ? "grid gap-10 lg:grid-cols-2 lg:gap-16" : ""}>
        <div>
          <div className={`flex items-center justify-between gap-4 ${action ? "pr-12" : ""}`}>
            <span className="flex items-center gap-2.5 text-[13px] font-semibold text-zinc-600 dark:text-zinc-400">
              <Icon size={22} strokeWidth={1.75} className="shrink-0 text-zinc-900 dark:text-white" aria-hidden="true" />
              {lesson.categoryLabel}
              {lesson.isNew && <span className="rounded-full bg-[#facc15] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-zinc-950">{labels.new}</span>}
            </span>
            <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
              <Clock size={14} strokeWidth={2} aria-hidden="true" />
              {lesson.durationMinutes} min
            </span>
          </div>

          {featured && <p className="mt-10 text-[13px] font-semibold text-zinc-950 dark:text-white dark:text-white">{labels.start}</p>}

          <h3
            className={`font-bold text-zinc-950 dark:text-white [text-wrap:balance] ${
              featured
                ? "mt-2 [font-size:clamp(1.75rem,3.2vw,2.5rem)] leading-[1.08] tracking-[-0.03em]"
                : "mt-8 text-[1.375rem] leading-[1.2] tracking-[-0.02em]"
            }`}
          >
            {lesson.title}
          </h3>
          <p className={`mt-3 font-medium leading-[1.5] text-zinc-600 dark:text-zinc-300 dark:text-zinc-400 [text-wrap:pretty] ${featured ? "max-w-lg text-[17px]" : "text-[15px]"}`}>
            {lesson.analogy}
          </p>
        </div>

        <div className={featured ? "lg:self-end" : "mt-6 border-t border-zinc-200 dark:border-white/[0.08] pt-5"}>
          <p className="text-[13px] font-semibold text-zinc-950 dark:text-white dark:text-white">{labels.learn}</p>
          <p className={`mt-1.5 font-medium leading-[1.5] text-zinc-600 dark:text-zinc-300 ${featured ? "text-[17px]" : "text-[15px]"}`}>
            {lesson.unlockedSkill}
          </p>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <span className="text-[13px] font-medium text-zinc-600 dark:text-zinc-400">
          {labels.level}: <span className="font-semibold text-zinc-950 dark:text-white">{lesson.difficulty}</span>
        </span>
        <span className="inline-flex items-center text-[15px] font-semibold text-zinc-950 dark:text-white">
          {labels.read}
          <ChevronRight
            size={18}
            strokeWidth={2}
            className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
    {action && <div className={`absolute right-5 top-5 sm:right-6 sm:top-6 ${featured ? "lg:right-10 lg:top-10" : ""}`}>{action}</div>}
    </article>
  );
}

export default function LessonCatalog({
  basePath, title, titleAccent, description, searchPlaceholder, lessons, tabs,
  noticeTitle, noticeBody, noticeFooter, newLessonNotice, rulesTitle, rulesDescription, rules, rulesFooter, renderLessonAction,
}: LessonCatalogProps) {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const searchId = basePath.slice(1) + "-search";
  const query = searchQuery.trim().toLowerCase();
  const filteredLessons = lessons.filter(lesson =>
    (activeTab === "all" || lesson.category === activeTab) &&
    (!query || [lesson.title, lesson.analogy, lesson.unlockedSkill].some(text => text.toLowerCase().includes(query)))
  );
  const showFeatured = activeTab === "all" && !query;
  const labels: CardLabels = {
    learn: t("catalog.learn", "Ce înveți"), level: t("catalog.level", "Nivel"),
    read: t("catalog.read", "Citește ghidul"), start: t("catalog.start", "Începe de aici"),
    new: t("catalog.new", "Nou"),
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} flex min-h-screen flex-col overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-white antialiased selection:bg-[#facc15] selection:text-black`}
        style={{
          fontFamily:
            "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        }}
      >
        <Navbar />

        <main className="flex-1">
          {/* Hero + search */}
          <section className="relative isolate overflow-hidden px-5 pb-14 pt-32 text-center sm:px-8 sm:pb-20 sm:pt-40">
            <HeroTraces />

            <motion.div
              variants={heroContainer}
              initial="hidden"
              animate="visible"
              className="mx-auto flex max-w-4xl flex-col items-center"
            >
              <motion.h1
                variants={heroItem}
                className="[font-size:clamp(2.5rem,6.5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-zinc-950 dark:text-white [text-wrap:balance]"
              >
                {title}
                <span className="block text-zinc-400 dark:text-zinc-400">
                  {titleAccent}
                </span>
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="mt-6 max-w-[34rem] text-[clamp(1.0625rem,2vw,1.25rem)] font-medium leading-[1.5] text-zinc-600 dark:text-zinc-300 dark:text-zinc-400 [text-wrap:pretty]"
              >
                {description}
              </motion.p>

              <motion.div variants={heroItem} className="relative mt-10 w-full max-w-md">
                <label htmlFor={searchId} className="sr-only">
                  {t("catalog.searchLabel", "Caută un ghid")}
                </label>
                <Search
                  size={18}
                  strokeWidth={2}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400"
                  aria-hidden="true"
                />
                <input
                  id={searchId}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="h-12 w-full rounded-full bg-[#f5f5f7] dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] pl-12 pr-5 text-base font-medium text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 transition-shadow duration-150 focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white/20"
                />
              </motion.div>
            </motion.div>
          </section>

          <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
            {/* Safety notice: calm, but impossible to miss */}
            <aside
              aria-labelledby="safety-title"
              className="mx-auto mb-14 max-w-3xl rounded-[24px] bg-amber-50 dark:bg-amber-950/20 p-6 ring-1 ring-inset ring-amber-900/10 dark:ring-amber-500/20 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <AlertTriangle size={24} strokeWidth={1.75} className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <div>
                  <h2 id="safety-title" className="text-[17px] font-semibold tracking-[-0.01em] text-amber-950 dark:text-amber-200">
                    {noticeTitle}
                  </h2>
                  <p className="mt-2 text-[15px] font-medium leading-[1.55] text-amber-950 dark:text-amber-200/80">
                    {noticeBody}
                  </p>
                  <p className="mt-3 text-[15px] font-medium text-amber-950 dark:text-amber-200">
                    {noticeFooter}
                  </p>
                </div>
              </div>
            </aside>

            {newLessonNotice && (
              <aside className="mx-auto mb-10 max-w-5xl rounded-[26px] bg-[#f5f5f7] p-6 dark:bg-[#121215] sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8" aria-labelledby="new-lessons-title">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#facc15] text-zinc-950"><Sparkles size={19} aria-hidden="true" /></span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">{newLessonNotice.eyebrow}</p>
                    <h2 id="new-lessons-title" className="mt-1 text-[20px] font-semibold leading-tight tracking-[-0.025em] text-zinc-950 dark:text-white sm:text-2xl">{newLessonNotice.title}</h2>
                    <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{newLessonNotice.description}</p>
                  </div>
                </div>
                <a href={newLessonNotice.href} className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-zinc-950 px-5 text-sm font-semibold text-white transition-transform active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:bg-white dark:text-zinc-950 dark:focus-visible:outline-white sm:mt-0 sm:shrink-0">{newLessonNotice.action}<ChevronRight size={17} className="ml-1" aria-hidden="true" /></a>
              </aside>
            )}

            {/* Filters */}
            <div
              role="group"
              aria-label={t("catalog.filterLabel", "Filtrează ghidurile")}
              className="-mx-5 flex overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div className="mx-auto flex gap-2">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={[
                        "h-10 shrink-0 whitespace-nowrap rounded-full px-4 text-[14px] font-semibold",
                        "transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] active:duration-75",
                        isActive ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-sm" : "bg-[#f5f5f7] dark:bg-[#121215] text-zinc-700 dark:text-zinc-300 border border-transparent dark:border-white/[0.06] [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-[#18181b]",
                        FOCUS,
                      ].join(" ")}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lessons */}
            <section aria-label={t("catalog.guides", "Ghiduri")} className="mt-10 pb-24 sm:pb-32">
              {filteredLessons.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredLessons.map((lesson, index) => (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      featured={showFeatured && index === 0}
                      labels={labels}
                      basePath={basePath}
                      action={renderLessonAction?.(lesson)}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center" role="status">
                  <p className="text-[17px] font-medium text-zinc-600 dark:text-zinc-400">
                    {t("catalog.empty", "Nu am găsit niciun ghid pentru căutarea ta.")}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("all");
                      setSearchQuery("");
                    }}
                    className={`mt-4 inline-flex h-11 items-center rounded-full bg-zinc-950 dark:bg-white px-6 text-[15px] font-semibold text-white dark:text-black transition-transform duration-150 active:scale-[0.97] active:duration-75 ${FOCUS}`}
                  >
                    {t("catalog.reset", "Resetează filtrele")}
                  </button>
                </div>
              )}
            </section>

            {/* Installation rules: the one dark moment */}
            <section aria-labelledby="rules-title" className="pb-24 sm:pb-32">
              <div className="rounded-[32px] bg-zinc-950 dark:bg-[#121215] border border-zinc-800 dark:border-white/[0.08] px-7 py-12 sm:px-14 sm:py-16">
                <h2 id="rules-title" className={`${H2} max-w-[22ch] !text-white`}>
                  {rulesTitle}
                </h2>
                <p className="mt-4 max-w-xl text-[17px] font-medium leading-[1.5] text-zinc-400">
                  {rulesDescription}
                </p>

                <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
                  {rules.map((tip) => (
                    <div key={tip.title} className="border-t border-white/10 pt-6">
                      <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-white">{tip.title}</h3>
                      <p className="mt-2 text-[15px] font-medium leading-[1.55] text-zinc-400">{tip.desc}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-12 text-[15px] font-medium text-zinc-400">
                  {rulesFooter}
                </p>
              </div>
            </section>
          </div>
        </main>

        <Footer />
        <DiscordModal />
      </div>
    </MotionConfig>
  );
}
