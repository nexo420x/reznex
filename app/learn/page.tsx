"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import BookmarkButton from "@/components/BookmarkButton";
import {
  BookOpen,
  Clock,
  ArrowRight,
  Sparkles,
  Zap,
  CheckCircle2,
  Search,
  X,
  Cpu,
  Layers,
  SlidersHorizontal,
  Compass,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// --- APPLE MOTION SPRING VARIANTS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

const cardSpringVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      damping: 24,
      stiffness: 220,
      mass: 0.8,
    },
  },
};

// --- DATA STRUCTURE ---
export type CategoryKey = "all" | "discrete" | "mcu" | "protocols";

interface LectieIndex {
  slug: string;
  titlu: string;
  descriere: string;
  categoryKey: "discrete" | "mcu" | "protocols";
  categorie: string;
  categorieEn: string;
  timpCitire: string;
  hasCalculator?: boolean;
}

const LECTII: LectieIndex[] = [
  {
    slug: "rezistor",
    titlu: "Rezistența Electrică și Divizorul de Tensiune",
    descriere:
      "Controlează fluxul de curent și învață cum să cobori tensiuni mari pentru a citi în siguranță senzori cu un Arduino sau ESP32.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "5 min",
    hasCalculator: true,
  },
  {
    slug: "condensator",
    titlu: "Condensatorul – Rezervorul și Filtrul de Energie",
    descriere:
      "Stocarea energiei și netezirea fluctuațiilor. De ce se pune condensator de 100nF lângă orice cip pentru a opri restarturile inexplicabile.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "4 min",
    hasCalculator: true,
  },
  {
    slug: "dioda",
    titlu: "Dioda – Supapa de Sens a Curentului",
    descriere:
      "Protecție la polaritate inversă și redresare AC/DC. Înțelege căderea de tensiune Vf și cum eviți arderea plăcilor de dezvoltare.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "5 min",
    hasCalculator: true,
  },
  {
    slug: "tranzistor",
    titlu: "Tranzistorul – Robinetul și Comutatorul Electronic",
    descriere:
      "Piesa fundamentală a calculatoarelor. Cum comanzi un consumator mare (motor, LED strip) dintr-un pin de microcontroler de 3.3V.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "5 min",
    hasCalculator: true,
  },
  {
    slug: "releu",
    titlu: "Releul – Puntea de Izolare Galvanică",
    descriere:
      "Comută aparate de 230V în siguranță deplină, menținând separare fizică totală între microcontroler și tensiunea de rețea.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "4 min",
  },
  {
    slug: "regulator",
    titlu: "Regulatorul de Tensiune – Stabilitate și Disipare",
    descriere:
      "Menține 5V sau 3.3V impecabili dintr-o baterie instabilă. Când ai nevoie de radiator și diferența între liniar (LDO) și buck converter.",
    categoryKey: "discrete",
    categorie: "Componente Discrete",
    categorieEn: "Discrete Components",
    timpCitire: "5 min",
  },
  {
    slug: "microcontroller",
    titlu: "Microcontrolerul – Arhitectură și Selecție Hardware",
    descriere:
      "Creierul oricărui sistem embedded: nucleu, ceas, memorie Flash, SRAM și periferice GPIO. Cum alegi cipul optim pentru proiectul tău.",
    categoryKey: "mcu",
    categorie: "Microcontrolere & IoT",
    categorieEn: "Microcontrollers & IoT",
    timpCitire: "6 min",
  },
  {
    slug: "esp32",
    titlu: "ESP32 – Dual-Core, Wi-Fi & Bluetooth în IoT",
    descriere:
      "Pinout esențial, antenă RF integrată, protocoale wireless, moduri Deep Sleep și capcane hardware de evitat la boot.",
    categoryKey: "mcu",
    categorie: "Microcontrolere & IoT",
    categorieEn: "Microcontrollers & IoT",
    timpCitire: "6 min",
  },
  {
    slug: "senzordht",
    titlu: "Senzorul DHT – Protocol 1-Wire & Monitorizare Mediu",
    descriere:
      "Cum citește temperatura și umiditatea, rezistența pull-up necesară pe linia de date și integrarea corectă în firmware.",
    categoryKey: "mcu",
    categorie: "Microcontrolere & IoT",
    categorieEn: "Microcontrollers & IoT",
    timpCitire: "4 min",
  },
  {
    slug: "i2c",
    titlu: "I2C – Magistrala Serială pe 2 Fire (SDA & SCL)",
    descriere:
      "Conectează zeci de senzori pe aceiași doi pini. Adresare hexazecimală, rezistențe de pull-up și depanarea erorilor de comunicare.",
    categoryKey: "protocols",
    categorie: "Protocoale & Cablaje",
    categorieEn: "Protocols & Wiring",
    timpCitire: "5 min",
  },
  {
    slug: "spi",
    titlu: "SPI – Magistrală Sincronă de Mare Viteză",
    descriere:
      "Transfer rapid pe 4 fire (MOSI, MISO, SCK, CS) pentru ecrane TFT, carduri microSD și module radio transceiver de mare debit.",
    categoryKey: "protocols",
    categorie: "Protocoale & Cablaje",
    categorieEn: "Protocols & Wiring",
    timpCitire: "5 min",
  },
  {
    slug: "cablaje",
    titlu: "Proiectare Cablaje & Integritatea Semnalului",
    descriere:
      "Reguli de aur pentru trasee curate pe PCB, plan de masă (GND Plane), căi de curent mare și eliminarea buclelor de zgomot.",
    categoryKey: "protocols",
    categorie: "Protocoale & Cablaje",
    categorieEn: "Protocols & Wiring",
    timpCitire: "5 min",
  },
];

