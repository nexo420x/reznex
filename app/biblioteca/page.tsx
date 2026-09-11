"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Search,
  Sparkles,
  Zap,
  FolderPlus,
  UserPlus,
  FileCheck2,
  Bot,
  MessageSquare,
  ShieldCheck,
  Radio,
  Cpu,
  Lock,
  LucideIcon,
  AlertTriangle,
  QrCode,
  Table,
  ArrowRight,
  Send,
  Home,
  CheckCircle2,
  Mail,
  Smile,
  ShieldAlert,
  Home as HomeIcon,
  Gift,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații (Stilul Reznex) ──────────────────────────────────────────────

const premiumScrollReveal: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

const staggerCascade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const cardPopAnim: Variants = {
  hidden: { opacity: 0, y: 25, scale: 0.95, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 140, damping: 16 },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0.4, y: 20 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 220, damping: 16, delay: customDelay },
  }),
};

// ─── Overlay Indicator RezAI (Animație Săgeată & Text cu SVG Custom) ────────

interface OverlayProps {
  isVisible: boolean;
  onComplete: () => void;
}

function RezAIPointerOverlay({ isVisible, onComplete }: OverlayProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onComplete();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 pointer-events-none z-[100] overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/15 backdrop-blur-[1px]" />

          {/* Săgeată curbată stilizată */}
          <svg className="w-full h-full absolute inset-0">
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <motion.path
              d="M 50% 70% Q 75% 85%, calc(100% - 90px) calc(100% - 50px)"
              fill="none"
              stroke="#facc15"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="8 8"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </svg>

          {/* Badge „AICI! :)” */}
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
            className="absolute bottom-16 right-6 sm:right-10 flex flex-col items-center select-none"
          >
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
              className="bg-zinc-950 text-white font-black text-sm sm:text-lg px-5 py-2.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-zinc-800 flex items-center gap-2.5"
            >
              <span className="text-[#facc15]">AICI! :)</span>
              
              <div className="p-1 rounded-lg bg-[#facc15] text-black flex items-center justify-center shadow-[0_0_10px_rgba(250,204,21,0.5)]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-black stroke-[3]"
                >
                  <path
                    d="M7 10L12 15L17 10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 4V15"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Fundal cu logo-nobg.png Rotativ ───────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], scale: [1, 1.03, 1] }}
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: "linear" },
          scale: { duration: 15, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[700px] h-[700px] sm:w-[950px] sm:h-[950px] relative opacity-[0.04] flex items-center justify-center"
      >
        <Image
          src="/logo-nobg.png"
          alt="Reznex Logo Background"
          width={900}
          height={900}
          priority
          className="w-full h-full object-contain"
        />
      </motion.div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#facc15]/10 blur-[160px] rounded-full" />
    </div>
  );
}

// ─── Badge Sticlă Plutitor ────────────────────────────────────────────────

