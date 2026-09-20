"use client";

import React, { useEffect } from "react";
import { motion, Variants } from "framer-motion";
import Lenis from "lenis";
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
import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import PWAHomepageSection from "@/components/PWAHomepageSection";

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
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `radial-gradient(#000 1.2px, transparent 1.2px)`,
          backgroundSize: "32px 32px",
        }}
      />
      <div className="w-[700px] h-[700px] relative opacity-[0.012] grayscale mix-blend-multiply">
        <Image src="/vercel.svg" alt="Reznex Background" fill priority className="object-contain" />
      </div>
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
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// ─── 3. Hero Section Impozant ────────────────────────────────────────────────

function Hero() {
  return (
    <section className="pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 relative flex flex-col items-center text-center z-10">
      <motion.div
        variants={fadeUpContainer}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto relative z-10 flex flex-col items-center"
      >
        {/* Top Tagline */}
        <motion.div variants={fadeUpItem} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#facc15]/20 border border-[#facc15]/40 text-xs font-black text-amber-950 mb-8 shadow-sm">
          <span className="px-2.5 py-0.5 rounded-full bg-[#facc15] text-black text-[11px] uppercase font-black tracking-wider shadow-sm">
            GRATUIT
          </span>
          <span>Comunitatea Makerilor & Inginerilor din România</span>
        </motion.div>

        {/* H1 Headline - Large & Imposing Original Scale */}
        <motion.h1
          variants={fadeUpItem}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter text-zinc-950 leading-[1.08] mb-6 max-w-4xl"
        >
          Unde ideile makerilor <br className="hidden sm:inline" />
          din România prind{" "}
          <span className="text-black bg-[#facc15] px-4 py-1 rounded-2xl inline-block -rotate-1 shadow-[0_8px_25px_rgba(250,204,21,0.35)] border border-[#eab308]">
            formă.
          </span>
        </motion.h1>

        {/* Original Subheadline */}
        <motion.p variants={fadeUpItem} className="text-base sm:text-lg text-zinc-600 font-semibold leading-relaxed mb-10 max-w-2xl mx-auto tracking-tight">
          Află problemele schemelor tale electronice, găsește grile ANCOM actualizate și descarcă cod sursă optimizat direct de la profesioniști.
        </motion.p>

        {/* Main CTA Buttons - Directing to /biblioteca and /projects */}
        <motion.div variants={fadeUpItem} className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Link
            href="/biblioteca"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm sm:text-base transition-all duration-200 shadow-[0_10px_25px_rgba(250,204,21,0.3)] hover:-translate-y-0.5 active:translate-y-0"
          >
            <Library size={20} className="stroke-[2.5]" />
            <span>Intră în Biblioteca Reznex</span>
            <ArrowRight size={18} className="stroke-[3]" />
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-black text-zinc-900 bg-white border border-zinc-200 shadow-sm transition-all duration-200 hover:bg-zinc-50 hover:border-zinc-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Explorează Proiectele</span>
          </Link>
        </motion.div>

        {/* Quick Pills Overview cu Iconițe Custom */}
        <motion.div variants={fadeUpItem} className="flex flex-wrap items-center justify-center gap-2.5 max-w-3xl text-xs font-bold text-zinc-700">
          <Link href="/radio" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-200 hover:bg-amber-100 transition-colors">
            <RadioAncomSvgIcon className="w-4 h-4 text-amber-800" />
            <span>Grile ANCOM 2026</span>
          </Link>

          <Link href="/smarthome" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cyan-100/80 border border-cyan-200 hover:bg-cyan-100 transition-colors">
            <SmartHomeSvgIcon className="w-4 h-4 text-cyan-800" />
            <span>Smart Home & Zigbee</span>
          </Link>

          <Link href="/cybersecurity" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 hover:bg-emerald-100 transition-colors">
            <CybersecuritySvgIcon className="w-4 h-4 text-emerald-800" />
            <span>Cybersecurity</span>
          </Link>

          <Link href="/rfid" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-100/80 border border-purple-200 hover:bg-purple-100 transition-colors">
            <RfidChipSvgIcon className="w-4 h-4 text-purple-800" />
            <span>RFID & NFC</span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── 4. Secțiunea Centrală "Biblioteca Reznex" (Grilă Modulară Scannable) ──

const HUB_ITEMS = [
  {
    title: "Radioamatori & ANCOM",
    badge: "EXAMEN & RF",
    desc: "Grile examen ANCOM 2026, calculatoare propagare și ghiduri unde scurte.",
    href: "/radio",
    icon: RadioAncomSvgIcon,
    color: "bg-amber-50 text-amber-950 border-amber-200 hover:border-amber-400",
    badgeBg: "bg-amber-200 text-amber-950",
    iconColor: "text-amber-600",
  },
  {
    title: "Smart Home & Automatizări",
    badge: "ZIGBEE & HA",
    desc: "Protocoale Zigbee/MQTT, senzori, relee în doze și rutine Home Assistant.",
    href: "/smarthome",
    icon: SmartHomeSvgIcon,
    color: "bg-cyan-50 text-cyan-950 border-cyan-200 hover:border-cyan-400",
    badgeBg: "bg-cyan-200 text-cyan-950",
    iconColor: "text-cyan-600",
  },
  {
    title: "Securitate Cibernetică",
    badge: "HARDWARE & NETWORKS",
    desc: "ESP32 deauth, atacuri MITM, vulnerabilități Wi-Fi și fortificarea rețelelor.",
    href: "/cybersecurity",
    icon: CybersecuritySvgIcon,
    color: "bg-emerald-50 text-emerald-950 border-emerald-200 hover:border-emerald-400",
    badgeBg: "bg-emerald-200 text-emerald-950",
    iconColor: "text-emerald-600",
  },
  {
    title: "Curs RFID & NFC",
    badge: "HARDWARE SECURITY",
    desc: "Cartele 125kHz vs 13.56MHz, Mifare, emulare Flipper Zero și diplome.",
    href: "/rfid",
    icon: RfidChipSvgIcon,
    color: "bg-purple-50 text-purple-950 border-purple-200 hover:border-purple-400",
    badgeBg: "bg-purple-200 text-purple-950",
    iconColor: "text-purple-600",
  },
  {
    title: "Portofoliu Tehnic PDF",
    badge: "EXPORT RAPID",
    desc: "Transformă automat proiectele și realizările tale într-un PDF profesional.",
    href: "/portofoliu",
    icon: PortfolioPdfSvgIcon,
    color: "bg-slate-50 text-slate-950 border-slate-200 hover:border-slate-400",
    badgeBg: "bg-slate-200 text-slate-950",
    iconColor: "text-slate-700",
  },
  {
    title: "Antene & Calculatoare RF",
    badge: "UNELTE & SCHEMATICE",
    desc: "Calculatoare câștig antene, frecvențe, pinout-uri și postare de sisteme RF.",
    href: "/antene",
    icon: AntennaRfSvgIcon,
    color: "bg-amber-50/70 text-amber-950 border-amber-200 hover:border-amber-400",
    badgeBg: "bg-[#facc15] text-black",
    iconColor: "text-amber-700",
  },
];

function BibliotecaHubSection() {
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <span className="text-[11px] font-black uppercase tracking-widest text-zinc-900 bg-[#facc15] px-3.5 py-1 rounded-full mb-3 inline-block shadow-sm">
            Miezul Platformei Reznex
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-zinc-950 tracking-tight mb-2">
            Tot ce găsești în Biblioteca Reznex
          </h2>
          <p className="text-zinc-600 text-xs sm:text-sm font-semibold max-w-lg mx-auto">
            Toate ghidurile, grilele ANCOM, instrumentele și secțiunile noi sunt organizate într-un singur loc.
          </p>
        </div>

        {/* 6-Card Compact Grid cu Iconițe Custom SVG */}
        <motion.div
          variants={fadeUpContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          {HUB_ITEMS.map((item) => (
            <motion.div key={item.title} variants={fadeUpItem}>
              <Link
                href={item.href}
                className={`group block p-5 rounded-2xl border transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-1 relative h-full flex flex-col justify-between ${item.color}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-white shadow-sm border border-black/5">
                      <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                    </div>
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full tracking-wide ${item.badgeBg}`}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-zinc-950 mb-1 tracking-tight group-hover:text-black">
                    {item.title}
                  </h3>

                  <p className="text-xs text-zinc-600 font-semibold leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 text-xs font-black text-zinc-950 group-hover:translate-x-1 transition-transform">
                  <span>Accesează</span>
                  <ChevronRight size={14} className="stroke-[3]" />
                </div>
              </Link>
            </motion.div>
          ))}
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
              HUB CENTRALIZAT
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-1">
              Vezi toate resursele în Biblioteca Reznex
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm font-semibold max-w-xl">
              Descoperă toate tutorialele, fișierele de configurare, grilele și articolele noi publicate constant.
            </p>
          </div>

          <Link
            href="/biblioteca"
            className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-200 shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <Library size={18} />
            <span>Deschide Biblioteca</span>
            <ArrowRight size={16} className="stroke-[3]" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ─── 4.5. Developer Ecosystem & Terminal CLI Section ──────────────────────────

function DeveloperEcosystemSection() {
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
          <span className="text-[11px] font-black uppercase tracking-widest text-[#facc15] bg-black px-3.5 py-1 rounded-full mb-3 inline-block shadow-sm">
            Ecosistem de Dezvoltare & CLI
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-zinc-950 tracking-tight mb-2">
            Dezvoltă mai rapid: Terminal CLI & REST API
          </h2>
          <p className="text-zinc-600 text-xs sm:text-sm font-semibold max-w-xl mx-auto">
            Instrumente directe pentru ingineri hardware și makeri, accesează pinout-uri din terminal sau sincronizează-ți portofoliul Reznex automat pe site-ul tău.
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
                    Reznex CLI în Terminal
                  </h3>
                  <p className="text-xs text-zinc-400 font-medium">
                    Fără instalare locală necesară
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 font-medium leading-relaxed mb-6">
                Rulează comenzi instantanee în PowerShell sau Bash pentru pinout-uri ESP32, STM32, Arduino, calculatoare de antene și proiecte maker direct din linia de comandă.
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
                      <span className="text-green-400">Copiat!</span>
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
                  <span>Pinout-uri microcontrolere: ESP32, STM32, Arduino Nano, Pi Pico</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#facc15]" />
                  <span>Calculatoare RF: Antenă Dipol, Yagi-Uda, Helical, Bobine</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#facc15]" />
                  <span>Meniu interactiv complet cu navigare vizuală prin taste</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <Link
              href="/terminal"
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              <Terminal size={17} />
              <span>Ghid & Toate Comenzile Terminal</span>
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
                    API Key & Sincronizare
                  </h3>
                  <p className="text-xs text-zinc-500 font-medium">
                    Integrează activitatea pe site-ul tău
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-600 font-medium leading-relaxed mb-6">
                Generează o cheie API personală securizată pentru a prelua automat proiectele publicate, antenele salvate și statisticile contului tău în propriul tău portofoliu.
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
                      <span className="text-green-400">Copiat!</span>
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
                  <span>Chei criptate SHA-256 cu permisiuni custom (Scopes)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                  <span>Cross-Origin Resource Sharing (CORS) activat nativ</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                  <span>Snippets gata scrise pentru Next.js, React, HTML & cURL</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <Link
              href="/api-key"
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-black hover:bg-zinc-800 text-white font-black text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              <Key size={17} className="text-[#facc15]" />
              <span>Generează API Key Personal</span>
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
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 relative z-10">
      <div className="max-w-5xl mx-auto text-center">
        <span className="text-[11px] font-black uppercase tracking-widest text-[#facc15] bg-black px-3.5 py-1 rounded-full mb-3 inline-block shadow-sm">
          Facilități Reznex
        </span>

        <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight mb-8">
          Construit pentru pasionații de inginerie & hardware
        </h2>

        <motion.div
          variants={fadeUpContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left"
        >
          {FEATURES.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUpItem}
              className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-sm hover:border-zinc-300 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#facc15] text-black font-extrabold flex items-center justify-center mb-3 shadow-sm">
                <f.Icon size={18} />
              </div>
              <h3 className="text-sm font-black text-zinc-950 mb-1 tracking-tight">{f.title}</h3>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">{f.desc}</p>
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
        <BibliotecaHubSection />
        <DeveloperEcosystemSection />
        <FeaturesSection />
        <PWAHomepageSection />
      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}