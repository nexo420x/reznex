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
import { useAuth } from "@/context/AuthContext";
import { useTranslations } from "@/context/LocaleContext";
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
  LogIn,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Componente SVG Premium Custom ─────────────────────────────────────────

const NewsletterCustomSvgIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="3" y="5" width="18" height="14" rx="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3 7L12 13L21 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 2L10 9H14L11 16" stroke="#facc15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AntennaCustomSvgIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M7 6L12 2L17 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 10L12 4L19 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
    <path d="M4 14A10 10 0 0 1 20 14" stroke="#facc15" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M7 17A6 6 0 0 1 17 17" stroke="#facc15" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="12" cy="21" r="2" fill="currentColor" />
  </svg>
);

const SuggestionsCustomSvgIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M9 21H15M10 24H14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12 2A7 7 0 0 0 5 9C5 11.38 6.19 13.47 8 14.74V17C8 17.55 8.45 18 9 18H15C15.55 18 16 17.55 16 17V14.74C17.81 13.47 19 11.38 19 9A7 7 0 0 0 12 2Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 6V9M12 9L10 11M12 9L14 11" stroke="#facc15" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const DynamicIslandIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="2" y="7" width="20" height="10" rx="5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
    <rect x="3.5" y="8.5" width="17" height="7" rx="3.5" fill="currentColor" />
    <circle cx="17.5" cy="12" r="1.5" fill="#1e1b4b" stroke="#3b82f6" strokeWidth="0.6" />
    <circle cx="17.7" cy="11.8" r="0.5" fill="#60a5fa" />
    <circle cx="7" cy="12" r="1" fill="#facc15" />
  </svg>
);

const PasskeyIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12 2C8.13 2 5 5.13 5 9C5 12.38 7.4 15.2 10.6 15.85V19H13.4V16.85M13.4 16.85C13.9 16.7 14.4 16.5 14.85 16.23M13.4 16.85L13.4 22H16.2V19.5H18V16.85" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="8.5" r="2.5" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M7.5 12C8.5 13.2 10.1 14 12 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const BadgesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
    <circle cx="12" cy="11" r="3" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M9 19L7 22L12 20L17 22L15 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const GithubLoginIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017C2 16.444 4.867 20.203 8.84 21.528C9.34 21.62 9.52 21.312 9.52 21.045C9.52 20.804 9.51 20.009 9.505 19.162C6.726 19.766 6.14 17.96 6.14 17.96C5.685 16.806 5.03 16.5 5.03 16.5C4.122 15.879 5.1 15.891 5.1 15.891C6.104 15.961 6.633 16.92 6.633 16.92C7.525 18.448 8.97 18.007 9.54 17.751C9.63 17.104 9.888 16.662 10.173 16.412C7.955 16.16 5.623 15.302 5.623 11.474C5.623 10.383 6.013 9.49 6.653 8.79C6.55 8.537 6.208 7.518 6.75 6.148C6.75 6.148 7.588 5.88 9.496 7.17C10.292 6.948 11.147 6.838 12 6.834C12.853 6.838 13.708 6.948 14.505 7.17C16.411 5.88 17.247 6.148 17.247 6.148C17.791 7.518 17.449 8.537 17.347 8.79C17.989 9.49 18.376 10.383 18.376 11.474C18.376 15.313 16.04 16.157 13.815 16.404C14.173 16.713 14.492 17.326 14.492 18.263C14.492 19.601 14.48 20.681 14.48 21.045C14.48 21.315 14.658 21.625 15.167 21.526C19.137 20.198 22 16.442 22 12.017C22 6.484 17.522 2 12 2Z" fill="currentColor"/>
  </svg>
);

const SaveBookmarkIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 6V14M8 10H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const AppInstallIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="5" y="2" width="14" height="20" rx="3" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M12 18H12.01" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M12 6V13M12 13L9.5 10.5M12 13L14.5 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PublicProfileIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    <circle cx="18" cy="6" r="3" fill="#facc15" stroke="currentColor" strokeWidth="1"/>
    <path d="M17 6L19 6" stroke="#000" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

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