interface GlassBadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "yellow" | "glass" | "dark";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
}

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "dark",
  rotateDeg = 0,
  delay = 0,
  floatDuration = 5,
}: GlassBadgeProps) {
  const bgStyles = {
    yellow: "bg-[#facc15] text-black font-extrabold shadow-[0_10px_30px_rgba(250,204,21,0.35)] border border-[#fde047]",
    glass: "bg-white/90 backdrop-blur-xl text-zinc-950 font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-white",
    dark: "bg-zinc-950 text-white font-extrabold shadow-[0_12px_35px_rgba(0,0,0,0.4)] border border-zinc-800",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none ${className}`}
    >
      <motion.div
        animate={{
          y: [-5, 5, -5],
          rotate: [rotateDeg, rotateDeg + 2, rotateDeg - 1, rotateDeg],
        }}
        transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut", delay: delay * 0.2 }}
        whileHover={{ scale: 1.08, rotate: 0 }}
        className={`px-3.5 py-2 rounded-full text-xs flex items-center gap-2 transition-shadow duration-300 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Structură Date Funcționalități Reznex ───────────────────────────────

export interface FeatureItem {
  id: string;
  title: string;
  category: "proiecte" | "portofoliu" | "ai" | "comunitate" | "securitate" | "invitatii" | "memes" | "cybersecurity" | "smarthome";
  categoryLabel: string;
  description: string;
  featuresList: string[];
  tag: string;
  icon: LucideIcon;
  actions?: { label: string; href: string; primary?: boolean }[];
  isAiCard?: boolean;
}

export const REZNEX_FEATURES: FeatureItem[] = [
  {
    id: "1",
    title: "Publicare Proiecte Tech & Hardware",
    category: "proiecte",
    categoryLabel: "Creație & Documentație",
    description: "Orice utilizator își poate posta proiectele proprii pe platformă cu documentație tehnică completă, optimizată SEO cu URL-uri prietenoase (ex: 'statie-meteo-arduino').",
    featuresList: [
      "Titlu, descriere detaliată, imagini și cod sursă",
      "Cost aproximativ al materialelor și componentelor",
      "Tabel integrat pentru pinout și conexiuni între piese",
      "Atașare fișiere/arhive (ZIP, RAR) necesare construirii",
      "Linkuri utile și diagrame ale schemei electrice",
    ],
    tag: "Open Knowledge",
    icon: FolderPlus,
    actions: [
      { label: "Vezi Proiecte", href: "/projects", primary: true },
    ],
  },
  {
    id: "2",
    title: "Generare Portofoliu PDF Securizat",
    category: "portofoliu",
    categoryLabel: "Portofoliu Digital",
    description: "Îți poți genera gratuit și nelimitat propriul portofoliu profesional în format PDF, care sintetizează toată activitatea și proiectele publicate de tine pe Reznex.",
    featuresList: [
      "Securizat cu o serie și ID unic de identificare",
      "Cod QR generat automat pe document pentru scanare",
      "Numele titularului trecut direct pe fișier",
      "Pagină dedicată de verificare a autenticității (reznex.ro/verify)",
    ],
    tag: "Gratuit & Unic",
    icon: FileCheck2,
    actions: [
      { label: "Generează Portofoliu", href: "/portofoliu", primary: true },
      { label: "Verifică PDF", href: "/verify", primary: false },
    ],
  },
  {
    id: "3",
    title: "Asistent AI Dedicat (RezAI)",
    category: "ai",
    categoryLabel: "Inteligență Artificială",
    description: "Asistentul AI este specializat pe domeniile principale Reznex și pe utilizarea platformei. Oferă suport tehnic avansat și îndrumare directă către paginile de pe site.",
    featuresList: [
      "Suport specializat pe Electronică, Radio și Cybersecurity",
      "Ajutor la scrierea de cod și depanarea circuitelor",
      "Îndrumare directă către paginile și resursele din Reznex",
      "Filtru nativ: nu oferă suport pentru acțiuni ilegale",
    ],
    tag: "AI Assistant",
    icon: Bot,
    isAiCard: true,
  },
  {
    id: "4",
    title: "Hub de Memes Tech & Hardware",
    category: "memes",
    categoryLabel: "Divertism Tech",
    description: "Zona dedicată comunității unde utilizatorii pot încărca și explora meme-uri din domeniile electronică, IT, radioamatorism, bug-uri și cibernetică.",
    featuresList: [
      "Upload rapid de imagini amuzante din tech & inginerie",
      "Categorisire pe domenii: Hardware, Code, Radio & Cyber",
      "Sistem de votare (upvote) pentru cele mai bune glume",
      "Moderare activă pentru păstrarea unui climat prietenos",
    ],
    tag: "Fun & Community",
    icon: Smile,
    actions: [
      { label: "Vezi Memes", href: "/memes", primary: true },
    ],
  },
  {
    id: "5",
    title: "Ghiduri & Curs RFID / Cybersecurity",
    category: "cybersecurity",
    categoryLabel: "Securitate Cibernetică",
    description: "Modul educațional cu lecții punctuale și aplicabile privind analiza de securitate, protocoalele radio, RFID/NFC. La finalizarea cursului primești diploma PDF și un cadou surpriză!",
    featuresList: [
      "Lecții structurate fără jargon inutil (RFID, NFC, Radio)",
      "Analiză pe cazuri reale (RFID, Keyless, Plăți NFC)",
      "Diplomă simbolică de absolvire generată automat în PDF",
      "Cadou exclusiv din partea Reznex oferit la finalul cursului",
    ],
    tag: "Applied Security & Cadou",
    icon: ShieldAlert,
    actions: [
      { label: "Explorează Cursul", href: "/cybersecurity", primary: true },
    ],
  },
  {
    id: "6",
    title: "Automatizări & Ghid Smart Home",
    category: "smarthome",
    categoryLabel: "IoT & Automatizare",
    description: "Ghid practic și proiecte pas cu pas pentru automatizarea casei cu senzori, protocoale locale (Zigbee, MQTT) și microcontrollere. La final ai un cadou din partea Reznex!",
    featuresList: [
      "Ghiduri de configurare Home Assistant și ESPHome",
      "Senzori DIY de prezență, temperatură și consum electric",
      "Automatizări inteligente fără dependență de cloud-uri externe",
      "Cadou surpriză exclusiv din partea Reznex la finalul ghidului",
    ],
    tag: "IoT & Bonus",
    icon: HomeIcon,
    actions: [
      { label: "Ghid Smart Home", href: "/smarthome", primary: true },
    ],
  },
  {
    id: "7",
    title: "Sistem de Apreciere, Comentarii & Raportare",
    category: "comunitate",
    categoryLabel: "Social & Feedback",
    description: "Comunitatea interacționează direct pe fiecare proiect în parte prin opțiuni de feedback și apreciere dedicată.",
    featuresList: [
      "Comentarii individuale la fiecare proiect publicat",
      "Sistem de apreciere (like-uri) pentru comentarii și proiecte",
      "Formular de raportare rapidă direct pe pagina proiectului",
      "Moderare și verificare în caz de anomalii sau probleme",
    ],
    tag: "Interactive",
    icon: MessageSquare,
    actions: [
      { label: "Explorează Proiecte", href: "/projects", primary: false },
    ],
  },
  {
    id: "8",
    title: "Scanner Automat de Malware & Fișiere",
    category: "securitate",
    categoryLabel: "Protecție Platformă",
    description: "Fiecare fișier, imagine sau arhivă încărcată pe platformă trece printr-un proces automat de verificare a securității înainte de publicare.",
    featuresList: [
      "Scanare automată de viruși la adăugarea și editarea proiectelor",
      "Prevenirea răspândirii conținutului malițios pe site",
      "Notificare instantă dacă fișierele conțin amenințări",
    ],
    tag: "Anti-Malware",
    icon: ShieldCheck,
  },
  {
    id: "9",
    title: "Sistem de Invitații pentru Prieteni",
    category: "invitatii",
    categoryLabel: "Access & Limite",
    description: "Utilizatorii autentificați pe Reznex pot trimite invitații prietenilor pentru a se alătura comunității.",
    featuresList: [
      "Limită fixă de 5 invitații pe zi per utilizator",
      "Măsură anti-spam creată pentru prevenirea abuzurilor",
      "Trimitere rapidă direct din contul de utilizator",
    ],
    tag: "Community Growth",
    icon: UserPlus,
    actions: [
      { label: "Trimite Invitație", href: "/invite", primary: true },
    ],
  },
];

interface TabConfig {
  id: string;
  label: string;
  icon: LucideIcon;
}

const TABS: TabConfig[] = [
  { id: "all", label: "Toate Funcțiile", icon: Zap },
  { id: "proiecte", label: "Publicare Proiecte", icon: FolderPlus },
  { id: "cybersecurity", label: "Cybersecurity & RFID", icon: ShieldAlert },
  { id: "smarthome", label: "Smart Home", icon: HomeIcon },
  { id: "memes", label: "Memes Tech", icon: Smile },
  { id: "portofoliu", label: "Portofoliu PDF", icon: FileCheck2 },
  { id: "ai", label: "Asistent RezAI", icon: Bot },
  { id: "comunitate", label: "Comunitate", icon: MessageSquare },
  { id: "securitate", label: "Scanner Malware", icon: ShieldCheck },
];

// ─── Componentă Card Funcționalitate ───────────────────────────────────────

function FeatureCard({ item, onShowAiPointer }: { item: FeatureItem; onShowAiPointer: () => void }) {
  const Icon = item.icon;

  return (
    <motion.div variants={cardPopAnim}>
      <div className="rounded-3xl bg-white/90 backdrop-blur-xl border border-zinc-200/80 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:shadow-xl hover:border-zinc-400 transition-all duration-300 relative overflow-hidden h-full">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
              {item.categoryLabel}
            </span>

            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 bg-zinc-100 px-2.5 py-1 rounded-md">
              {item.tag}
            </span>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-2xl bg-zinc-950 text-[#facc15] border border-zinc-800 shrink-0">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-base sm:text-lg font-black text-zinc-950 leading-snug">
              {item.title}
            </h3>
          </div>

          <p className="text-xs text-zinc-500 font-semibold leading-relaxed">
            {item.description}
          </p>

          <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2 border border-zinc-800 shadow-xs relative overflow-hidden">
            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-[#facc15] tracking-wider">
              <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>Ce include mai exact:</span>
            </div>

            <ul className="space-y-1.5 pt-1">
              {item.featuresList.map((feat, idx) => (
                <li key={idx} className="text-xs font-semibold text-zinc-300 flex items-start gap-2 leading-tight">
                  <span className="text-[#facc15] font-bold">›</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Butonul Jucăuș pentru RezAI */}
        {item.isAiCard && (
          <div className="pt-4 mt-4 border-t border-zinc-100">
            <button
              onClick={onShowAiPointer}
              className="group relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-zinc-900 to-black text-white text-xs font-black border border-zinc-800 hover:border-[#facc15] hover:shadow-[0_0_15px_rgba(250,204,21,0.3)] transition-all duration-300 cursor-pointer active:scale-95"
            >
              <span className="text-zinc-300 group-hover:text-white transition-colors">
                Vrei să vezi unde e? 
              </span>
              <span className="text-[#facc15] underline underline-offset-2 font-black tracking-wide">
                Apasă aici
              </span>
            </button>
          </div>
        )}

        {/* Action Buttons if defined */}
        {item.actions && item.actions.length > 0 && (
          <div className="pt-4 mt-4 border-t border-zinc-100 flex flex-wrap gap-2">
            {item.actions.map((act, idx) => (
              <Link
                key={idx}
                href={act.href}
                className={`text-xs font-black px-4 py-2 rounded-xl transition-all inline-flex items-center gap-1.5 ${
                  act.primary
                    ? "bg-zinc-950 text-white hover:bg-zinc-800 shadow-xs"
                    : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 border border-zinc-200/80"
                }`}
              >
                <span>{act.label}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Pagina Principală Biblioteca / Funcționalități Reznex ────────────────

export default function BibliotecaPage() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAIPointer, setShowAIPointer] = useState(false);

  const filteredFeatures = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return REZNEX_FEATURES.filter((item) => {
      const matchesTab = activeTab === "all" || item.category === activeTab;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.featuresList.some((feat) => feat.toLowerCase().includes(q));
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        
        {/* HERO SECTION */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={premiumScrollReveal}
          className="text-center flex flex-col items-center relative mb-12"
        >
          <ScatteredGlassBadge
            variant="yellow"
            className="-top-4 -left-2 sm:left-12 hidden sm:flex"
            rotateDeg={-4}
            delay={0.1}
          >
            <Cpu size={14} /> Electronică & Hardware
          </ScatteredGlassBadge>

          <ScatteredGlassBadge
            variant="dark"
            className="-top-4 -right-2 sm:right-12 hidden sm:flex"
            rotateDeg={4}
            delay={0.2}
          >
            <Lock size={14} className="text-[#facc15]" /> Cybersecurity & Radio
          </ScatteredGlassBadge>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950 text-white text-[11px] font-black uppercase tracking-widest mb-6 shadow-xs">
            <Sparkles size={13} className="text-[#facc15]" />
            <span>Capabilități Platformă</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-zinc-950 leading-[1.05] mb-4 max-w-4xl">
            Ce poți face pe Reznex. <br />
            Toate funcționalitățile{" "}
            <span className="bg-zinc-950 text-white px-4 py-0.5 rounded-2xl inline-block -rotate-1 border border-zinc-800 shadow-md">
              într-un singur loc.
            </span>
          </h1>

          <p className="text-sm sm:text-base font-extrabold text-zinc-500 max-w-xl leading-relaxed mb-8">
            Platformă dedicată pasiunii pentru tehnologie. Sintetizăm tot ce poți construi, publica, genera și învăța pe Reznex.
          </p>

          <div className="w-full max-w-md relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              aria-label="Caută o funcționalitate"
              placeholder="Caută o funcție (ex: Cybersecurity, RFID, Cadou, Memes)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white/90 backdrop-blur-md border border-zinc-200 text-xs sm:text-sm font-semibold text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 shadow-xs transition-all"
            />
          </div>
        </motion.section>

        {/* CELE 3 RAMURI PRINCIPALE */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="max-w-4xl mx-auto mb-12 rounded-3xl bg-zinc-950 text-white p-6 sm:p-8 border border-zinc-800 shadow-xl"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-black uppercase text-[#facc15] tracking-widest">Domenii de Activitate</span>
              <h3 className="text-xl font-black text-white">Cele 3 Ramuri Principale Reznex</h3>
              <p className="text-xs text-zinc-400 font-semibold max-w-md">
                Materiale explicative făcute fără jargon tehnic, accesibile oricui dorește să învețe sau să construiască.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs font-black text-white">
                <Cpu className="h-4 w-4 text-[#facc15]" />
                <span>Electronică</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs font-black text-white">
                <Radio className="h-4 w-4 text-[#facc15]" />
                <span>Radio & Radioamatorism</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs font-black text-white">
                <Lock className="h-4 w-4 text-[#facc15]" />
                <span>Cybersecurity</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* TAB-URI DE FILTRARE (FULL WIDTH + SCROLL CURAT FIXAT) */}
        <div className="w-full max-w-full overflow-x-auto pb-4 mb-8 pt-2 scrollbar-thin scrollbar-thumb-zinc-300 scrollbar-track-transparent">
          <div className="flex items-center justify-start sm:justify-center gap-2 min-w-max px-4">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-black transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? "bg-zinc-950 text-white shadow-md scale-105"
                      : "bg-white/90 border border-zinc-200/90 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 shadow-xs"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? "text-[#facc15]" : "text-zinc-500"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* GRID FUNCȚIONALITĂȚI */}
        <motion.div
          variants={staggerCascade}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredFeatures.map((item) => (
            <FeatureCard
              key={item.id}
              item={item}
              onShowAiPointer={() => setShowAIPointer(true)}
            />
          ))}
        </motion.div>

        {/* MESAJ FĂRĂ REZULTATE */}
        {filteredFeatures.length === 0 && (
          <div className="text-center py-16 space-y-3">
            <p className="text-sm font-bold text-zinc-500">Nu am găsit nicio funcționalitate conform căutării.</p>
            <button
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="text-xs font-black text-zinc-950 underline cursor-pointer"
            >
              Resetează filtrele
            </button>
          </div>
        )}

        {/* DETALII SECUNDARE & REZUMAT PLATFORMĂ */}
        <section className="mt-20 border-t border-zinc-200/80 pt-12 space-y-8">
          <div className="rounded-3xl bg-zinc-950 text-white p-6 sm:p-8 border border-zinc-800 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#facc15] text-black">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-black tracking-tight">Sinteză Ecosistem Reznex</h3>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 font-medium leading-relaxed">
              Toate opțiunile de pe Reznex sunt dezvoltate pentru a oferi o experiență sigură, clară și utilă, facilitând crearea de proiecte reale, învățarea continuă și conectarea comunității tech.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-medium">
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-2">
                <div className="flex items-center gap-2 text-[#facc15] font-extrabold text-sm">
                  <Table className="h-4 w-4" />
                  <span>Replicare Proiecte</span>
                </div>
                <p className="text-zinc-400 leading-relaxed">Fiecare proiect include scheme de conectare, pinout între componente și arhive descărcabile pentru construcție ușoară.</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-2">
                <div className="flex items-center gap-2 text-[#facc15] font-extrabold text-sm">
                  <ShieldAlert className="h-4 w-4" />
                  <span>Curs RFID & Cadou</span>
                </div>
                <p className="text-zinc-400 leading-relaxed">Module practice de securitate radio și RFID. La finalul cursului primești diploma PDF și un cadou surpriză Reznex!</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-2">
                <div className="flex items-center gap-2 text-[#facc15] font-extrabold text-sm">
                  <HomeIcon className="h-4 w-4" />
                  <span>Smart Home & Cadou</span>
                </div>
                <p className="text-zinc-400 leading-relaxed">Ghiduri pas cu pas de automatizare cu senzori și microcontrollere plus un cadou surpriză exclusiv Reznex.</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 space-y-2">
                <div className="flex items-center gap-2 text-[#facc15] font-extrabold text-sm">
                  <Smile className="h-4 w-4" />
                  <span>Comunitate & Memes</span>
                </div>
                <p className="text-zinc-400 leading-relaxed">Spațiu interactiv pentru partajarea de glume tech, comentarii, sistem de rating și invitații pentru prieteni.</p>
              </div>
            </div>
          </div>

          {/* BLOC CADOU CURS RFID BANNER */}
          <div className="rounded-3xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-amber-700 tracking-widest bg-amber-500/20 px-3 py-1 rounded-full mb-1">
                <Gift className="h-3.5 w-3.5" />
                <span>Cadou Exclusiv Reznex</span>
              </div>
              <h4 className="text-lg font-black text-zinc-950">Ai finalizat cursul RFID / Cybersecurity?</h4>
              <p className="text-xs text-zinc-600 font-semibold max-w-lg">
                La finalizarea celor 9 lecții aplicate îți poți genera diploma PDF oficială și primești un cadou special pregătit din partea echipei Reznex!
              </p>
            </div>

            <Link
              href="/rfid"
              className="px-6 py-3 rounded-2xl bg-zinc-950 text-white text-xs font-black hover:bg-zinc-800 transition-all shadow-md shrink-0 inline-flex items-center gap-2"
            >
              <Gift className="h-4 w-4 text-[#facc15]" />
              <span>Deschide Cursul & Cadoul</span>
            </Link>
          </div>

          {/* BLOC SUGESTII / CONTACT */}
          <div className="rounded-3xl bg-white border border-zinc-200/80 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-[#facc15] tracking-widest bg-zinc-950 px-3 py-1 rounded-full mb-1">
                <Mail className="h-3.5 w-3.5" />
                <span>Feedback & Sugestii</span>
              </div>
              <h4 className="text-lg font-black text-zinc-950">Ai o idee sau o sugestie de îmbunătățire?</h4>
              <p className="text-xs text-zinc-500 font-semibold max-w-lg">
                Dacă vrei să vezi o funcționalitate nouă sau ai o propunere pentru Reznex, trimite-mi direct un mesaj.
              </p>
            </div>

            <Link
              href="/contact"
              className="px-6 py-3 rounded-2xl bg-zinc-950 text-white text-xs font-black hover:bg-zinc-800 transition-all shadow-md shrink-0 inline-flex items-center gap-2"
            >
              <Send className="h-4 w-4 text-[#facc15]" />
              <span>Trimite o Sugestie</span>
            </Link>
          </div>

          {/* BLOC FINAL PRIETENOS - EXPLOREAZĂ PLATFORMA */}
          <div className="rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black text-white p-8 sm:p-10 border border-zinc-800 shadow-2xl text-center space-y-6 relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#facc15]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-3 max-w-2xl mx-auto relative z-10">
              <span className="text-xs font-black uppercase tracking-widest bg-zinc-800/80 text-[#facc15] px-4 py-1.5 rounded-full border border-zinc-700/50 inline-block">
                Ai Înțeles Cum Funcționează?
              </span>

              <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                E timpul să treci la treabă. Explorează Reznex!
              </h3>

              <p className="text-xs sm:text-sm text-zinc-400 font-medium leading-relaxed">
                Verifică ultimele proiecte publicate, râzi de meme-urile tech, citește ghidurile de cybersecurity sau generează-ți propriul portofoliu de activitate.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 relative z-10 pt-2">
              <Link
                href="/"
                className="px-8 py-3.5 rounded-2xl bg-[#facc15] text-black text-xs font-black hover:bg-[#fde047] transition-all shadow-lg hover:scale-105 inline-flex items-center gap-2"
              >
                <Home className="h-4 w-4" />
                <span>Mergi la Homepage</span>
              </Link>

              <Link
                href="/projects"
                className="px-8 py-3.5 rounded-2xl bg-zinc-800 text-white text-xs font-black hover:bg-zinc-700 transition-all border border-zinc-700 inline-flex items-center gap-2"
              >
                <CheckCircle2 className="h-4 w-4 text-[#facc15]" />
                <span>Explorează Proiectele</span>
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
      <DiscordModal />

      {/* OVERLAY INDICATOR REZAI CU SVG CUSTOM */}
      <RezAIPointerOverlay
        isVisible={showAIPointer}
        onComplete={() => setShowAIPointer(false)}
      />
    </div>
  );
}