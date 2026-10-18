"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import Navbar from "@/src/components/Navbar";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import {
  Radio,
  RadioReceiver,
  Cpu,
  Calculator,
  MapPin,
  BookOpen,
  ArrowRight,
  Zap,
  Activity,
  Compass,
  Signal,
  Waves,
  Wifi,
  Sparkles,
  Layers,
  PlusCircle,
  Antenna,
} from "lucide-react";

// --- ANIMATION VARIANTS FOR GRID & CARDS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardPopAnim: Variants = {
  hidden: { 
    opacity: 0, 
    y: 50, 
    scale: 0.92,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 180,
      damping: 20,
      mass: 0.8,
    },
  },
};

// --- DATA STRUCTURE ---
interface RadioSection {
  title: string;
  subtitle: string;
  description: string;
  href: string;
  icon: React.ElementType;
  buttonText: string;
  badge?: string;
  stats?: string;
  accentGlow: string;
  accentBadge: string;
  accentText: string;
}

const SECTIONS: RadioSection[] = [
  {
    title: "Calculator Antene DIY",
    subtitle: "Radianți, Dipoli & Yagi",
    description:
      "Calcul de precizie pentru lungimile elementelor, stub-uri de acord și factorul de scurtare la antene Dipol, Yagi, Slim-Jim și J-Pole.",
    href: "/radio/calculator-antene",
    buttonText: "Calculează Antena",
    icon: Calculator,
    badge: "Tool Interactiv",
    stats: "VHF / UHF / HF",
    accentGlow: "from-amber-400/20 via-amber-300/10 to-transparent",
    accentBadge: "bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-300",
    accentText: "text-amber-800 dark:text-amber-300",
  },
  {
    title: "Software Defined Radio",
    subtitle: "SDR & Decodare Semnale",
    description:
      "Ghiduri practice RTL-SDR: recepția aviației civile (ADS-B), sateliți meteo NOAA/Meteor-M și interceptare pachete de date radio.",
    href: "/radio/rtl-sdr",
    buttonText: "Explorează Ghidul SDR",
    icon: RadioReceiver,
    badge: "Ghid Esențial",
    stats: "24 MHz - 1.7 GHz",
    accentGlow: "from-emerald-400/20 via-emerald-300/10 to-transparent",
    accentBadge: "bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-300",
    accentText: "text-emerald-800 dark:text-emerald-300",
  },
  {
    title: "Radio + Microcontrollere",
    subtitle: "ESP32, LoRa & Arduino",
    description:
      "Proiecte hardware: Noduri LoRa APRS, generatoare VFO cu cip Si5351, interfețe TNC digitale și decodificare CW direct pe microcontroler.",
    href: "/radio/proiecte-esp32",
    buttonText: "Vezi Proiectele DIY",
    icon: Cpu,
    stats: "Hardware DIY",
    accentGlow: "from-lime-400/25 via-lime-300/10 to-transparent",
    accentBadge:
      "bg-[#c8f044] border-[#e1f88a] text-zinc-950 font-black shadow-[0_4px_15px_rgba(200,240,68,0.3)]",
    accentText: "text-zinc-900 dark:text-zinc-200",
  },
  {
    title: "Repetoare din România",
    subtitle: "Rețea Națională VHF/UHF",
    description:
      "Hartă și bază de date cu repetoarele active: frecvențe RPT, tonuri CTCSS (PL), offset/shift, moduri digitale (DMR/C4FM) și acoperire.",
    href: "/radio/repetoare",
    buttonText: "Deschide Harta",
    icon: MapPin,
    stats: "Acoperire RO",
    accentGlow: "from-orange-400/20 via-orange-300/10 to-transparent",
    accentBadge: "bg-orange-500/10 border-orange-500/30 text-orange-900 dark:text-orange-300",
    accentText: "text-orange-800 dark:text-orange-300",
  },
  {
    title: "Pregătire Licență ANCOM",
    subtitle: "Examen Radioamator",
    description:
      "Sinteza legislației, codul Q, proceduri de trafic radio, noțiuni electro-radio și chestionare grilă simulate pentru Clasele III și IV.",
    href: "/radio/licenta-ancom",
    buttonText: "Începe Pregătirea",
    icon: BookOpen,
    stats: "Clasa III & IV",
    accentGlow: "from-stone-400/20 via-stone-300/10 to-transparent",
    accentBadge: "bg-stone-500/10 border-stone-500/30 text-stone-900 dark:text-stone-300",
    accentText: "text-stone-800 dark:text-stone-300",
  },
];