// ─── Overlay Indicator RezAI ───────────────────────────────────────────────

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
  category: "proiecte" | "portofoliu" | "ai" | "comunitate" | "securitate" | "invitatii" | "memes" | "cybersecurity" | "smarthome" | "badge" | "passkey" | "github" | "bookmarks" | "app" | "dynamic" | "profile" | "antene" | "newsletter" | "sugestii";
  categoryLabel: string;
  description: string;
  featuresList: string[];
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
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
    id: "17",
    title: "Publicare Antene & Sisteme RF (/antene)",
    category: "antene",
    categoryLabel: "Radioamatorism & Antene DIY",
    description: "Pagină dedicată (/antene) unde pasionații de radiofrecvență și radioamatori își pot publica, documenta și distribui antenele create (Dipol, Yagi, Moxon, MagLoop), schemele și fișierele de simulare MMANA-GAL.",
    featuresList: [
      "Publicare de antene cu specificații SWR, câștig dBi și banda de frecvență",
      "Calculatoare de antene integrate direct pe platformă (/radio/calculator-antene)",
      "Atașare fișiere de simulare, dimensiuni ale elementelor și fotografii HD",
      "Filtrare pe benzi HF, VHF, UHF, LoRa, Sateliți și Repetoare",
    ],
    tag: "Antene & Radiofrecvență",
    icon: AntennaCustomSvgIcon,
    actions: [
      { label: "Explorează Antenele", href: "/antene", primary: true },
      { label: "Postează o Antenă", href: "/antene?action=new", primary: false },
    ],
  },
  {
    id: "18",
    title: "Reznex Newsletter (Double Opt-In & 0% Spam)",
    category: "newsletter",
    categoryLabel: "Comunicare & Update-uri Tehnice",
    description: "Sistem premium de abonare la newsletter-ul tehnic Reznex. Primești direct în inbox cele mai noi proiecte hardware, ghiduri RF & cybersecurity, fără spam (100% Double Opt-In, 0% Spam).",
    featuresList: [
      "Abonare Double Opt-In cu confirmare securizată pe mail",
      "Autocompletare automată din contul tău Reznex",
      "Dezabonare 1-Click în orice moment direct pe pagină dedicată",
      "Design luminos, bold și premium cu livrabilitate maximă",
    ],
    tag: "Double Opt-In & 0% Spam",
    icon: NewsletterCustomSvgIcon,
    actions: [
      { label: "Abonează-te din Cont", href: "/account", primary: true },
    ],
  },
  {
    id: "19",
    title: "Platformă de Sugestii & Feedback (/sugestii)",
    category: "sugestii",
    categoryLabel: "Feedback Community",
    description: "Pagină dedicată (/sugestii) unde poți trimite direct sugestii de îmbunătățire, idei pentru calculatoare RF noi sau ghiduri tehnice pe care dorești să le vezi pe Reznex.",
    featuresList: [
      "Formular rapid de trimitere idei și feedback pentru echipa Reznex",
      "Votare și prioritizare directă din partea comunității",
      "Badge 'NOU 💡' în Navbar pentru acces facil",
    ],
    tag: "Feedback & Propuneri",
    icon: SuggestionsCustomSvgIcon,
    actions: [
      { label: "Trimite O Sugestie", href: "/sugestii", primary: true },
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
  {
    id: "10",
    title: "Sistem de Insigne & Achievements",
    category: "badge",
    categoryLabel: "Gamification & Cont",
    description: "Utilizatorii primesc insigne și badge-uri speciale în funcție de activitatea lor pe Reznex, cum ar fi proiecte publicate, lecții parcurse sau implicare în comunitate.",
    featuresList: [
      "Insigne afișate permanent în pagina contului",
      "Vizibile pe profilul public dacă este activat",
      "Deblocare automată pe măsură ce progresezi în ecosistem",
      "Diferite niveluri de raritate și realizări speciale",
    ],
    tag: "Achievements",
    icon: BadgesIcon,
    actions: [
      { label: "Vezi Contul", href: "/account", primary: true },
    ],
  },
  {
    id: "11",
    title: "Autentificare Rapidă prin Passkey",
    category: "passkey",
    categoryLabel: "Securitate Avansată",
    description: "Reznex integrează tehnologia Passkey pentru o logare extrem de sigură, fără parole greu de ținut minte, prin biometrie sau securitate nativă.",
    featuresList: [
      "Suport complet pentru Windows Hello",
      "Autentificare rapidă cu Apple Face ID și Touch ID",
      "Compatibilitate nativă pe Android și chei fizice de securitate",
      "Protecție maximă împotriva atacurilor de tip Phishing",
    ],
    tag: "Passwordless",
    icon: PasskeyIcon,
    actions: [
      { label: "Setează Passkey", href: "/account", primary: true },
    ],
  },
  {
    id: "12",
    title: "Autentificare Simplificată cu GitHub",
    category: "github",
    categoryLabel: "Acces Facil",
    description: "Accesul pe Reznex este acum mai rapid și facil ca niciodată prin integrarea opțiunii de autentificare directă cu contul tău de GitHub.",
    featuresList: [
      "Autentificare la un singur click fără creare manuală de cont",
      "Sincronizare rapidă a datelor de profil de pe GitHub",
      "Acces instantaneu la proiecte, cursuri și instrumente",
    ],
    tag: "OAuth Login",
    icon: GithubLoginIcon,
    actions: [
      { label: "Autentificare", href: "/account", primary: true },
    ],
  },
  {
    id: "13",
    title: "Salvare Resurse & Lecții Favorite",
    category: "bookmarks",
    categoryLabel: "Organizare Personală",
    description: "Orice lecție, ghid sau modul de pe Reznex poate fi salvat rapid apăsând pe steluta aflată în dreptul fiecărui modul de învățare.",
    featuresList: [
      "Salvare la un singur click direct prin butonul steluță",
      "Toate resursele salvate sunt centralizate în contul tău",
      "Acces rapid oricând la materialele de interes personal",
    ],
    tag: "Bookmarks",
    icon: SaveBookmarkIcon,
    actions: [
      { label: "Lecții Salvate", href: "/account", primary: true },
    ],
  },
  {
    id: "14",
    title: "Aplicația Reznex pe Ecranul Principal",
    category: "app",
    categoryLabel: "PWA & Mobil",
    description: "Instalează platforma Reznex direct pe ecranul de pornire al telefonului sau PC-ului. Optiunea se găsește în subsolul paginii principale (ruta /).",
    featuresList: [
      "Platforma detectează automat tipul de dispozitiv folosit",
      "Afișează instructiuni clare de instalare specifice (iOS, Android, PC)",
      "Experiență similară cu o aplicație nativă, fără reclame",
    ],
    tag: "Mobile App",
    icon: AppInstallIcon,
    actions: [
      { label: "Instalează din Homepage", href: "/", primary: true },
    ],
  },
  {
    id: "15",
    title: "Animații Interactive Dynamic Island",
    category: "dynamic",
    categoryLabel: "Experiență VIZUALĂ",
    description: "Orice logare sau activitate pe Reznex este însoțită de o animație modernă sus pe ecran, realizată în stilul Dynamic Island de la Apple.",
    featuresList: [
      "Afișează mesaje dinamice de bun venit la autentificare",
      "Statusul cererilor și acțiunilor efectuate către platformă",
      "Animație fluidă cu design stilizat dinamic în partea superioară",
    ],
    tag: "Apple-Style UI",
    icon: DynamicIslandIcon,
  },
  {
    id: "16",
    title: "Profil Public pentru Makeri",
    category: "profile",
    categoryLabel: "Identitate & Portofoliu",
    description: "Reznex oferă un profil public pentru fiecare creator de pe platformă, afișând aptitudinile și proiectele publicate pentru a te promova comunității.",
    featuresList: [
      "Setat prestabilit pe PRIVAT pentru protecția securității tale",
      "Poate fi făcut PUBLIC din pagina contului tău.",
      "Include poză de profil, lista de aptitudini și proiecte",
    ],
    tag: "Maker Identity",
    icon: PublicProfileIcon,
    actions: [
      { label: "Setări Profil", href: "/account", primary: true },
    ],
  },
];

interface TabConfig {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: TabConfig[] = [
  { id: "all", label: "Toate Funcțiile", icon: Zap },
  { id: "antene", label: "Antene & RF", icon: AntennaCustomSvgIcon },
  { id: "newsletter", label: "Reznex Newsletter", icon: NewsletterCustomSvgIcon },
  { id: "sugestii", label: "Sugestii & Idei", icon: SuggestionsCustomSvgIcon },
  { id: "proiecte", label: "Publicare Proiecte", icon: FolderPlus },
  { id: "cybersecurity", label: "Cybersecurity & RFID", icon: ShieldAlert },
  { id: "smarthome", label: "Smart Home", icon: HomeIcon },
  { id: "badge", label: "Insigne & Achievements", icon: BadgesIcon },
  { id: "passkey", label: "Passkey & Auth", icon: PasskeyIcon },
  { id: "profile", label: "Profil Public", icon: PublicProfileIcon },
  { id: "dynamic", label: "Dynamic Island", icon: DynamicIslandIcon },
  { id: "bookmarks", label: "Salvare Resurse", icon: SaveBookmarkIcon },
  { id: "app", label: "Aplicație Reznex", icon: AppInstallIcon },
  { id: "memes", label: "Memes Tech", icon: Smile },
  { id: "portofoliu", label: "Portofoliu PDF", icon: FileCheck2 },
  { id: "ai", label: "Asistent RezAI", icon: Bot },
  { id: "comunitate", label: "Comunitate", icon: MessageSquare },
  { id: "securitate", label: "Scanner Malware", icon: ShieldCheck },
];

// ─── Componentă Card Funcționalitate ───────────────────────────────────────

function FeatureCard({
  item,
  onShowAiPointer,
  isAuthenticated,
}: {
  item: FeatureItem;
  onShowAiPointer: () => void;
  isAuthenticated: boolean;
}) {
  const Icon = item.icon;

  const visibleActions = useMemo(() => {
    if (!item.actions) return [];
    return item.actions.filter(
      (act) => isAuthenticated || act.href !== "/account"
    );
  }, [item.actions, isAuthenticated]);

  const hasAccountLink = useMemo(() => {
    return item.actions?.some((act) => act.href === "/account");
  }, [item.actions]);

  return (
    <motion.div
      variants={cardPopAnim}
      className={`group relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
        item.isAiCard
          ? "bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white border-2 border-amber-400/40 shadow-[0_15px_40px_rgba(250,204,21,0.15)] overflow-hidden"
          : "bg-white/90 backdrop-blur-xl text-zinc-950 border border-zinc-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.07)] hover:border-amber-400/60"
      }`}
    >
      {item.isAiCard && (
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 blur-[90px] rounded-full pointer-events-none" />
      )}

      <div className="space-y-4 relative z-10">
        <div className="flex items-center justify-between">
          <div
            className={`p-3 rounded-2xl flex items-center justify-center ${
              item.isAiCard
                ? "bg-amber-400 text-black shadow-[0_0_20px_rgba(250,204,21,0.4)]"
                : "bg-zinc-100 text-zinc-900 group-hover:bg-[#facc15] group-hover:text-black transition-colors duration-300"
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>

          <span
            className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full ${
              item.isAiCard
                ? "bg-amber-400/20 text-amber-300 border border-amber-400/30"
                : "bg-zinc-100 text-zinc-600 border border-zinc-200/60"
            }`}
          >
            {item.tag}
          </span>
        </div>

        <div className="space-y-1.5">
          <span
            className={`text-[10px] font-black uppercase tracking-wider block ${
              item.isAiCard ? "text-amber-400" : "text-amber-600"
            }`}
          >
            {item.categoryLabel}
          </span>
          <h3 className="text-lg font-black tracking-tight leading-snug">
            {item.title}
          </h3>
          <p
            className={`text-xs font-medium leading-relaxed ${
              item.isAiCard ? "text-zinc-300" : "text-zinc-600"
            }`}
          >
            {item.description}
          </p>
        </div>

        <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800/80">
          <span
            className={`text-[10px] font-black uppercase tracking-wider block ${
              item.isAiCard ? "text-zinc-400" : "text-zinc-400"
            }`}
          >
            Ce include:
          </span>
          <ul className="space-y-1.5">
            {item.featuresList.map((feat, idx) => (
              <li
                key={idx}
                className={`text-[11px] font-semibold flex items-start gap-2 leading-tight ${
                  item.isAiCard ? "text-zinc-200" : "text-zinc-700"
                }`}
              >
                <CheckCircle2
                  className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                    item.isAiCard ? "text-amber-400" : "text-emerald-500"
                  }`}
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-6 relative z-10 space-y-2">
        {item.isAiCard ? (
          <button
            onClick={onShowAiPointer}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#facc15] hover:bg-[#ebd024] text-black font-black text-xs transition-all duration-200 shadow-[0_8px_20px_rgba(250,204,21,0.3)] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Bot className="w-4 h-4" />
            <span>Deschide Asistentul RezAI →</span>
          </button>
        ) : visibleActions.length > 0 ? (
          <div className="flex flex-col sm:flex-row gap-2">
            {visibleActions.map((act, i) => (
              <Link
                key={i}
                href={act.href}
                className={`flex-1 py-3 px-4 rounded-2xl font-black text-xs text-center transition-all duration-200 flex items-center justify-center gap-1.5 active:scale-95 ${
                  act.primary
                    ? "bg-zinc-950 hover:bg-black text-[#facc15] shadow-md"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border border-zinc-200"
                }`}
              >
                <span>{act.label}</span>
                {act.primary && <ArrowRight className="w-3.5 h-3.5" />}
              </Link>
            ))}
          </div>
        ) : null}

        {!isAuthenticated && hasAccountLink && (
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-800 text-[10px] font-bold flex items-center justify-between gap-2">
            <span>Necesită un cont Reznex pentru configurare.</span>
            <Link
              href="/login"
              className="px-2.5 py-1 rounded-lg bg-amber-500 text-black font-black hover:bg-amber-400 transition-colors shrink-0"
            >
              Autentificare
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Pagina Principală Biblioteca ──────────────────────────────────────────

export default function BibliotecaPage() {
  const t = useTranslations();
  const { user } = useAuth();
  const isAuthenticated = !!user;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAiOverlay, setShowAiOverlay] = useState(false);
  const [isDiscordOpen, setIsDiscordOpen] = useState(false);

  const filteredFeatures = useMemo(() => {
    return REZNEX_FEATURES.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;

      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.featuresList.some((f) =>
          f.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesCat && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className={`min-h-screen bg-slate-50/50 text-zinc-950 font-sans relative ${inter.variable}`}>
      <ReznexBackgroundLogo />
      <RezAIPointerOverlay
        isVisible={showAiOverlay}
        onComplete={() => setShowAiOverlay(false)}
      />

      <Navbar />

      {/* Hero Header Biblioteca */}
      <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto text-center z-10">
        
        {/* Badges Plutitoare Sticlă */}
        <ScatteredGlassBadge
          className="hidden xl:block top-32 left-10"
          variant="yellow"
          rotateDeg={-6}
          delay={0.1}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Toate Funcționalitățile Într-un Singur Loc</span>
        </ScatteredGlassBadge>

        <ScatteredGlassBadge
          className="hidden xl:block top-40 right-12"
          variant="glass"
          rotateDeg={8}
          delay={0.3}
        >
          <AntennaCustomSvgIcon className="w-4 h-4 text-amber-500" />
          <span>Antene &amp; Radiofrecvență</span>
        </ScatteredGlassBadge>

        <ScatteredGlassBadge
          className="hidden lg:block bottom-10 left-20"
          variant="dark"
          rotateDeg={4}
          delay={0.5}
        >
          <NewsletterCustomSvgIcon className="w-4 h-4 text-[#facc15]" />
          <span>Reznex Newsletter</span>
        </ScatteredGlassBadge>

        <ScatteredGlassBadge
          className="hidden lg:block bottom-12 right-24"
          variant="yellow"
          rotateDeg={-5}
          delay={0.4}
        >
          <SuggestionsCustomSvgIcon className="w-4 h-4" />
          <span>Propuneri &amp; Feedback</span>
        </ScatteredGlassBadge>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={premiumScrollReveal}
          className="space-y-4 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-950 text-white font-black text-xs uppercase tracking-wider shadow-lg border border-zinc-800">
            <Zap className="w-3.5 h-3.5 text-[#facc15]" />
            <span>Ghidul Complet Al Platformei Reznex</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-zinc-950 leading-[1.15]">
            {t("biblioteca.title", "Biblioteca de Funcții & Resurse Reznex")}
          </h1>

          <p className="text-sm sm:text-base font-medium text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            {t("biblioteca.description", "Descoperă tot ce poți face pe Reznex: publicare de proiecte hardware, secțiunea de antene RF, newsletter-ul tehnic, cursuri de securitate, generatorul de portofoliu și multe altele.")}
          </p>

          {/* Bara de Căutare Rapidă */}
          <div className="pt-4 max-w-xl mx-auto relative">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-zinc-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("biblioteca.search", "Caută o funcție (ex: Antene, Newsletter, Passkey, Portofoliu)...")}
                className="w-full bg-white/90 backdrop-blur-xl border border-zinc-200/90 rounded-2xl py-4 pl-12 pr-10 text-xs sm:text-sm font-bold text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#facc15] shadow-lg transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 text-xs font-bold text-zinc-400 hover:text-zinc-700"
                >
                  Șterge
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Meniu Tab-uri Categorii */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 z-10 relative">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none scroll-smooth">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = selectedCategory === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0 ${
                  isSelected
                    ? "bg-zinc-950 text-[#facc15] shadow-md scale-[1.02]"
                    : "bg-white/80 hover:bg-white text-zinc-600 hover:text-zinc-900 border border-zinc-200/60"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-[#facc15]" : "text-zinc-500"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid Carduri Funcționalități */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 z-10 relative">
        {filteredFeatures.length === 0 ? (
          <div className="p-12 rounded-3xl bg-white border border-zinc-200 text-center space-y-3 max-w-md mx-auto my-8">
            <Search className="w-8 h-8 text-zinc-400 mx-auto" />
            <h3 className="text-base font-black text-zinc-900">Nu am găsit nicio funcție potrivită</h3>
            <p className="text-xs font-medium text-zinc-500">
              Încearcă să schimbi termenul de căutare sau resetează filtrele de categorii.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="px-4 py-2 rounded-xl bg-zinc-900 text-[#facc15] font-black text-xs mt-2"
            >
              Resetează Căutarea
            </button>
          </div>
        ) : (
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
                isAuthenticated={isAuthenticated}
                onShowAiPointer={() => setShowAiOverlay(true)}
              />
            ))}
          </motion.div>
        )}
      </main>

      <Footer />

      <DiscordModal />
    </div>
  );
}