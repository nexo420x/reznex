"use client";

import React, { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, type Variants } from "framer-motion";
import Link from "next/link";
import { Inter } from "next/font/google";
import { BookOpen, Check, ChevronRight, Copy, FolderOpen, Layers, Library } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import { HalloweenHero } from "@/components/seasonal/Halloween";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import PWAHomepageSection from "@/components/PWAHomepageSection";
import PersonalHomeDashboard from "@/components/PersonalHomeDashboard";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { useAuth } from "@/context/AuthContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

/* ─────────────────────────────────────────────────────────────────────────
   Design tokens (one place, so the page stays consistent)
   - Yellow is used for ONE thing per screen: the primary action
     (plus the solder pads in the hero trace art).
   - Surfaces: page #fbfbfd, cards #f5f5f7, one dark block (the library).
   - Type: tight tracking on big sizes, normal on body. Weights 400/500/600.
   ───────────────────────────────────────────────────────────────────────── */

const YELLOW = "#facc15";
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const PRIMARY_BTN =
  "inline-flex h-12 items-center justify-center rounded-full bg-[#facc15] px-7 text-[15px] font-medium tracking-[-0.01em] text-zinc-950 " +
  "transition-[transform,background-color] duration-200 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-[#eab308] " +
  FOCUS;

const H2 =
  "[font-size:clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-zinc-950 dark:text-white [text-wrap:balance]";

const LEDE = "text-[17px] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]";

const CONTAINER = "mx-auto w-full max-w-[1120px]";

/* ─── Icons (outline, one stroke weight) ───────────────────────────────── */

function Svg({ children, className = "h-6 w-6" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

const RadioIcon = () => (
  <Svg>
    <path d="M12 2v13" />
    <path d="M7 6l5-4 5 4" />
    <path d="M4.5 10.5a10 10 0 0 1 15 0" strokeDasharray="2 2" />
    <path d="M2 7.5a14 14 0 0 1 20 0" />
    <circle cx="12" cy="18" r="3" />
    <path d="M9 22h6" />
  </Svg>
);

const SmartHomeIcon = () => (
  <Svg>
    <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" />
    <path d="M9 21v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6" />
    <circle cx="12" cy="9" r="1.25" fill="currentColor" stroke="none" />
    <path d="M10.5 7.5a2.5 2.5 0 0 1 3 0" />
  </Svg>
);

const ShieldIcon = () => (
  <Svg>
    <path d="M12 2L4 5v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-5.45 8-12V5l-8-3z" />
    <rect x="9" y="11" width="6" height="5" rx="1" fill="currentColor" stroke="none" />
    <path d="M10 11V9a2 2 0 1 1 4 0v2" />
  </Svg>
);

const ChipIcon = () => (
  <Svg>
    <rect x="5" y="4" width="14" height="16" rx="2" />
    <rect x="9" y="8" width="6" height="6" rx="1" fill="currentColor" stroke="none" />
    <path d="M2 9h3M2 12h3M2 15h3M19 9h3M19 12h3M19 15h3" />
  </Svg>
);

const PdfIcon = () => (
  <Svg>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </Svg>
);

const AntennaIcon = () => (
  <Svg>
    <path d="M12 22V8" />
    <path d="M5 8l7-6 7 6" />
    <path d="M2 13l10-8 10 8" strokeDasharray="3 3" />
    <circle cx="12" cy="8" r="2" fill="currentColor" stroke="none" />
    <path d="M8 22h8" />
  </Svg>
);

/* ─── Hero ─────────────────────────────────────────────────────────────── */

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/* PCB traces that draw themselves once on load, then stay still.
   This is the single orchestrated moment on the page. */
const TRACES: { d: string; pad: [number, number] }[] = [
  { d: "M-40 560H150L200 510H340L400 450H520", pad: [520, 450] },
  { d: "M-40 630H230L266 594H390", pad: [390, 594] },
  { d: "M1480 510H1290L1240 460H1100L1040 400H920", pad: [920, 400] },
  { d: "M1480 590H1230L1194 554H1080", pad: [1080, 554] },
];

function HeroTraces() {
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
            <path
              d={trace.d}
              fill="none"
              stroke="currentColor"
              className="home-trace-draw text-zinc-900 dark:text-zinc-400"
              strokeOpacity={0.16}
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              style={{ animationDelay: `${delay}s` }}
            />
            <circle
              cx={trace.pad[0]}
              cy={trace.pad[1]}
              r={4}
              fill={YELLOW}
            />
          </g>
        );
      })}
    </svg>
  );
}

