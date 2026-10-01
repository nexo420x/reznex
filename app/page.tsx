"use client";

import React, { useEffect } from "react";
import { motion, Variants } from "framer-motion";
import Lenis from "lenis";
import Image from "next/image";
import {
  ArrowRight,
  FolderOpen,
  BookOpen,
  Layers,
  Wrench,
  Users,
  CircuitBoard,
  Sparkles,
  Library,
  ChevronRight,
  Terminal,
  Key,
  Check,
  Copy,
} from "lucide-react";
import Link from "next/link";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import PWAHomepageSection from "@/components/PWAHomepageSection";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { useAuth } from "@/context/AuthContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── ICONIȚE SVG CUSTOM PREMIUM CREATE DEDICAT PENTRU REZNEX ──────────────────

function RadioAncomSvgIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2v13" />
      <path d="M7 6l5-4 5 4" />
      <path d="M4.5 10.5a10 10 0 0 1 15 0" strokeDasharray="2 2" />
      <path d="M2 7.5a14 14 0 0 1 20 0" />
      <circle cx="12" cy="18" r="3" fill="currentColor" fillOpacity="0.25" />
      <path d="M9 22h6" />
    </svg>
  );
}

function SmartHomeSvgIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" />
      <path d="M9 21v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6" fill="currentColor" fillOpacity="0.15" />
      <circle cx="12" cy="9" r="1.5" fill="currentColor" />
      <path d="M10.5 7.5a2.5 2.5 0 0 1 3 0" />
    </svg>
  );
}

function CybersecuritySvgIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2L4 5v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-5.45 8-12V5l-8-3z" fill="currentColor" fillOpacity="0.15" />
      <rect x="9" y="11" width="6" height="5" rx="1" fill="currentColor" />
      <path d="M10 11V9a2 2 0 1 1 4 0v2" />
    </svg>
  );
}

function RfidChipSvgIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="5" y="4" width="14" height="16" rx="2" fill="currentColor" fillOpacity="0.12" />
      <rect x="9" y="8" width="6" height="6" rx="1" fill="currentColor" />
      <path d="M2 9h3" />
      <path d="M2 12h3" />
      <path d="M2 15h3" />
      <path d="M19 9h3" />
      <path d="M19 12h3" />
      <path d="M19 15h3" />
    </svg>
  );
}

function PortfolioPdfSvgIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="currentColor" fillOpacity="0.1" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <line x1="10" y1="9" x2="8" y2="9" />
    </svg>
  );
}

function AntennaRfSvgIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22V8" />
      <path d="M5 8l7-6 7 6" />
      <path d="M2 13l10-8 10 8" strokeDasharray="3 3" />
      <circle cx="12" cy="8" r="2" fill="currentColor" />
      <path d="M8 22h8" />
    </svg>
  );
}

// ─── 1. Background static curat (Fără rotații infinite obositoare) ──────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      <div
        className="absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage: `radial-gradient(#18181b 0.8px, transparent 0.8px)`,
          backgroundSize: "36px 36px",
        }}
      />
    </div>
  );
}

// ─── 2. Varianta de Animație Calmată (Performantă & Rapidă) ─────────────────

const fadeUpContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─── 3. Hero Section Impozant ────────────────────────────────────────────────