const SECTIONS_EN: Record<string, Pick<RadioSection, "title" | "subtitle" | "description" | "buttonText" | "badge">> = {
  "/radio/calculator-antene": { title: "DIY Antenna Calculator", subtitle: "Dipoles, Yagis & more", description: "Precisely calculate element lengths, matching stubs, and shortening factors for dipole, Yagi, Slim Jim, and J-pole antennas.", buttonText: "Calculate an antenna", badge: "Interactive tool" },
  "/radio/rtl-sdr": { title: "Software-defined radio", subtitle: "SDR & signal decoding", description: "Practical RTL-SDR guides for receiving civil aviation (ADS-B), NOAA and Meteor-M weather satellites, and radio data packets.", buttonText: "Explore the SDR guide", badge: "Essential guide" },
  "/radio/proiecte-esp32": { title: "Radio & microcontrollers", subtitle: "ESP32, LoRa & Arduino", description: "Hardware projects featuring LoRa APRS nodes, Si5351 VFO signal generators, digital TNC interfaces, and CW decoding on microcontrollers.", buttonText: "Explore DIY projects" },
  "/radio/repetoare": { title: "Repeaters in Romania", subtitle: "National VHF/UHF network", description: "A map and directory of active repeaters, including frequencies, CTCSS tones, offsets, digital modes (DMR/C4FM), and coverage.", buttonText: "Open the map" },
  "/radio/licenta-ancom": { title: "ANCOM licence preparation", subtitle: "Amateur radio exam", description: "Study Romanian regulations, Q codes, radio operating procedures, electronics fundamentals, and practice tests for Classes III and IV.", buttonText: "Start preparing" },
};