const LESSONS_EN: Record<string, { title: string; description: string }> = {
  rezistor: {
    title: "Electrical Resistance & Voltage Divider",
    description:
      "Learn how resistors throttle current and how a voltage divider safely scales down voltages for sensitive microcontroller ADC pins.",
  },
  condensator: {
    title: "The Capacitor: Energy Buffer & Filter",
    description:
      "Filtering noise and smoothing ripples. Why every IC requires a 100nF decoupling capacitor right next to its VCC pin.",
  },
  dioda: {
    title: "The Diode: One-Way Electrical Valve",
    description:
      "Reverse polarity protection and AC/DC rectification. Understand forward voltage drop Vf and how to prevent blown chips.",
  },
  tranzistor: {
    title: "The Transistor: Electronic Switch & Amplifier",
    description:
      "The building block of computing. How to switch high-current loads like motors or LED strips from a low-voltage 3.3V GPIO.",
  },
  releu: {
    title: "The Relay: Galvanic Isolation Bridge",
    description:
      "Switch 230V mains loads with complete safety, keeping physical isolation between sensitive logic and lethal voltages.",
  },
  regulator: {
    title: "Voltage Regulators: Steady Rails & Thermal Limits",
    description:
      "Keep stable 3.3V or 5V rails from fluctuating battery supplies. When you need a heatsink and switching buck vs linear LDO.",
  },
  microcontroller: {
    title: "The Microcontroller: Hardware Architecture",
    description:
      "The brain of embedded systems: core, clocks, Flash, SRAM, and GPIO peripherals. How to choose the right MCU for your design.",
  },
  esp32: {
    title: "ESP32: Dual-Core IoT Powerhouse",
    description:
      "Essential pinouts, onboard RF, wireless stacks, deep-sleep current saving, and boot-strapping pin traps to avoid.",
  },
  senzordht: {
    title: "DHT Sensors: 1-Wire Protocol & Telemetry",
    description:
      "How capacitive humidity and NTC thermistors work, pull-up resistors on the data line, and robust timing in firmware.",
  },
  i2c: {
    title: "I2C Bus: 2-Wire Communication (SDA & SCL)",
    description:
      "Daisy-chain dozens of sensors on just two pins. 7-bit addressing, pull-up sizing, and bus-hang debugging.",
  },
  spi: {
    title: "SPI Bus: High-Speed Synchronous Protocol",
    description:
      "Ultra-fast 4-wire transfer (MOSI, MISO, SCK, CS) designed for color TFT displays, SD cards, and high-throughput RF chips.",
  },
  cablaje: {
    title: "PCB Routing & Signal Integrity Foundations",
    description:
      "Best practices for clean traces, solid ground planes, decoupling loops, and keeping EMI from ruining your circuits.",
  },
};