function Hero() {
  const t = useTranslations();
  const { user } = useAuth();
  return (
    <section className="home-hero relative isolate flex flex-col items-center overflow-hidden px-4 pb-16 pt-28 text-center sm:px-6 sm:pb-20 sm:pt-36 lg:pt-40">
      <div aria-hidden="true" className="home-hero-art">
        <div className="home-hero-halo" />
        <div className="home-hero-orbit home-hero-orbit-one" />
        <div className="home-hero-orbit home-hero-orbit-two" />
        <svg className="home-hero-traces" viewBox="0 0 1440 680" preserveAspectRatio="none">
          <path d="M-80 510h210l54-54h154l72-72h145"/><path d="M1520 425h-185l-66-66h-120l-58-58H980"/>
          <path d="M-40 566h245l38-38h126"/><path d="M1480 500h-228l-48-48h-150"/>
          <circle cx="555" cy="384" r="4"/><circle cx="980" cy="301" r="4"/><circle cx="331" cy="528" r="3"/><circle cx="1204" cy="452" r="3"/>
        </svg>
        <Image src="/logo-circle.png" alt="" width={720} height={732} priority className="home-hero-logo" />
      </div>
      <motion.div variants={fadeUpContainer} initial="hidden" animate="visible" className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center">
        <motion.div variants={fadeUpItem} className="home-hero-eyebrow">
          <span className="home-hero-live-dot" />
          <span>{t("home.tagline", "Comunitatea makerilor Români")}</span>
        </motion.div>
        <motion.h1 variants={fadeUpItem} className="home-hero-title">
          <span>{t("home.heroTitle", "Construiește cu sens.")}</span>
          <span className="home-hero-title-accent">{t("home.heroTitleAccent", "Împărtășește pe Reznex.")}</span>
        </motion.h1>
        <motion.p variants={fadeUpItem} className="home-hero-description">
          {t("home.heroDescriptionNew", "Învață practic, construiește proiecte și împărtășește ce ai făcut într-o comunitate pentru oameni pasionați de tehnologie.")}
        </motion.p>
        <motion.div variants={fadeUpItem} className="home-hero-actions">
          <Link href={user ? "/projects" : "/register?next=%2Fprojects"} className="home-hero-primary">
            {user ? <FolderOpen size={18} /> : <Users size={18} />}<span>{user ? t("home.publishProject", "Intră în proiecte") : t("home.createAccount", "Creează-ți contul gratuit")}</span><ArrowRight size={17} />
          </Link>
          <Link href={user ? "/biblioteca" : "/projects"} className="home-hero-secondary">
            {user ? <Library size={17} /> : <FolderOpen size={17} />}
            <span>{user ? t("home.openLibrary", "Deschide Biblioteca") : t("home.projects", "Explorează proiectele")}</span>
          </Link>
        </motion.div>
        <motion.div variants={fadeUpItem} className="home-hero-login">
          {!user && <><span>{t("home.alreadyMember", "Ai deja un cont?")}</span><Link href="/login">{t("home.signIn", "Intră în cont")}</Link></>}
        </motion.div>
        <motion.div variants={fadeUpItem} className="home-hero-points">
          {[
            ["home.point.projects", "Proiecte din comunitate"],
            ["home.point.guides", "Ghiduri practice"],
            ["home.point.tools", "Unelte tehnice"],
          ].map(([key, fallback]) => <span key={key}><Check size={14} />{t(key, fallback)}</span>)}
        </motion.div>
      </motion.div>
    </section>
  );
}

const START_CARDS = [
  { Icon: FolderOpen, number: "01", key: "publish", label: "PUBLICĂ", href: "/register?next=%2Fprojects", title: "home.start.publish.title", titleFallback: "Publică primul tău proiect", desc: "home.start.publish.desc", descFallback: "Pune codul, schema și pașii de lucru într-un proiect pe care îl poate folosi toată comunitatea.", action: "home.start.publish.action", actionFallback: "Începe să publici" },
  { Icon: Layers, number: "02", key: "discover", label: "DESCOPERĂ", href: "/projects", title: "home.start.discover.title", titleFallback: "Descoperă ce construiesc alții", desc: "home.start.discover.desc", descFallback: "Explorează proiecte reale, idei noi și soluții testate de makerii Reznex.", action: "home.start.discover.action", actionFallback: "Vezi proiectele" },
  { Icon: BookOpen, number: "03", key: "learn", label: "ÎNVAȚĂ", href: "/learn", title: "home.start.learn.title", titleFallback: "Învață construind", desc: "home.start.learn.desc", descFallback: "Pornește de la concepte clare și aplică ce înveți în propriile proiecte.", action: "home.start.learn.action", actionFallback: "Explorează lecțiile" },
];