export default function RadioHubPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // --- PARALLAX & TILT ANIMATIONS ON SCROLL ---
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroRotateX = useTransform(scrollYProgress, [0, 1], [0, 8]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-[#edeee8] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 font-sans antialiased selection:bg-[#c8f044] selection:text-zinc-950 overflow-x-hidden perspective-1000"
    >
      {/* NAVBAR */}
      <Navbar />

      <main className="flex-1 relative pt-4 sm:pt-8 pb-28 px-4 sm:px-6 lg:px-8">
        {/* AMBIENT DYNAMIC GLOWS */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-20 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-tr from-amber-200/40 via-[#c8f044]/30 to-orange-100/40 blur-[130px] rounded-full will-change-transform"
          />
          <div className="absolute top-1/3 -right-20 w-[550px] h-[550px] bg-gradient-to-bl from-emerald-200/30 via-teal-100/20 to-stone-200/40 blur-[140px] rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12">
          {/* HERO SECTION WITH 3D PERSPECTIVE SCROLL */}
          <motion.div
            ref={heroRef}
            style={{
              scale: heroScale,
              opacity: heroOpacity,
              rotateX: heroRotateX,
              transformStyle: "preserve-3d",
            }}
            className="relative rounded-[2rem] sm:rounded-[3rem] border border-white/80 dark:border-white/[0.08] bg-white/40 dark:bg-[#121215]/80 p-6 sm:p-12 lg:p-14 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.03)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            {/* Top Specular Line */}
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

            {/* REZNEX LOGO: ROTIRE CONTINUĂ INFINITĂ */}


            <div className="relative z-10 max-w-xl lg:max-w-2xl space-y-5 sm:space-y-6">
              {/* BADGE */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/[0.08] shadow-sm backdrop-blur-xl text-zinc-800 dark:text-zinc-200 text-[11px] sm:text-xs font-bold uppercase tracking-wider"
              >
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </div>
                <Radio size={14} className="text-amber-600 dark:text-amber-300 " />
                {t("radio.badge", "Noul Modul Reznex RF")}
              </motion.div>

              {/* MAIN HERO TITLE */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-2xl sm:text-4xl lg:text-6xl font-black tracking-tight text-zinc-900 dark:text-white leading-[1.1]"
              >
                {t("radio.title", "Reznex a devenit și casa")} <br />
                <span className="bg-gradient-to-r from-zinc-900 via-amber-800 to-amber-600 dark:from-white dark:via-amber-300 dark:to-amber-500 bg-clip-text text-transparent">
                  {t("radio.titleAccent", "pasionaților de radio.")}
                </span>
              </motion.h1>

              {/* DESCRIPTION */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-base font-medium leading-relaxed max-w-lg"
              >
                {t("radio.description", "Sistemul tău complet pentru Radioamatorism, SDR și Microcontrollere. Calculatoare de precizie pentru antene, ghiduri interactive, proiecte DIY LoRa/ESP32 și baza de date cu repetoarele din România.")}
              </motion.p>

              {/* MINI HERO STATS STRIP */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="pt-1 flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-semibold text-zinc-600 dark:text-zinc-400"
              >
                <div className="flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-white/70 dark:bg-white/[0.06] border border-white/80 dark:border-white/[0.08] backdrop-blur-md shadow-sm text-zinc-700 dark:text-zinc-200">
                  <Sparkles size={14} className="text-amber-600 dark:text-amber-300 " />
                  <span>{t("radio.antennas", "Calculatoare Antene DIY")}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-white/70 dark:bg-white/[0.06] border border-white/80 dark:border-white/[0.08] backdrop-blur-md shadow-sm text-zinc-700 dark:text-zinc-200">
                  <Layers size={14} className="text-emerald-600 dark:text-emerald-300 " />
                  <span>{t("radio.sdr", "SDR & Decodare Semnale")}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* MOBILE GLASS TICKER STRIP */}
          <div className="flex lg:hidden overflow-x-auto no-scrollbar gap-2.5 py-1 -mx-4 px-4 select-none">
            <div className="flex-none inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/90 bg-white/80 backdrop-blur-xl shadow-sm text-zinc-800 text-[11px] font-bold dark:bg-zinc-900/80 dark:text-zinc-200">
              <Signal className="text-amber-600 animate-pulse dark:text-amber-300 " size={13} />
              <span>VHF / UHF Live Monitor</span>
            </div>
            <div className="flex-none inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#e1f88a] bg-[#c8f044] shadow-sm text-zinc-950 text-[11px] font-black uppercase tracking-wider">
              <Waves className="text-zinc-950" size={13} />
              <span>LoRa & APRS Ready</span>
            </div>
            <div className="flex-none inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-zinc-700 bg-zinc-900 text-white shadow-sm text-[11px] font-semibold font-mono">
              <Wifi className="text-emerald-400" size={13} />
              <span>Hardware & DSP</span>
            </div>
          </div>

          {/* ─── SECȚIUNE NOUĂ DEDICATĂ: CATALOGUL & PUBLICAREA DE ECHIPAMENTE RADIO ─── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, type: "spring", stiffness: 160 }}
            className="relative rounded-[2rem] sm:rounded-[2.5rem] border border-amber-300/60 dark:border-amber-400/20 bg-gradient-to-br from-amber-500/10 via-white/80 dark:via-[#121215]/90 to-lime-400/10 p-6 sm:p-10 backdrop-blur-3xl shadow-[0_15px_40px_rgba(200,240,68,0.12)] overflow-hidden"
          >
            {/* Ambient Glow Internal */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#c8f044]/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent opacity-100" />

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-900 dark:text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-widest">
                  <Antenna size={14} className="text-amber-600 dark:text-amber-300 " />
                  <span>{isEnglish ? "The Reznex RF community" : "Comunitatea RF Reznex"}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 dark:text-white tracking-tight leading-tight">
                  {isEnglish ? "A dedicated space for" : "Secțiune dedicată"}{" "}
                  <span className="bg-gradient-to-r from-amber-700 via-zinc-900 to-emerald-700 dark:from-amber-400 dark:via-white dark:to-emerald-400 bg-clip-text text-transparent">
                    {isEnglish ? "radio equipment & antennas" : "echipamentelor și antenelor radio"}
                  </span>
                </h2>

                <p className="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm font-medium leading-relaxed">
                  {isEnglish ? "Discover field setups used by Romanian amateur radio operators, or share your own antennas, fixed and portable stations, and RF projects. Show the community how your equipment performs, where it operates, and what you have built." : "Descoperă configurațiile din teren folosite de radioamatorii din România sau publică-ți propriile antene, stații fixe ori portabile și proiecte RF. Împărtășește performanțele, frecvențele de lucru și fotografiile echipamentului cu întreaga comunitate!"}
                </p>
              </div>

              {/* ACTIUNI BUTOANE */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
                <Link
                  href="/antene"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#c8f044] hover:bg-[#b5de38] text-zinc-950 font-black text-xs sm:text-sm tracking-tight shadow-[0_6px_25px_rgba(200,240,68,0.45)] hover:shadow-[0_8px_30px_rgba(200,240,68,0.6)] transition-all duration-200 active:scale-95 group"
                >
                  <Antenna size={18} className="text-zinc-950" />
                  <span>{isEnglish ? "Explore equipment" : "Explorează echipamentele"}</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>

                <Link
                  href="/antene"
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-white dark:bg-white/[0.08] hover:bg-zinc-100 dark:hover:bg-white/[0.12] border border-zinc-300/80 dark:border-white/[0.1] text-zinc-900 dark:text-white font-bold text-xs sm:text-sm shadow-sm transition-all duration-200 active:scale-95"
                >
                  <PlusCircle size={16} className="text-amber-600 dark:text-amber-300 " />
                  <span>{isEnglish ? "Share your equipment" : "Publică echipamentul tău"}</span>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* MAIN CONTAINER FOR CARDS & FLOATING BADGES */}
          <div className="relative">
            {/* FLOATING BADGE 1 */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ willChange: "transform" }}
              className="hidden lg:flex absolute -top-6 right-8 z-20 items-center gap-2 px-4 py-2 rounded-full border border-white/90 bg-white/80 backdrop-blur-xl shadow-lg text-zinc-800 text-xs font-bold pointer-events-none dark:bg-zinc-900/80 dark:text-zinc-200"
            >
              <Signal className="text-amber-600 animate-pulse dark:text-amber-300 " size={14} />
              <span>VHF / UHF Live Monitor</span>
            </motion.div>

            {/* FLOATING BADGE 2 */}
            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ willChange: "transform" }}
              className="hidden lg:flex absolute top-1/2 -left-5 -translate-y-1/2 z-20 items-center gap-2 px-4 py-2 rounded-full border border-[#e1f88a] bg-[#c8f044] text-zinc-950 shadow-xl text-xs font-black uppercase tracking-wider pointer-events-none"
            >
              <Waves className="text-zinc-950" size={14} />
              <span>LoRa & APRS Ready</span>
            </motion.div>

            {/* FLOATING BADGE 3 */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ willChange: "transform" }}
              className="hidden lg:flex absolute -bottom-5 right-10 z-20 items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 bg-zinc-900 text-white shadow-xl text-xs font-semibold font-mono pointer-events-none"
            >
              <Wifi className="text-emerald-400" size={13} />
              <span>Hardware & DSP</span>
            </motion.div>

            {/* GRID CARDURI */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 relative z-10"
            >
              {SECTIONS.map((sec, i) => {
                const Icon = sec.icon;
                const copy = isEnglish ? SECTIONS_EN[sec.href] : undefined;
                return (
                  <motion.div key={i} variants={cardPopAnim}>
                    <motion.div
                      whileHover={{ y: -6, scale: 1.015 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="group relative flex flex-col justify-between h-full rounded-[2rem] sm:rounded-[2.2rem] border border-white/90 dark:border-white/[0.08] bg-white/60 dark:bg-[#121215]/90 p-6 sm:p-7 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.03)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.7)] hover:bg-white/90 dark:hover:bg-[#18181b] hover:border-white dark:hover:border-white/[0.15] transition-colors duration-300 overflow-hidden"
                    >
                      {/* Ambient Hover Gradient Glow */}
                      <div
                        className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${sec.accentGlow} rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none`}
                      />

                      {/* Top Specular Line */}
                      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-100" />

                      <div>
                        {/* Header Card */}
                        <div className="flex items-start justify-between gap-3 mb-5 sm:mb-6">
                          <div className="p-3 sm:p-3.5 rounded-2xl bg-white dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/[0.08] shadow-sm text-zinc-900 dark:text-white group-hover:bg-zinc-950 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-zinc-950 transition-all duration-300">
                            <Icon size={20} className="sm:w-[22px] sm:h-[22px]" />
                          </div>

                          <div className="flex flex-col items-end gap-1.5">
                            {sec.badge && (
                              <span
                                className={`px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[9px] uppercase tracking-wider font-extrabold ${sec.accentBadge}`}
                              >
                                {copy?.badge || sec.badge}
                              </span>
                            )}
                            {sec.stats && (
                              <span className="text-[10px] font-mono font-bold text-zinc-600 dark:text-zinc-300 bg-white/80 dark:bg-white/[0.06] px-2.5 py-0.5 rounded-full border border-zinc-200/80 dark:border-white/[0.08] backdrop-blur-md">
                                {sec.stats}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Titluri */}
                        <div className="mb-2.5 sm:mb-3">
                          <span
                            className={`text-[10px] font-black uppercase tracking-widest block mb-1 ${sec.accentText}`}
                          >
                            {copy?.subtitle || sec.subtitle}
                          </span>
                          <h2 className="text-lg sm:text-xl font-extrabold text-zinc-900 dark:text-white">
                            {copy?.title || sec.title}
                          </h2>
                        </div>

                        {/* Descriere */}
                        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
                          {copy?.description || sec.description}
                        </p>
                      </div>

                      {/* BUTON LIME PILL */}
                      <div className="mt-6 sm:mt-8 pt-4 border-t border-zinc-200/60 dark:border-white/[0.08] relative z-20">
                        <Link
                          href={sec.href}
                          className="inline-flex items-center justify-between w-full px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#c8f044] hover:bg-[#b5de38] text-zinc-950 font-black text-xs sm:text-sm tracking-tight shadow-[0_4px_20px_rgba(200,240,68,0.35)] hover:shadow-[0_6px_25px_rgba(200,240,68,0.5)] transition-all duration-200 active:scale-95 group/btn"
                        >
                          <span>{copy?.buttonText || sec.buttonText}</span>
                          <ArrowRight
                            size={16}
                            className="group-hover/btn:translate-x-1 transition-transform"
                          />
                        </Link>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}

              {/* CARD SPECIAL: WEBSDR DIRECT LINK */}
              <motion.div variants={cardPopAnim} className="h-full">
                <motion.div
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative flex flex-col justify-between h-full rounded-[2rem] sm:rounded-[2.2rem] border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-6 sm:p-7 text-white shadow-2xl overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none group-hover:scale-150 transition-transform duration-500" />
                  <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-100" />

                  <div>
                    <div className="flex items-center justify-between mb-5 sm:mb-6">
                      <div className="p-3 sm:p-3.5 rounded-2xl bg-white/10 border border-white/15 text-amber-400 backdrop-blur-md dark:bg-zinc-900/10">
                        <Zap size={20} className="sm:w-[22px] sm:h-[22px]" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/15 border border-amber-500/30 text-amber-300">
                        <Activity size={12} className="animate-pulse" />
                        Live WebSDR
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2">
                      {isEnglish ? "Listen live across the bands" : "Ascultă benzile live"}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                      {isEnglish
                        ? "Tune in to the radio spectrum right from your browser through connected WebSDR receivers across Romania and Europe."
                        : "Recepționează spectrul radio direct din browser, prin receptoare WebSDR conectate din România și Europa."}
                    </p>
                  </div>

                  {/* BUTON CARD ÎNCHIS */}
                  <div className="mt-6 sm:mt-8 pt-4 border-t border-zinc-800 relative z-20">
                    <a
                      href="http://websdr.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between w-full px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white hover:bg-zinc-100 text-zinc-950 font-black text-xs sm:text-sm tracking-tight shadow-md transition-all duration-200 active:scale-95 group/btn dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-100"
                    >
                      <span className="flex items-center gap-2">
                        <Compass size={16} className="text-amber-600 dark:text-amber-300 " />
                        {isEnglish ? "Open WebSDR" : "Deschide WebSDR"}
                      </span>
                      <ArrowRight
                        size={16}
                        className="group-hover/btn:translate-x-1 transition-transform"
                      />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