function Hero() {
  const t = useTranslations();
  const { user } = useAuth();

  return (
    <section className="relative isolate overflow-hidden px-5 pb-28 pt-32 text-center sm:px-8 sm:pb-40 sm:pt-44">
      <HeroTraces />
      <HalloweenHero />

      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-4xl flex-col items-center"
      >
        <motion.h1
          variants={heroItem}
          className="[font-size:clamp(2.5rem,7vw,5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-zinc-950 [text-wrap:balance] dark:text-zinc-100"
        >
          {t("home.heroTitle", "Construiește cu sens.")}
          <span className="block text-zinc-500 dark:text-zinc-400">
            {t("home.heroTitleAccent", "Împărtășește pe Reznex.")}
          </span>
        </motion.h1>

        <motion.p
          variants={heroItem}
          className="mt-6 max-w-[34rem] [font-size:clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 [text-wrap:pretty] dark:text-zinc-400"
        >
          {t(
            "home.heroDescriptionNew",
            "Învață practic, construiește proiecte și împărtășește ce ai făcut într-o comunitate pentru oameni pasionați de tehnologie."
          )}
        </motion.p>

        <motion.div variants={heroItem} className="mt-10 flex flex-col items-center gap-x-8 gap-y-4 sm:flex-row">
          <Link href={user ? "/projects" : "/register?next=%2Fprojects"} className={PRIMARY_BTN}>
            {user ? t("home.publishProject", "Intră în proiecte") : t("home.createAccount", "Creează-ți contul gratuit")}
          </Link>
          <Link
            href={user ? "/biblioteca" : "/projects"}
            className={`group inline-flex items-center text-[15px] font-medium text-zinc-950 dark:text-zinc-100 ${FOCUS} rounded-md`}
          >
            {user ? t("home.openLibrary", "Deschide Biblioteca") : t("home.projects", "Explorează proiectele")}
            <ChevronRight
              size={18}
              strokeWidth={2}
              className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        {!user && (
          <motion.p variants={heroItem} className="mt-8 text-sm text-zinc-500 dark:text-zinc-400">
            {t("home.alreadyMember", "Ai deja un cont?")}{" "}
            <Link
              href="/login"
              className={`font-medium text-zinc-950 dark:text-zinc-100 underline decoration-zinc-300 dark:decoration-zinc-600 underline-offset-4 transition-colors hover:decoration-zinc-950 dark:hover:decoration-zinc-100 ${FOCUS} rounded-sm`}
            >
              {t("home.signIn", "Intră în cont")}
            </Link>
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}

/* ─── Start: three ways in (asymmetric, not three identical cards) ─────── */

const START_CARDS = [
  {
    Icon: FolderOpen,
    key: "publish",
    href: "/register?next=%2Fprojects",
    title: "home.start.publish.title",
    titleFallback: "Publică primul tău proiect",
    desc: "home.start.publish.desc",
    descFallback: "Pune codul, schema și pașii de lucru într-un proiect pe care îl poate folosi toată comunitatea.",
    action: "home.start.publish.action",
    actionFallback: "Începe să publici",
  },
  {
    Icon: Layers,
    key: "discover",
    href: "/projects",
    title: "home.start.discover.title",
    titleFallback: "Descoperă ce construiesc alții",
    desc: "home.start.discover.desc",
    descFallback: "Explorează proiecte reale, idei noi și soluții testate de makerii Reznex.",
    action: "home.start.discover.action",
    actionFallback: "Vezi proiectele",
  },
  {
    Icon: BookOpen,
    key: "learn",
    href: "/learn",
    title: "home.start.learn.title",
    titleFallback: "Învață construind",
    desc: "home.start.learn.desc",
    descFallback: "Pornește de la concepte clare și aplică ce înveți în propriile proiecte.",
    action: "home.start.learn.action",
    actionFallback: "Explorează lecțiile",
  },
];

function CardTraces() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 240"
      className="pointer-events-none absolute right-0 top-0 hidden w-[64%] text-zinc-900/20 lg:block dark:text-zinc-100/20"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
        <path d="M400 210H250L210 170H110" />
        <path d="M400 140H310L280 110H200" />
        <path d="M400 70H350L330 50H290" />
      </g>
      <g fill={YELLOW}>
        <circle cx="110" cy="170" r="4" />
        <circle cx="200" cy="110" r="4" />
        <circle cx="290" cy="50" r="4" />
      </g>
    </svg>
  );
}

function StartSection() {
  const t = useTranslations();
  const { user } = useAuth();

  return (
    <section aria-labelledby="start-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="start-title" className={H2}>
            {t("home.start.title", "De la prima idee la proiectul tău.")}
          </h2>
          <p className={`${LEDE} mt-4`}>
            {t("home.start.description", "Alege un punct de pornire. Restul resurselor Reznex sunt la un pas distanță.")}
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-5">
          {START_CARDS.map(({ Icon, key, href, title, titleFallback, desc, descFallback, action, actionFallback }) => {
            const big = key === "publish";
            return (
              <Link
                key={key}
                href={big && user ? "/projects" : href}
                className={[
                  "group relative flex flex-col justify-between overflow-hidden bg-[#f5f5f7] dark:bg-[#161619] dark:ring-1 dark:ring-inset dark:ring-white/[0.08] p-7 sm:p-9",
                  "transition-[transform,background-color] duration-200 ease-out active:scale-[0.985] active:duration-75",
                  "[@media(hover:hover)]:hover:bg-[#efeff2] dark:[@media(hover:hover)]:hover:bg-[#1c1c20]",
                  big
                    ? "min-h-[20rem] rounded-[32px] lg:col-span-3 lg:row-span-2 lg:min-h-[32rem]"
                    : "min-h-[15rem] rounded-[28px] lg:col-span-2",
                  FOCUS,
                ].join(" ")}
              >
                {big && <CardTraces />}
                <Icon size={26} strokeWidth={1.75} className="relative text-zinc-900 dark:text-zinc-100" aria-hidden="true" />

                <div className="relative mt-12">
                  <h3
                    className={`font-semibold text-zinc-950 dark:text-zinc-100 [text-wrap:balance] ${
                      big
                        ? "[font-size:clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.03em]"
                        : "text-[1.5rem] leading-[1.15] tracking-[-0.025em]"
                    }`}
                  >
                    {t(title, titleFallback)}
                  </h3>
                  <p className={`${LEDE} mt-3 ${big ? "max-w-md" : "max-w-sm"}`}>{t(desc, descFallback)}</p>
                  <span className="mt-5 inline-flex items-center text-[15px] font-medium text-zinc-950 dark:text-zinc-100">
                    {t(action, actionFallback)}
                    <ChevronRight
                      size={18}
                      strokeWidth={2}
                      className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Domains: a calm list, not another grid of cards ──────────────────── */

const HUB_ITEMS = [
  { key: "radio", href: "/radio", Icon: RadioIcon, title: "Radioamatori & ANCOM", desc: "Grile examen ANCOM 2026, calculatoare propagare și ghiduri unde scurte." },
  { key: "smart", href: "/smarthome", Icon: SmartHomeIcon, title: "Smart Home & Automatizări", desc: "Protocoale Zigbee/MQTT, senzori, relee în doze și rutine Home Assistant." },
  { key: "cyber", href: "/cybersecurity", Icon: ShieldIcon, title: "Securitate Cibernetică", desc: "ESP32 deauth, atacuri MITM, vulnerabilități Wi-Fi și fortificarea rețelelor." },
  { key: "rfid", href: "/rfid", Icon: ChipIcon, title: "Curs RFID & NFC", desc: "Cartele 125kHz vs 13.56MHz, Mifare, emulare Flipper Zero și diplome." },
  { key: "portfolio", href: "/portofoliu", Icon: PdfIcon, title: "Portofoliu Tehnic PDF", desc: "Transformă automat proiectele și realizările tale într-un PDF profesional." },
  { key: "antennas", href: "/antene", Icon: AntennaIcon, title: "Antene & Calculatoare RF", desc: "Calculatoare câștig antene, frecvențe, pinout-uri și postare de sisteme RF." },
];

function DomainsSection() {
  const t = useTranslations();

  return (
    <section aria-labelledby="domains-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="domains-title" className={H2}>
            {t("home.libraryTitle", "Alege de unde vrei să începi")}
          </h2>
          <p className={`${LEDE} mt-4 max-w-md`}>
            {t("home.libraryDescription", "Învață, construiește și găsește resursele potrivite pentru următorul tău proiect.")}
          </p>
        </div>

        <ul className="divide-y divide-zinc-200 dark:divide-white/[0.08] border-y border-zinc-200 dark:border-white/[0.08]">
          {HUB_ITEMS.map(({ key, href, Icon, title, desc }) => (
            <li key={key}>
              <Link
                href={href}
                className={`group -mx-4 flex items-start gap-4 rounded-2xl px-4 py-5 transition-colors duration-150 active:bg-zinc-200/70 dark:active:bg-white/[0.08] [@media(hover:hover)]:hover:bg-zinc-100 dark:[@media(hover:hover)]:hover:bg-white/[0.05] ${FOCUS}`}
              >
                <span className="mt-0.5 text-zinc-900 dark:text-zinc-100">
                  <Icon />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-medium leading-snug tracking-[-0.01em] text-zinc-950 dark:text-white">
                    {t(`home.hub.${key}.title`, title)}
                  </span>
                  <span className="mt-1 block text-[15px] leading-[1.45] text-zinc-500 dark:text-zinc-400">
                    {t(`home.hub.${key}.desc`, desc)}
                  </span>
                </span>
                <ChevronRight
                  size={20}
                  strokeWidth={2}
                  className="mt-1 shrink-0 text-zinc-300 dark:text-zinc-600 transition-[transform,color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-zinc-500 dark:group-hover:text-zinc-300"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── Library: the one dark moment ─────────────────────────────────────── */

function LibraryBanner() {
  const t = useTranslations();

  return (
    <section aria-labelledby="library-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className={CONTAINER}>
        <div className="flex flex-col items-start justify-between gap-10 rounded-[32px] bg-zinc-950 dark:border dark:border-white/[0.08] px-7 py-12 sm:px-14 sm:py-16 md:flex-row md:items-end">
          <div>
            <h2
              id="library-title"
              className="max-w-[22ch] [font-size:clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white [text-wrap:balance]"
            >
              {t("home.allResources", "Vezi toate resursele în Biblioteca Reznex")}
            </h2>
            <p className="mt-4 max-w-md text-[17px] leading-[1.5] text-zinc-400">
              {t(
                "home.allResourcesDescription",
                "Descoperă toate tutorialele, fișierele de configurare, grilele și articolele noi publicate constant."
              )}
            </p>
          </div>

          <Link href="/biblioteca" className={`${PRIMARY_BTN} shrink-0 gap-2 focus-visible:outline-white`}>
            <Library size={18} strokeWidth={2} aria-hidden="true" />
            {t("home.openLibrary", "Deschide Biblioteca")}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Developer tools: one quiet panel, two columns ────────────────────── */

function CopyChip({
  prefix,
  text,
  value,
  copyLabel,
  copiedLabel,
}: {
  prefix: string;
  text: string;
  value: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: fail silently, the text is still selectable */
    }
  };

  return (
    <div className="flex items-center justify-between gap-2 rounded-2xl bg-zinc-950 py-1.5 pl-5 pr-1.5 font-mono text-[13px] text-zinc-100 dark:border dark:border-white/10">
      <code className="min-w-0 select-all overflow-x-auto whitespace-nowrap py-2">
        <span className="mr-2 select-none text-[#facc15]">{prefix}</span>
        {text}
      </code>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? copiedLabel : copyLabel}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-zinc-300 transition-[transform,background-color] duration-150 ease-out active:scale-[0.92] active:duration-75 [@media(hover:hover)]:hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {copied ? <Check size={16} className="text-emerald-400" aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      </button>
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </div>
  );
}

function DeveloperSection() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const copyLabel = tr("Copiază", "Copy");
  const copiedLabel = tr("Copiat", "Copied");

  const linkClass = `group mt-6 inline-flex items-center rounded-md text-[15px] font-medium text-zinc-950 dark:text-zinc-100 ${FOCUS}`;
  const chevron = (
    <ChevronRight
      size={18}
      strokeWidth={2}
      className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
      aria-hidden="true"
    />
  );

  return (
    <section aria-labelledby="dev-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className={CONTAINER}>
        <div className="max-w-xl">
          <h2
            id="dev-title"
            className="[font-size:clamp(1.75rem,3.4vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-zinc-950 dark:text-white [text-wrap:balance]"
          >
            {tr("Când vrei să mergi mai departe", "When you're ready to go further")}
          </h2>
          <p className={`${LEDE} mt-3`}>
            {tr(
              "Terminalul și API-ul sunt acolo când proiectele tale au nevoie de ele.",
              "The terminal and the API are there when your projects need them."
            )}
          </p>
        </div>

        <div className="mt-10 grid border-t border-zinc-200 dark:border-white/[0.08] pt-10 md:grid-cols-2">
          <div className="pb-10 md:border-r md:border-zinc-200 dark:md:border-white/[0.08] md:pb-0 md:pr-12">
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
              {tr("Reznex în terminal", "Reznex in your terminal")}
            </h3>
            <p className="mb-6 mt-2 text-[15px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
              {tr(
                "Pinout-uri pentru ESP32, STM32, Arduino și Pi Pico, plus calculatoare de antene, direct din linia de comandă.",
                "Pinouts for ESP32, STM32, Arduino and Pi Pico, plus antenna calculators, right from the command line."
              )}
            </p>
            <CopyChip prefix="$" text="npx reznex" value="npx reznex" copyLabel={copyLabel} copiedLabel={copiedLabel} />
            <Link href="/terminal" className={linkClass}>
              {tr("Ghid și toate comenzile", "Guide and all commands")}
              {chevron}
            </Link>
          </div>

          <div className="border-t border-zinc-200 dark:border-white/[0.08] pt-10 md:border-t-0 md:pl-12 md:pt-0">
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
              {tr("API personal", "Personal API")}
            </h3>
            <p className="mb-6 mt-2 text-[15px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
              {tr(
                "Preia proiectele publicate, antenele salvate și statisticile contului în propriul tău portofoliu, cu o cheie cu permisiuni limitate.",
                "Pull your published projects, saved antennas and account stats into your own portfolio with a key that has limited scopes."
              )}
            </p>
            <CopyChip
              prefix="GET"
              text="/api/v1/activity"
              value="https://reznex.ro/api/v1/activity"
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
            />
            <Link href="/api-key" className={linkClass}>
              {tr("Generează o cheie API", "Generate an API key")}
              {chevron}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Page ─────────────────────────────────────────────────────────────── */

export default function HomePage() {
  const { user } = useAuth();

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} min-h-screen overflow-x-clip bg-[#fbfbfd] text-zinc-950 antialiased selection:bg-[#facc15] selection:text-black dark:bg-[#09090b] dark:text-zinc-100`}
        style={{
          fontFamily:
            "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        }}
      >
        <Navbar />
        <main>
          {user ? (
            <PersonalHomeDashboard />
          ) : (
            <>
              <Hero />
              <StartSection />
              <DomainsSection />
              <LibraryBanner />
              <DeveloperSection />
              <PWAHomepageSection />
            </>
          )}
        </main>
        <Footer />
        <DiscordModal />
      </div>
    </MotionConfig>
  );
}