function HomeStartSection() {
  const t = useTranslations();
  const { user } = useAuth();
  return <section className="home-start-section relative z-10 px-4 pb-12 sm:px-6 sm:pb-16">
    <div className="mx-auto max-w-6xl">
      <motion.div variants={fadeUpContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="home-start-heading">
        <motion.span variants={fadeUpItem} className="home-section-kicker">{t("home.start.eyebrow", "INTRĂ ÎN ECOSISTEM")}</motion.span>
        <motion.h2 variants={fadeUpItem}>{t("home.start.title", "De la prima idee la proiectul tău.")}</motion.h2>
        <motion.p variants={fadeUpItem}>{t("home.start.description", "Alege un punct de pornire. Restul resurselor Reznex sunt la un pas distanță.")}</motion.p>
      </motion.div>
      <div className="home-start-grid">
        {START_CARDS.map(({ Icon, number, key, label, href, title, titleFallback, desc, descFallback, action, actionFallback }) => <motion.div key={key} variants={fadeUpItem} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <Link href={key === "publish" && user ? "/projects" : href} className="home-start-card">
            <span className="home-start-card-index">{number}<i />{t("home.start." + key + ".label", label)}</span>
            <span className="home-start-card-icon"><Icon size={22} /></span>
            <h3>{t(title, titleFallback)}</h3>
            <p>{t(desc, descFallback)}</p>
            <span className="home-start-card-action">{t(action, actionFallback)}<ArrowRight size={16} /></span>
            <svg aria-hidden="true" className="home-start-beam" viewBox="0 0 100 100" preserveAspectRatio="none"><rect x=".6" y=".6" width="98.8" height="98.8" rx="6" pathLength="100" /></svg>
          </Link>
        </motion.div>)}
      </div>
    </div>
  </section>;
}

const HUB_ITEMS = [
  {
    title: "Radioamatori & ANCOM",
    badge: "EXAMEN & RF",
    desc: "Grile examen ANCOM 2026, calculatoare propagare și ghiduri unde scurte.",
    href: "/radio",
    icon: RadioAncomSvgIcon,
    color: "bg-white text-zinc-950 border-zinc-200 hover:border-[#e4b400]",
    badgeBg: "bg-zinc-100 text-zinc-600",
    iconColor: "text-[#c49300]",
  },
  {
    title: "Smart Home & Automatizări",
    badge: "ZIGBEE & HA",
    desc: "Protocoale Zigbee/MQTT, senzori, relee în doze și rutine Home Assistant.",
    href: "/smarthome",
    icon: SmartHomeSvgIcon,
    color: "bg-white text-zinc-950 border-zinc-200 hover:border-[#e4b400]",
    badgeBg: "bg-zinc-100 text-zinc-600",
    iconColor: "text-[#c49300]",
  },
  {
    title: "Securitate Cibernetică",
    badge: "HARDWARE & NETWORKS",
    desc: "ESP32 deauth, atacuri MITM, vulnerabilități Wi-Fi și fortificarea rețelelor.",
    href: "/cybersecurity",
    icon: CybersecuritySvgIcon,
    color: "bg-white text-zinc-950 border-zinc-200 hover:border-[#e4b400]",
    badgeBg: "bg-zinc-100 text-zinc-600",
    iconColor: "text-[#c49300]",
  },
  {
    title: "Curs RFID & NFC",
    badge: "HARDWARE SECURITY",
    desc: "Cartele 125kHz vs 13.56MHz, Mifare, emulare Flipper Zero și diplome.",
    href: "/rfid",
    icon: RfidChipSvgIcon,
    color: "bg-white text-zinc-950 border-zinc-200 hover:border-[#e4b400]",
    badgeBg: "bg-zinc-100 text-zinc-600",
    iconColor: "text-[#c49300]",
  },
  {
    title: "Portofoliu Tehnic PDF",
    badge: "EXPORT RAPID",
    desc: "Transformă automat proiectele și realizările tale într-un PDF profesional.",
    href: "/portofoliu",
    icon: PortfolioPdfSvgIcon,
    color: "bg-white text-zinc-950 border-zinc-200 hover:border-[#e4b400]",
    badgeBg: "bg-zinc-100 text-zinc-600",
    iconColor: "text-[#c49300]",
  },
  {
    title: "Antene & Calculatoare RF",
    badge: "UNELTE & SCHEMATICE",
    desc: "Calculatoare câștig antene, frecvențe, pinout-uri și postare de sisteme RF.",
    href: "/antene",
    icon: AntennaRfSvgIcon,
    color: "bg-white text-zinc-950 border-zinc-200 hover:border-[#e4b400]",
    badgeBg: "bg-[#facc15] text-black",
    iconColor: "text-[#c49300]",
  },
];

function BibliotecaHubSection() {
  const { locale } = useLocale();
  const t = useTranslations();
  const href = (path: string) => path;

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          variants={fadeUpContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="text-center mb-8"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mb-3 inline-block">
            {t("home.libraryCore", "Explorează platforma")}
          </span>
          <motion.h2 variants={fadeUpItem} className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-[-0.05em] mb-3">
            {t("home.libraryTitle", "Alege de unde vrei să începi")}
          </motion.h2>
          <motion.p variants={fadeUpItem} className="text-zinc-500 text-sm font-medium max-w-lg mx-auto leading-relaxed">
            {t("home.libraryDescription", "Învață, construiește și găsește resursele potrivite pentru următorul tău proiect.")}
          </motion.p>
        </motion.div>

        {/* 6-Card Compact Grid cu Iconițe Custom SVG */}
        <motion.div
          variants={fadeUpContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="home-domain-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          {HUB_ITEMS.map((item, index) => {
            const localized = [
              ["home.hub.radio.title", "Radioamatori & ANCOM"], ["home.hub.radio.badge", "EXAMEN & RF"], ["home.hub.radio.desc", "Grile examen ANCOM 2026, calculatoare propagare și ghiduri unde scurte."],
              ["home.hub.smart.title", "Smart Home & Automatizări"], ["home.hub.smart.badge", "ZIGBEE & HA"], ["home.hub.smart.desc", "Protocoale Zigbee/MQTT, senzori, relee în doze și rutine Home Assistant."],
              ["home.hub.cyber.title", "Securitate Cibernetică"], ["home.hub.cyber.badge", "HARDWARE & NETWORKS"], ["home.hub.cyber.desc", "ESP32 deauth, atacuri MITM, vulnerabilități Wi-Fi și fortificarea rețelelor."],
              ["home.hub.rfid.title", "Curs RFID & NFC"], ["home.hub.rfid.badge", "HARDWARE SECURITY"], ["home.hub.rfid.desc", "Cartele 125kHz vs 13.56MHz, Mifare, emulare Flipper Zero și diplome."],
              ["home.hub.portfolio.title", "Portofoliu Tehnic PDF"], ["home.hub.portfolio.badge", "EXPORT RAPID"], ["home.hub.portfolio.desc", "Transformă automat proiectele și realizările tale într-un PDF profesional."],
              ["home.hub.antennas.title", "Antene & Calculatoare RF"], ["home.hub.antennas.badge", "UNELTE & SCHEMATICE"], ["home.hub.antennas.desc", "Calculatoare câștig antene, frecvențe, pinout-uri și postare de sisteme RF."],
            ];
            const offset = index * 3;
            return (
            <motion.div key={item.title} variants={fadeUpItem}>
              <Link
                href={item.href}
                className={`group block p-5 rounded-2xl border transition-all duration-200 shadow-[0_5px_20px_rgba(24,24,27,0.035)] hover:shadow-[0_12px_30px_rgba(24,24,27,0.08)] relative h-full flex flex-col justify-between ${item.color}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-[#fff8d9] border border-[#f5df78]">
                      <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                    </div>
                    <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full tracking-[0.08em] ${item.badgeBg}`}>
                      {t(localized[offset + 1][0], localized[offset + 1][1])}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-zinc-950 mb-1 tracking-tight group-hover:text-black">
                    {t(localized[offset + 0][0], localized[offset + 0][1])}
                  </h3>

                  <p className="text-xs text-zinc-500 font-normal leading-relaxed mb-4">
                    {t(localized[offset + 2][0], localized[offset + 2][1])}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 group-hover:text-zinc-950 transition-colors">
                  <span>{t("home.access", "Accesează")}</span>
                  <ChevronRight size={14} className="stroke-[3]" />
                </div>
              </Link>
            </motion.div>
            );
          })}
        </motion.div>

        {/* Main Banner leading directly to /biblioteca */}
        <motion.div
          variants={fadeUpItem}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="p-6 sm:p-8 rounded-3xl bg-zinc-950 text-white border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl"
        >
          <div className="text-center sm:text-left">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#facc15] bg-amber-950/90 border border-amber-800 px-3 py-1 rounded-full mb-2.5 inline-block">
              {t("home.centralHub", "HUB CENTRALIZAT")}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-1">
              {t("home.allResources", "Vezi toate resursele în Biblioteca Reznex")}
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm font-semibold max-w-xl">
              {t("home.allResourcesDescription", "Descoperă toate tutorialele, fișierele de configurare, grilele și articolele noi publicate constant.")}
            </p>
          </div>

          <Link
            href={href("/biblioteca")}
            className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-200 shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <Library size={18} />
            <span>{t("home.openLibrary", "Deschide Biblioteca")}</span>
            <ArrowRight size={16} className="stroke-[3]" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ─── 4.5. Developer Ecosystem & Terminal CLI Section ──────────────────────────

function DeveloperEcosystemSection() {
  const { locale } = useLocale();
  const t = useTranslations();
  const tr = (romanian: string, english: string) => locale === "en" ? english : romanian;
  const [copiedCli, setCopiedCli] = React.useState(false);
  const [copiedApi, setCopiedApi] = React.useState(false);

  const handleCopyCli = () => {
    navigator.clipboard.writeText("npx reznex");
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  const handleCopyApi = () => {
    navigator.clipboard.writeText("https://reznex.ro/api/v1/activity");
    setCopiedApi(true);
    setTimeout(() => setCopiedApi(false), 2000);
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mb-3 inline-block">
            {tr("Unelte pentru proiectele tale", "Tools for your projects")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-[-0.05em] mb-3">
            {tr("Când vrei să mergi mai departe", "When you're ready to take things further")}
          </h2>
          <p className="text-zinc-500 text-sm font-normal max-w-xl mx-auto leading-relaxed">
            {tr("Terminalul, API-ul și exporturile sunt acolo când proiectele tale au nevoie de ele.", "The terminal, API, and exports are ready when your projects need them.")}
          </p>
        </div>

        {/* 2-Card Showcase Grid */}
        <motion.div
          variants={fadeUpContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Card 1: Reznex CLI în Terminal */}
          <motion.div
            variants={fadeUpItem}
            className="rounded-3xl bg-zinc-950 text-white p-6 sm:p-8 border border-zinc-800 shadow-2xl flex flex-col justify-between relative overflow-hidden group hover:border-zinc-700 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#facc15]/5 rounded-full blur-3xl pointer-events-none" />

            <div>
              {/* Terminal Window Header Bar */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs font-mono text-zinc-500 ml-2">bash ~ reznex-cli</span>
                </div>
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#facc15]/10 text-[#facc15] border border-[#facc15]/30">
                  npm: reznex
                </span>
              </div>

              {/* Title & Description */}
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-[#facc15] text-black shadow-md">
                  <Terminal size={22} className="stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
                    {tr("Reznex CLI în Terminal", "Reznex CLI in your browser")}
                  </h3>
                  <p className="text-xs text-zinc-400 font-medium">
                    {tr("Fără instalare locală necesară", "No local installation needed")}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 font-medium leading-relaxed mb-6">
                {tr("Rulează comenzi instantanee în PowerShell sau Bash pentru pinout-uri ESP32, STM32, Arduino, calculatoare de antene și proiecte maker direct din linia de comandă.", "Run quick commands in PowerShell or Bash to look up ESP32, STM32, and Arduino pinouts, use antenna calculators, and explore maker projects—all from the command line.")}
              </p>

              {/* Interactive Codebox */}
              <div className="bg-black/90 border border-zinc-800 rounded-2xl p-3 sm:p-4 font-mono text-xs sm:text-sm text-zinc-200 mb-6 flex items-center justify-between gap-3 shadow-inner">
                <div className="flex items-center gap-2 overflow-x-auto select-all">
                  <span className="text-[#facc15] font-bold select-none">$</span>
                  <span>npx reznex</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCli}
                  className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-200 font-bold transition-colors"
                >
                  {copiedCli ? (
                    <>
                      <Check size={13} className="text-green-400" />
                      <span className="text-green-400">{tr("Copiat!", "Copied!")}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Checklist */}
              <ul className="space-y-2 mb-8 text-xs font-semibold text-zinc-400">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#facc15]" />
                  <span>{tr("Pinout-uri microcontrolere: ESP32, STM32, Arduino Nano, Pi Pico", "Microcontroller pinouts: ESP32, STM32, Arduino Nano, Pi Pico")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#facc15]" />
                  <span>{tr("Calculatoare RF: Antenă Dipol, Yagi-Uda, Helical, Bobine", "RF calculators: dipole, Yagi-Uda, helical antennas, and coils")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#facc15]" />
                  <span>{tr("Meniu interactiv complet cu navigare vizuală prin taste", "A fully interactive menu with keyboard navigation")}</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <Link
              href="/terminal"
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              <Terminal size={17} />
              <span>{tr("Ghid & Toate Comenzile Terminal", "Guide & All Terminal Commands")}</span>
              <ArrowRight size={16} className="stroke-[3]" />
            </Link>
          </motion.div>

          {/* Card 2: API Key & Sincronizare Portofoliu */}
          <motion.div
            variants={fadeUpItem}
            className="rounded-3xl bg-white text-zinc-950 p-6 sm:p-8 border border-zinc-200 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-zinc-300 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

            <div>
              {/* API Header Bar */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-100">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-mono text-zinc-600 font-bold">REST API v1 • CORS Ready</span>
                </div>
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 border border-zinc-200">
                  Public Sync
                </span>
              </div>

              {/* Title & Description */}
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-black text-[#facc15] shadow-md">
                  <Key size={22} className="stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-zinc-950 tracking-tight">
                    {t("home.apiTitle", "API Key & Sincronizare")}
                  </h3>
                  <p className="text-xs text-zinc-500 font-medium">
                    {t("home.apiSubtitle", "Integrează activitatea pe site-ul tău")}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-600 font-medium leading-relaxed mb-6">
                {t("home.apiDescription", "Generează o cheie API personală securizată pentru a prelua automat proiectele publicate, antenele salvate și statisticile contului tău în propriul tău portofoliu.")}
              </p>

              {/* Interactive Codebox */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-3 sm:p-4 font-mono text-xs sm:text-sm text-zinc-200 mb-6 flex items-center justify-between gap-3 shadow-inner">
                <div className="flex items-center gap-2 overflow-x-auto select-all">
                  <span className="text-emerald-400 font-bold select-none">GET</span>
                  <span className="text-zinc-300">/api/v1/activity</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyApi}
                  className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-200 font-bold transition-colors"
                >
                  {copiedApi ? (
                    <>
                      <Check size={13} className="text-green-400" />
                      <span className="text-green-400">{t("home.copied", "Copiat!")}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Checklist */}
              <ul className="space-y-2 mb-8 text-xs font-semibold text-zinc-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                  <span>{tr("Chei criptate SHA-256 cu permisiuni custom (Scopes)", "SHA-256 encrypted keys with custom scopes")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                  <span>{tr("Cross-Origin Resource Sharing (CORS) activat nativ", "Built-in Cross-Origin Resource Sharing (CORS)")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                  <span>{tr("Snippets gata scrise pentru Next.js, React, HTML & cURL", "Ready-to-use snippets for Next.js, React, HTML, and cURL")}</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <Link
              href="/api-key"
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-black hover:bg-zinc-800 text-white font-black text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              <Key size={17} className="text-[#facc15]" />
              <span>{t("home.apiGenerate", "Generează API Key Personal")}</span>
              <ArrowRight size={16} className="stroke-[3]" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── 5. Features Summary ──────────────────────────────────────────────────────

const FEATURES = [
  { Icon: FolderOpen, title: "Proiecte reale", desc: "Publicate de makeri din România, cu cod sursă și scheme." },
  { Icon: Wrench, title: "Publici simplu", desc: "Încarcă proiectul tău în câteva minute. Fără procese greoaie." },
  { Icon: BookOpen, title: "Tutoriale pas cu pas", desc: "Ghiduri tehnice scrise pentru a învăța inginerie practică." },
  { Icon: Layers, title: "Categorii curate", desc: "ESP32, Arduino, STM32, PCB Design, Senzori și Robotică." },
  { Icon: CircuitBoard, title: "Resurse Hardware", desc: "Pinout-uri, biblioteci testate și recomandări componente." },
  { Icon: Users, title: "Comunitate Directă", desc: "Schimb de experiență și suport tehnic pe serverul Discord." },
];

function FeaturesSection() {
  const t = useTranslations();
  const localizedFeatures = [
    ["home.feature.projects", "Proiecte reale", "home.feature.projectsDesc", "Publicate de makeri din România, cu cod sursă și scheme."],
    ["home.feature.publish", "Publici simplu", "home.feature.publishDesc", "Încarcă proiectul tău în câteva minute. Fără procese greoaie."],
    ["home.feature.learn", "Tutoriale pas cu pas", "home.feature.learnDesc", "Ghiduri tehnice scrise pentru a învăța inginerie practică."],
    ["home.feature.categories", "Categorii curate", "home.feature.categoriesDesc", "ESP32, Arduino, STM32, PCB Design, Senzori și Robotică."],
    ["home.feature.hardware", "Resurse Hardware", "home.feature.hardwareDesc", "Pinout-uri, biblioteci testate și recomandări componente."],
    ["home.feature.community", "Comunitate Directă", "home.feature.communityDesc", "Schimb de experiență și suport tehnic pe serverul Discord."],
  ];
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mb-3 inline-block">
          {t("home.featured", "În interiorul Reznex")}
        </span>

        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-[-0.05em] mb-8">
        {t("home.featuredTitle", "Tot ce ai nevoie ca să construiești mai bine")}
        </h2>

        <motion.div
          variants={fadeUpContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left"
        >
          {FEATURES.map((f, index) => (
            <motion.div
              key={f.title}
              variants={fadeUpItem}
              className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-[0_5px_20px_rgba(24,24,27,0.035)] hover:border-[#e4b400] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#fff8d9] text-zinc-950 font-semibold flex items-center justify-center mb-3 border border-[#f5df78]">
                <f.Icon size={18} />
              </div>
              <h3 className="text-sm font-semibold text-zinc-950 mb-1 tracking-tight">{t(localizedFeatures[index][0], localizedFeatures[index][1])}</h3>
              <p className="text-xs text-zinc-500 font-normal leading-relaxed">{t(localizedFeatures[index][2], localizedFeatures[index][3])}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── 6. Componenta Principală App cu Scroll Fluenta Lenis ─────────────────────

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative overflow-x-hidden`}>
      <ReznexBackgroundLogo />

      <Navbar />
      <main className="relative z-10 overflow-hidden">
        <Hero />
        <HomeStartSection />
        <BibliotecaHubSection />
        <PWAHomepageSection />
      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
