"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import Navbar from "@/src/components/Navbar";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import Footer from "@/components/Footer";
import BookmarkButton from "@/components/BookmarkButton";
import {
  BookOpen,
  Clock,
  Calendar,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Zap,
  CheckCircle2,
} from "lucide-react";

// --- ANIMATION VARIANTS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardPopAnim: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.94,
    filter: "blur(6px)",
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
interface LectieIndex {
  slug: string;
  titlu: string;
  descriere: string;
  categorie: string;
  data: string;
  timpCitire: string;
}

const LECTII: LectieIndex[] = [
  {
    slug: "dioda",
    titlu: "Dioda – Supapa de Sens a Curentului",
    descriere:
      "Cea mai simplă supapă electrică dintr-un circuit. Vezi ce face, de ce apare aproape peste tot și cum o recunoști rapid pe orice placă.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min",
  },
  {
    slug: "tranzistor",
    titlu: "Tranzistorul – Robinetul Controlat Electric",
    descriere:
      "Piesa care a schimbat totul: un comutator minuscul, controlat electric, care stă la baza oricărui calculator. Iată cum funcționează, pe scurt.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min",
  },
  {
    slug: "rezistor",
    titlu: "Rezistența Electrică și Divizorul de Tensiune",
    descriere:
      "Cum controlezi câți electroni trec printr-un fir și cum folosești un divizor de tensiune ca să citești în siguranță un senzor cu pinii sensibili ai unui Arduino.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min",
  },
  {
    slug: "condensator",
    titlu: "Condensatorul – Stocarea Energiei Electrice",
    descriere:
      "Componenta care stochează energie și o eliberează exact când ai nevoie. Vezi rolul ei în filtrarea semnalelor și câteva utilizări practice.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "4 min",
  },
  {
    slug: "releu",
    titlu: "Releul – Puntea dintre Semnal Mic și Curent Mare",
    descriere:
      "Cum aprinzi un dispozitiv de 230V folosind un semnal minuscul de la Arduino, în siguranță, cu izolare galvanică între cele două lumi.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "4 min",
  },
  {
    slug: "i2c",
    titlu: "I2C – Protocolul de Comunicare Serială",
    descriere:
      "Protocolul care lasă mai multe module să vorbească pe același fir. Cum funcționează, de ce e atât de popular și cum îl folosești într-un proiect real.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min",
  },
  {
    slug: "regulator",
    titlu: "Regulatorul de Tensiune – Controlul Precis al Energiei",
    descriere:
      "Cum ții o tensiune stabilă indiferent ce se întâmplă în restul circuitului, ca să nu-ți arzi componentele sensibile.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min",
  },
  {
    slug: "senzordht",
    titlu: "Senzorul DHT – Măsurarea Temperaturii și Umidității",
    descriere:
      "Un ghid pe scurt despre senzorul DHT: cum citește temperatura și umiditatea și cum îl integrezi rapid într-un proiect de monitorizare.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "4 min",
  },
  {
    slug: "cablaje",
    titlu: "Cablaj și Conectivitate – Cum să Conectezi Corect Componentele",
    descriere:
      "Cablajul e adesea locul unde apar cele mai multe probleme. Iată cum conectezi corect componentele și cum eviți contactele proaste.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min",
  },
  {
    slug: "microcontroller",
    titlu: "Microcontrolerul – Creierul Proiectelor Tale",
    descriere:
      "Cum funcționează un microcontroler, de ce e esențial în proiectele DIY și cum să-l alegi pe cel potrivit pentru nevoile tale.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "6 min",
  },
  {
    slug: "esp32",
    titlu: "ESP32 – Puterea și Versatilitatea în Proiectele IoT",
    descriere:
      "Descoperă ESP32, un microcontroler puternic cu Wi-Fi și Bluetooth, ideal pentru proiecte IoT și aplicații inteligente.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "6 min",
  },
  {
    slug: "spi",
    titlu: "SPI – Protocolul de Comunicare Serială Rapidă",
    descriere:
      "Cum funcționează protocolul SPI, de ce e preferat pentru viteze mari și cum să-l implementezi în proiectele tale.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min",
  },
];