const LECTIE_ICONS: Record<string, React.ReactNode> = {
  rezistor: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12h4l2-4 3 8 3-8 3 8 2-4h3" />
    </svg>
  ),
  condensator: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12h7M15 12h7" />
      <path d="M9 5v14M15 5v14" />
    </svg>
  ),
  dioda: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12h6" />
      <path d="M9 6l8 6-8 6z" />
      <path d="M17 6v12" />
      <path d="M17 12h4" />
    </svg>
  ),
  tranzistor: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M10 7v10" />
      <path d="M10 10l5-3" />
      <path d="M10 14l5 3" />
      <path d="M14 16l1 1-1.5.5" />
    </svg>
  ),
  releu: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="10" rx="2" />
      <path d="M7 12h3" />
      <path d="M10 12l4-3" />
      <path d="M14 12h3" />
    </svg>
  ),
  regulator: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 15a8 8 0 1116 0" />
      <path d="M12 15l3.5-4.5" />
      <path d="M12 15h.01" />
    </svg>
  ),
  microcontroller: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v4M12 2v4M15 2v4M9 18v4M12 18v4M15 18v4M2 9h4M2 12h4M2 15h4M18 9h4M18 12h4M18 15h4" />
    </svg>
  ),
  esp32: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="16" height="13" rx="2" />
      <path d="M7 19v2M12 19v2M17 19v2M7 3v3M12 3v3M17 3v3" />
      <circle cx="12" cy="12.5" r="2.5" />
    </svg>
  ),
  senzordht: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13.5V4a2 2 0 114 0v9.5a4 4 0 11-4 0z" />
    </svg>
  ),
  i2c: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="18" cy="17" r="2.5" />
      <path d="M8.2 11l7.6-3.3" />
      <path d="M8.2 13l7.6 3.3" />
    </svg>
  ),
  spi: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
      <path d="M8 6l-2 3 2 3" />
      <path d="M16 12l2 3-2 3" />
    </svg>
  ),
  cablaje: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 2v4M15 2v4" />
      <path d="M7 6h10v4a5 5 0 01-10 0V6z" />
      <path d="M12 15v3M9 20h6" />
    </svg>
  ),
};