const LESSONS_EN: Record<string, { title: string; description: string }> = {
  dioda: { title: "The Diode: A One-Way Valve for Current", description: "The simplest electrical valve in a circuit. Learn what it does, why it shows up everywhere, and how to spot one on a board." },
  tranzistor: { title: "The Transistor: An Electrically Controlled Switch", description: "The tiny switch that changed everything and made modern computers possible. Here's how it works, in plain English." },
  rezistor: { title: "Resistance and the Voltage Divider", description: "Learn how resistors limit current and how a voltage divider lets you safely read a sensor with an Arduino's sensitive input pins." },
  condensator: { title: "The Capacitor: Storing Electrical Energy", description: "A component that stores energy and releases it when needed. See how capacitors filter signals and where they're useful in practice." },
  releu: { title: "The Relay: Bridging a Small Signal and a Large Current", description: "Learn how to switch a 230 V device with a tiny Arduino signal, while keeping both sides safely isolated." },
  i2c: { title: "I²C: A Serial Communication Protocol", description: "A protocol that lets several modules share the same two wires. Learn how it works, why it's so popular, and how to use it in a real project." },
  regulator: { title: "The Voltage Regulator: Keeping Power Steady", description: "Learn how to keep voltage stable as the rest of a circuit changes, so sensitive components stay safe." },
  senzordht: { title: "The DHT Sensor: Measuring Temperature and Humidity", description: "A quick guide to DHT sensors: how they measure temperature and humidity, and how to add one to a monitoring project." },
  cablaje: { title: "Wiring and Connectivity: Connecting Components the Right Way", description: "Wiring is where many projects run into trouble. Learn how to connect components properly and avoid unreliable connections." },
  microcontroller: { title: "The Microcontroller: The Brain of Your Project", description: "Learn how microcontrollers work, why they matter in DIY projects, and how to choose one that fits your needs." },
  esp32: { title: "ESP32: Powering Versatile IoT Projects", description: "Meet the ESP32, a capable microcontroller with Wi-Fi and Bluetooth, built for IoT projects and connected devices." },
  spi: { title: "SPI: A High-Speed Serial Communication Protocol", description: "Learn how SPI works, why it's a good fit for high-speed communication, and how to use it in your projects." },
};

// --- STILURI ICONIȚE Dedicated ---
const LECTIE_STYLE: Record<
  string,
  { culoare: string; icon: React.ReactNode }
> = {
  dioda: {
    culoare: "#F59E0B",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h6" />
        <path d="M9 6l8 6-8 6z" />
        <path d="M17 6v12" />
        <path d="M17 12h4" />
      </svg>
    ),
  },
  tranzistor: {
    culoare: "#3B82F6",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h4" />
        <path d="M9 9l6-3" />
        <path d="M9 15l6 3" />
        <path d="M15 6v-3" />
        <path d="M15 18v3" />
      </svg>
    ),
  },
  rezistor: {
    culoare: "#8B5CF6",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h3l2-4 3 8 3-8 3 8 2-4h3" />
      </svg>
    ),
  },
  condensator: {
    culoare: "#10B981",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h7" />
        <path d="M9 5v14" />
        <path d="M15 5v14" />
        <path d="M15 12h7" />
      </svg>
    ),
  },
  releu: {
    culoare: "#EF4444",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="10" rx="2" />
        <path d="M7 12h3" />
        <path d="M10 12l4-3" />
        <path d="M14 12h3" />
      </svg>
    ),
  },
  i2c: {
    culoare: "#6366F1",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="7" r="2.5" />
        <circle cx="18" cy="17" r="2.5" />
        <path d="M8.2 11l7.6-3.3" />
        <path d="M8.2 13l7.6 3.3" />
      </svg>
    ),
  },
  regulator: {
    culoare: "#14B8A6",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15a8 8 0 1116 0" />
        <path d="M12 15l3.5-4.5" />
        <path d="M12 15h.01" />
      </svg>
    ),
  },
  senzordht: {
    culoare: "#EC4899",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13.5V4a2 2 0 114 0v9.5a4 4 0 11-4 0z" />
      </svg>
    ),
  },
  cablaje: {
    culoare: "#64748B",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 2v4" />
        <path d="M15 2v4" />
        <path d="M7 6h10v4a5 5 0 01-10 0V6z" />
        <path d="M12 15v3" />
        <path d="M9 20h6" />
      </svg>
    ),
  },
  microcontroller: {
    culoare: "#F97316",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="12" height="12" rx="1.5" />
        <path d="M9 2v4M12 2v4M15 2v4M9 18v4M12 18v4M15 18v4M2 9h4M2 12h4M2 15h4M18 9h4M18 12h4M18 15h4" />
      </svg>
    ),
  },
  esp32: {
    culoare: "#0EA5E9",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="8" width="10" height="10" rx="1.5" />
        <path d="M6 21v-3M10 21v-3M18 9a3 3 0 010 6" />
        <path d="M18 6a6 6 0 010 12" />
      </svg>
    ),
  },
  spi: {
    culoare: "#A855F7",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h16" />
        <path d="M8 6l-2 3 2 3" />
        <path d="M16 12l2 3-2 3" />
      </svg>
    ),
  },
};

export default function LearnIndex() {
  const t = useTranslations();
  const { locale } = useLocale();
  const isEnglish = locale === "en";
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax & scale effects on scroll
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-[#edeee8] text-zinc-900 font-sans antialiased selection:bg-[#c8f044] selection:text-zinc-950 overflow-x-hidden"
    >
      <Navbar />

      <main className="flex-1 relative pt-4 sm:pt-8 pb-24 px-4 sm:px-6 lg:px-8">
        {/* AMBIENT DYNAMIC GLOWS */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.35, 0.55, 0.35],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-20 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-tr from-amber-200/40 via-[#c8f044]/30 to-emerald-200/30 blur-[130px] rounded-full will-change-transform"
          />
          <div className="absolute top-1/2 -right-20 w-[500px] h-[500px] bg-gradient-to-bl from-sky-200/30 via-indigo-100/20 to-stone-200/40 blur-[140px] rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto space-y-10 sm:space-y-14">
          {/* HERO SECTION PERFECT CENTRAT */}
          <motion.div
            ref={heroRef}
            style={{
              scale: heroScale,
              opacity: heroOpacity,
            }}
            className="relative rounded-[2rem] sm:rounded-[3rem] border border-white/80 bg-white/40 p-8 sm:p-14 lg:p-16 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.03)] text-center flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Top Specular Line */}
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

            {/* WATERMARK ROTATIV DE FUNDAL */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 opacity-5">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              >
                <GraduationCap size={380} strokeWidth={1} />
              </motion.div>
            </div>

            <div className="relative z-10 max-w-3xl space-y-5 sm:space-y-6 flex flex-col items-center">
              {/* BADGE CENTRAT */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 border border-zinc-200/80 shadow-sm backdrop-blur-xl text-zinc-800 text-[11px] sm:text-xs font-bold uppercase tracking-wider"
              >
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c8f044] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a3cc20]"></span>
                </div>
                <BookOpen size={14} className="text-zinc-900" />
                {t("learn.badge", "Ghiduri & Tutoriale Interactive")}
              </motion.div>

              {/* TITLU PRINCIPAL CENTRAT */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-zinc-900 leading-[1.15]"
              >
                {t("learn.title", "Înțelege electronica")} <br />
                <span className="bg-gradient-to-r from-zinc-900 via-amber-800 to-amber-600 bg-clip-text text-transparent">
                  {t("learn.titleAccent", "din spatele proiectelor tale.")}
                </span>
              </motion.h1>

              {/* SUBTITLU */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-zinc-600 text-sm sm:text-lg font-medium leading-relaxed max-w-2xl"
              >
                {t("learn.description", "Explicații clare, pas cu pas, concepute special pentru makeri. Fără teorie inutilă – doar fundamente solide, schematice simple și exemple practice.")}
              </motion.p>

              {/* STATS / FEATURE STRIP CENTRAT */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-semibold text-zinc-700"
              >
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/70 border border-white/90 backdrop-blur-md shadow-sm">
                  <Sparkles size={14} className="text-amber-600" />
                  <span>{t("learn.guides", "12+ Ghiduri Practice")}</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/70 border border-white/90 backdrop-blur-md shadow-sm">
                  <CheckCircle2 size={14} className="text-emerald-600" />
                  <span>{t("learn.concepts", "Concepte Esențiale")}</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#c8f044] border border-[#e1f88a] text-zinc-950 font-bold shadow-sm">
                  <Zap size={14} className="text-zinc-950" />
                  <span>{t("learn.noCopy", "Zero Copiat Orbeste")}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* GRID CARDURI LECTII */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {LECTII.map((lectie) => {
              const stil = LECTIE_STYLE[lectie.slug];

              return (
                <motion.div key={lectie.slug} variants={cardPopAnim}>
                  <Link
                    href={`/learn/${lectie.slug}`}
                    className="group block h-full no-underline"
                  >
                    <motion.div
                      whileHover={{ y: -6, scale: 1.015 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                      className="relative flex flex-col justify-between h-full rounded-[2rem] border border-white/90 bg-white/60 p-6 sm:p-7 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:bg-white/90 hover:border-white transition-colors duration-300 overflow-hidden"
                    >
                      {/* Ambient Accent Glow pe Hover */}
                      <div
                        className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none opacity-20"
                        style={{ backgroundColor: stil?.culoare || "#c8f044" }}
                      />

                      {/* Top Specular Line */}
                      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-100" />

                      <div>
                        {/* Header Card (Icon + Badge) */}
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div
                            className="p-3 sm:p-3.5 rounded-2xl border shadow-sm transition-transform duration-300 group-hover:scale-110"
                            style={{
                              color: stil?.culoare,
                              backgroundColor: `${stil?.culoare}12`,
                              borderColor: `${stil?.culoare}25`,
                            }}
                          >
                            {stil?.icon}
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/80 border border-zinc-200/80 text-zinc-700 backdrop-blur-md shadow-xs">
                              {isEnglish ? "Electronics" : lectie.categorie}
                            </span>
                            <BookmarkButton
                              variant="icon"
                              item={{
                                id: `learn-${lectie.slug}`,
                                title: isEnglish ? LESSONS_EN[lectie.slug]?.title || lectie.titlu : lectie.titlu,
                                category: `${isEnglish ? "Lesson" : "Lecție"} ${isEnglish ? "Electronics" : lectie.categorie}`,
                                url: `/learn/${lectie.slug}`,
                              }}
                            />
                          </div>
                        </div>

                        {/* Titlu */}
                        <h2 className="text-lg sm:text-xl font-extrabold text-zinc-900 group-hover:text-black mb-2.5 leading-snug transition-colors">
                          {isEnglish ? LESSONS_EN[lectie.slug]?.title || lectie.titlu : lectie.titlu}
                        </h2>

                        {/* Descriere */}
                        <p className="text-xs sm:text-sm text-zinc-600 font-normal leading-relaxed mb-6">
                          {isEnglish ? LESSONS_EN[lectie.slug]?.description || lectie.descriere : lectie.descriere}
                        </p>
                      </div>

                      {/* Footer Card: Meta Info + Pill Button */}
                      <div className="pt-4 border-t border-zinc-200/60 flex items-center justify-between gap-2 mt-auto">
                        <div className="flex items-center gap-3 text-[11px] font-semibold text-zinc-600">
                          <span className="flex items-center gap-1">
                            <Calendar size={13} className="text-zinc-600" />
                            {isEnglish ? "July 20, 2026" : lectie.data}
                          </span>
                          <span className="flex items-center gap-1 font-mono">
                            <Clock size={13} className="text-zinc-600" />
                            {isEnglish ? `${lectie.timpCitire.replace(" min", " min read")}` : lectie.timpCitire}
                          </span>
                        </div>

                        {/* Action Arrow Badge */}
                        <div className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center group-hover:bg-[#c8f044] group-hover:text-zinc-950 transition-all duration-300 shadow-sm">
                          <ArrowRight
                            size={15}
                            className="group-hover:translate-x-0.5 transition-transform"
                          />
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </main>

      {/* FOOTER GLOBAL DIN COMPONENTS */}
      <Footer />
    </div>
  );
}