export default function LearnIndex() {
  const t = useTranslations();
  const { locale } = useLocale();
  const isEnglish = locale === "en";

  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLectii = useMemo(() => {
    return LECTII.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.categoryKey === activeCategory;

      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const enData = LESSONS_EN[item.slug];
      const matchRo =
        item.titlu.toLowerCase().includes(q) ||
        item.descriere.toLowerCase().includes(q) ||
        item.categorie.toLowerCase().includes(q);
      const matchEn =
        enData &&
        (enData.title.toLowerCase().includes(q) ||
          enData.description.toLowerCase().includes(q));

      return matchesCategory && (matchRo || matchEn);
    });
  }, [activeCategory, searchQuery]);

  return (
    <div
      className={`${inter.variable} min-h-screen flex flex-col bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100 font-sans selection:bg-[#facc15] selection:text-black relative overflow-x-hidden`}
    >
      {/* BACKGROUND SUBTIL CARTOFIAT DE INGINERIE */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
        <div
          className="absolute inset-0 opacity-[0.015] dark:opacity-[0.035]"
          style={{
            backgroundImage: `radial-gradient(currentColor 1.2px, transparent 1.2px)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#facc15]/10 dark:bg-[#facc15]/5 blur-[150px] rounded-full pointer-events-none" />
      </div>

      <Navbar />

      <main className="flex-1 relative z-10 pt-28 sm:pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        {/* HERO SECTION APPLE-STYLE */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#facc15]/20 dark:bg-[#facc15]/10 border border-[#facc15]/40 dark:border-[#facc15]/30 text-xs font-black text-amber-950 dark:text-amber-300 mb-5 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-amber-800 dark:text-amber-400" />
            <span>
              {isEnglish
                ? "PRACTICAL HARDWARE ENGINEERING • REZNEX HUB"
                : "INGINERIE HARDWARE PRACTICĂ • REZNEX HUB"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1] mb-5">
            {isEnglish ? "Understand the physics" : "Înțelege electronica"}{" "}
            <span className="text-black bg-[#facc15] px-3.5 py-0.5 rounded-2xl inline-block -rotate-1 shadow-[0_6px_20px_rgba(250,204,21,0.25)] border border-[#eab308]">
              {isEnglish ? "behind your circuits." : "din spatele plăcilor."}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed max-w-2xl mx-auto mb-8">
            {isEnglish
              ? "No inutil theory. Real components, practical equations, interactive calculators, and laboratory schematics built specifically for makers and engineers."
              : "Fără teorie inutilă. Componente reale, formule practice de laborator, calculatoare interactive și diagrame concepute special pentru makeri și ingineri."}
          </p>

          {/* STATS STRIP CONCIS */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs font-black text-zinc-800 dark:text-zinc-200">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/10 shadow-xs">
              <Sparkles size={13} className="text-amber-500" />
              <span>{isEnglish ? "12 Core Modules" : "12 Module Fundamentale"}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/10 shadow-xs">
              <SlidersHorizontal size={13} className="text-emerald-600 dark:text-emerald-400" />
              <span>{isEnglish ? "Simulators Included" : "Calculatoare Interactive"}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/10 shadow-xs">
              <CheckCircle2 size={13} className="text-zinc-900 dark:text-zinc-100" />
              <span>{isEnglish ? "Zero Blind Copying" : "Zero Copiat Orbeste"}</span>
            </div>
          </div>
        </div>

        {/* CONTROALE NAVIGARE & CĂUTARE (APPLE SEGMENTED CONTROLS) */}
        <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-white/80 dark:bg-[#121215]/80 p-2 sm:p-2.5 rounded-3xl border border-zinc-200/80 dark:border-white/10 backdrop-blur-xl shadow-xs">
          {/* Segmented Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                activeCategory === "all"
                  ? "bg-zinc-950 text-white dark:bg-amber-400 dark:text-black shadow-sm"
                  : "bg-zinc-100/80 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
              }`}
            >
              {isEnglish ? "All Lessons" : "Toate Lecțiile"} ({LECTII.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveCategory("discrete")}
              className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                activeCategory === "discrete"
                  ? "bg-zinc-950 text-white dark:bg-amber-400 dark:text-black shadow-sm"
                  : "bg-zinc-100/80 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
              }`}
            >
              {isEnglish ? "Discrete & Passive" : "Componente Discrete"}
            </button>

            <button
              type="button"
              onClick={() => setActiveCategory("mcu")}
              className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                activeCategory === "mcu"
                  ? "bg-zinc-950 text-white dark:bg-amber-400 dark:text-black shadow-sm"
                  : "bg-zinc-100/80 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
              }`}
            >
              {isEnglish ? "MCU & IoT" : "Microcontrolere & IoT"}
            </button>

            <button
              type="button"
              onClick={() => setActiveCategory("protocols")}
              className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                activeCategory === "protocols"
                  ? "bg-zinc-950 text-white dark:bg-amber-400 dark:text-black shadow-sm"
                  : "bg-zinc-100/80 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
              }`}
            >
              {isEnglish ? "Protocols & PCB" : "Protocoale & Cablaje"}
            </button>
          </div>

          {/* Search Box Instantaneu */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 dark:text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEnglish ? "Search resistor, SPI, ESP32..." : "Caută rezistor, SPI, ESP32..."}
              className="w-full bg-zinc-100/80 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl pl-10 pr-9 py-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* GRID CARDURI LECTII APPLE-STYLE */}
        {filteredLectii.length === 0 ? (
          <div className="text-center py-20 bg-white/70 dark:bg-[#121215]/70 rounded-3xl border border-zinc-200 dark:border-white/10 p-8 shadow-xs">
            <BookOpen className="w-10 h-10 text-zinc-400 dark:text-zinc-600 mx-auto mb-3" />
            <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
              {isEnglish
                ? "No lessons match your search query."
                : "Nicio lecție nu corespunde căutării tale."}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-bold"
            >
              {isEnglish ? "Reset Filters" : "Resetează Filtrele"}
            </button>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {filteredLectii.map((lectie) => {
              const enData = LESSONS_EN[lectie.slug];
              const title = isEnglish && enData ? enData.title : lectie.titlu;
              const desc = isEnglish && enData ? enData.description : lectie.descriere;
              const categoryLabel = isEnglish ? lectie.categorieEn : lectie.categorie;
              const icon = LECTIE_ICONS[lectie.slug];

              return (
                <motion.div key={lectie.slug} variants={cardSpringVariants}>
                  <Link
                    href={`/learn/${lectie.slug}`}
                    className="group block h-full no-underline"
                  >
                    <div className="relative flex flex-col justify-between h-full rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-7 shadow-xs hover:shadow-md dark:hover:shadow-[0_12px_36px_rgba(0,0,0,0.6)] hover:border-zinc-400/80 dark:hover:border-white/[0.18] transition-all duration-300 overflow-hidden active:scale-[0.98]">
                      {/* Top Specular Line subtil */}
                      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-zinc-200 dark:via-white/[0.15] to-transparent" />

                      <div>
                        {/* Header: Iconita Neagra/Galbena + Badges */}
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div className="w-11 h-11 rounded-2xl bg-zinc-950 dark:bg-[#18181f] text-[#facc15] border border-transparent dark:border-white/10 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
                            {icon}
                          </div>

                          <div className="flex items-center gap-2">
                            {lectie.hasCalculator && (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#facc15]/20 dark:bg-[#facc15]/15 text-amber-950 dark:text-amber-300 border border-[#facc15]/50 dark:border-[#facc15]/30">
                                {isEnglish ? "Interactive" : "Simulator"}
                              </span>
                            )}
                            <BookmarkButton
                              variant="icon"
                              item={{
                                id: `learn-${lectie.slug}`,
                                title: title,
                                category: `Lecție ${categoryLabel}`,
                                url: `/learn/${lectie.slug}`,
                              }}
                            />
                          </div>
                        </div>

                        {/* Categorie Text */}
                        <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5">
                          {categoryLabel}
                        </span>

                        {/* Titlu */}
                        <h2 className="text-base sm:text-lg font-black text-zinc-950 dark:text-zinc-50 group-hover:text-black dark:group-hover:text-amber-400 mb-2 tracking-tight leading-snug transition-colors">
                          {title}
                        </h2>

                        {/* Descriere */}
                        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed mb-6">
                          {desc}
                        </p>
                      </div>

                      {/* Footer Card */}
                      <div className="pt-4 border-t border-zinc-100 dark:border-white/[0.08] flex items-center justify-between gap-2 mt-auto">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 font-mono">
                          <Clock size={13} className="text-zinc-500 dark:text-zinc-400" />
                          <span>
                            {isEnglish
                              ? `${lectie.timpCitire.replace(" min", " min read")}`
                              : `${lectie.timpCitire} lectură`}
                          </span>
                        </div>

                        <div className="inline-flex items-center gap-1 text-xs font-black text-zinc-950 dark:text-zinc-200 group-hover:text-amber-600 dark:group-hover:text-amber-400 group-hover:translate-x-1 transition-all">
                          <span>{isEnglish ? "Open Guide" : "Deschide Ghidul"}</span>
                          <ArrowRight size={14} className="stroke-[3]" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
