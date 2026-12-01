"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import HeroTraces from "@/components/HeroTraces";
import DiscordModal from "@/src/components/DiscordModal";
import { useAuth } from "@/context/AuthContext";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import {
  Search,
  Zap,
  FolderPlus,
  UserPlus,
  FileCheck2,
  Bot,
  MessageSquare,
  ShieldCheck,
  ArrowRight,
  Check,
  X,
  Smile,
  ShieldAlert,
  Home as HomeIcon,
  Radio,
  Compass,
  Award,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

/* ─────────────────────────────────────────────────────────────────────────
   Același sistem ca Home / Projects / Profil / Cont / Navbar:
   fundal #fbfbfd, carduri #f5f5f7, un singur bloc întunecat (RezAI),
   galbenul doar pe acțiunea principală și pe "pad"-uri.
   ───────────────────────────────────────────────────────────────────────── */

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const PRESS =
  "transition-[transform,background-color,color] duration-200 ease-out active:scale-[0.97] active:duration-75";

const PRIMARY_BTN =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#facc15] px-6 text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 " +
  "[@media(hover:hover)]:hover:bg-[#eab308] " +
  PRESS +
  " " +
  FOCUS;

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const cardAnim: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT, delay: Math.min(index, 8) * 0.05 },
  }),
};

// ─── Componente SVG Custom (păstrate) ──────────────────────────────────────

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

// ─── Structură Date Funcționalități Reznex ───────────────────────────────

export interface FeatureItem {
  id: string;
  title: string;
  group?: "core" | "account";
  category: "radio" | "proiecte" | "portofoliu" | "ai" | "comunitate" | "securitate" | "invitatii" | "memes" | "cybersecurity" | "smarthome" | "badge" | "passkey" | "github" | "bookmarks" | "app" | "dynamic" | "profile" | "antene" | "newsletter" | "sugestii";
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
    id: "20",
    group: "core",
    title: "Simulator Examen Radioamator ANCOM",
    category: "radio",
    categoryLabel: "Radioamatorism & Pregătire",
    description: "Simulează examenul oficial ANCOM pentru Clasa a IV-a și Clasa a III-a cu cronometru de 45 de minute, salvare automată a progresului și explicații tehnice detaliate.",
    featuresList: [
      "40 de întrebări pe simulare cu praguri exacte pe secțiuni",
      "Salvare automată în browser ca să nu pierzi progresul la refresh",
      "Confirmare înainte de încheierea prematură a testului",
      "Explicații detaliate pentru fiecare răspuns după finalizare",
    ],
    tag: "Examen ANCOM",
    icon: Award,
    actions: [
      { label: "Începe Clasa IV", href: "/pregatire/simulare/clasa-4", primary: true },
      { label: "Toate Simulările", href: "/pregatire/simulare", primary: false },
    ],
  },
  {
    id: "21",
    group: "core",
    title: "Calculator Antene RF",
    category: "radio",
    categoryLabel: "Radiofrecvență & Construcții",
    description: "Calculează rapid dimensiunile exacte pentru antene Dipol, Yagi, Slim Jim și J-Pole pornind de la frecvența de lucru dorită.",
    featuresList: [
      "Dimensionare instantanee pentru Dipol, Yagi, Slim Jim și J-Pole",
      "Calcul automat pentru lungimea de undă și factorul de viteză",
      "Ghiduri practice de acordaj și măsurare SWR",
    ],
    tag: "Instrument RF",
    icon: Radio,
    actions: [
      { label: "Deschide Calculatorul", href: "/radio/calculator-antene", primary: true },
    ],
  },
  {
    id: "22",
    group: "core",
    title: "Hartă Repetoare Radio România",
    category: "radio",
    categoryLabel: "Radioamatorism & Rețea",
    description: "Explorează harta interactivă a repetoarelor VHF/UHF din România, cu frecvențe de intrare/ieșire, tonuri CTCSS și moduri de lucru.",
    featuresList: [
      "Hartă interactivă cu acoperire și localizare pe județe",
      "Frecvențe TX/RX, shift, ton CTCSS și moduri (FM, DMR, C4FM)",
      "Căutare rapidă după indicativ sau localitate",
    ],
    tag: "Hartă Live",
    icon: Compass,
    actions: [
      { label: "Deschide Harta", href: "/radio/repetoare", primary: true },
    ],
  },
  {
    id: "1",
    group: "core",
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
    group: "account",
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
    group: "account",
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
    group: "account",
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
    group: "account",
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
    group: "account",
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
    group: "account",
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
    group: "account",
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
    group: "account",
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
    group: "account",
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
    group: "account",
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
    group: "account",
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

type FeatureEnglishCopy = Pick<FeatureItem, "title" | "categoryLabel" | "description" | "featuresList" | "tag"> & { actionLabels?: string[] };

const FEATURE_COPY_EN: Record<string, FeatureEnglishCopy> = {
  "20": {
    title: "ANCOM Amateur Radio Exam Simulator",
    categoryLabel: "Amateur Radio & Exam Prep",
    description: "Practice the official ANCOM Class IV and Class III exams with a 45-minute timer, automatic progress saving, and detailed technical explanations.",
    featuresList: [
      "40 questions per simulation with exact section pass thresholds",
      "Automatic browser state saving so you never lose progress on reload",
      "Confirmation prompt before ending an exam early",
      "Detailed explanations for every question after submission",
    ],
    tag: "ANCOM Exam",
    actionLabels: ["Start Class IV", "All simulations"],
  },
  "21": {
    title: "RF Antenna Calculator",
    categoryLabel: "RF & Antenna Design",
    description: "Quickly size Dipole, Yagi, Slim Jim, and J-Pole antennas directly from your target operating frequency.",
    featuresList: [
      "Instant sizing for Dipole, Yagi, Slim Jim, and J-Pole builds",
      "Automatic wavelength and velocity factor calculations",
      "Practical tuning and SWR measurement guidance",
    ],
    tag: "RF Tool",
    actionLabels: ["Open calculator"],
  },
  "22": {
    title: "Romania Radio Repeater Map",
    categoryLabel: "Amateur Radio & Network",
    description: "Explore the interactive map of VHF/UHF radio repeaters across Romania with TX/RX frequencies, CTCSS tones, and operating modes.",
    featuresList: [
      "Interactive map with county coverage and coordinates",
      "TX/RX frequencies, shift, CTCSS tones, and modes (FM, DMR, C4FM)",
      "Fast search by callsign or city",
    ],
    tag: "Live Map",
    actionLabels: ["Open map"],
  },
  "1": { title: "Publish tech and hardware projects", categoryLabel: "Creation & documentation", description: "Anyone can publish their own projects with complete technical documentation and SEO-friendly URLs, such as `weather-station-arduino`.", featuresList: ["Title, detailed description, images, and source code", "Approximate material and component costs", "Built-in pinout and wiring table", "Attach files and archives (ZIP, RAR) needed to build the project", "Useful links and circuit diagrams"], tag: "Open knowledge", actionLabels: ["Browse projects"] },
  "17": { title: "Share antennas and RF systems", categoryLabel: "Amateur radio & DIY antennas", description: "A dedicated space where RF enthusiasts and amateur radio operators can publish, document, and share antennas they have built (dipole, Yagi, Moxon, MagLoop), along with schematics and MMANA-GAL simulation files.", featuresList: ["Publish antennas with SWR, gain (dBi), and frequency-band specifications", "Use antenna calculators built into the platform", "Attach simulation files, element dimensions, and HD photos", "Browse HF, VHF, UHF, LoRa, satellite, and repeater bands"], tag: "Antennas & RF", actionLabels: ["Explore antennas", "Post an antenna"] },
  "18": { title: "Reznex newsletter (double opt-in, no spam)", categoryLabel: "Updates & technical news", description: "A premium subscription to the Reznex technical newsletter. Get the latest hardware projects and RF and cybersecurity guides in your inbox, with confirmed double opt-in and no spam.", featuresList: ["Secure email confirmation with double opt-in", "Automatically use the email address on your Reznex account", "Unsubscribe at any time with one click", "A clear, polished design built for reliable delivery"], tag: "Double opt-in · No spam", actionLabels: ["Subscribe from your account"] },
  "19": { title: "Ideas and feedback", categoryLabel: "Community feedback", description: "Send Reznex suggestions directly, from ideas for new RF calculators to technical guides you would like to see on the platform.", featuresList: ["A quick form for ideas and feedback", "Vote on suggestions and help the community prioritize them", "A NEW badge in the navbar for quick access"], tag: "Feedback & ideas", actionLabels: ["Send a suggestion"] },
  "2": { title: "Secure PDF portfolio", categoryLabel: "Digital portfolio", description: "Generate your own professional PDF portfolio for free, with no limits. It brings together your Reznex activity and published projects.", featuresList: ["A unique reference number and ID", "A QR code generated in the document", "The portfolio owner's name included in the file", "A dedicated page to verify authenticity"], tag: "Free · Unique", actionLabels: ["Create a portfolio", "Verify a PDF"] },
  "3": { title: "RezAI assistant", categoryLabel: "Artificial intelligence", description: "RezAI is tailored to Reznex's core topics and platform features. Get advanced technical help and directions to relevant pages and resources.", featuresList: ["Help with electronics, radio, and cybersecurity", "Support with code and circuit troubleshooting", "Direct links to Reznex pages and resources", "Built-in safeguards against help with illegal activity"], tag: "AI assistant" },
  "4": { title: "Tech and hardware memes", categoryLabel: "Tech humor", description: "A community space to share and browse memes about electronics, IT, amateur radio, bugs, and cybersecurity.", featuresList: ["Quickly upload funny tech and engineering images", "Browse by hardware, code, radio, and cybersecurity topics", "Vote for the best jokes", "Active moderation to keep the community welcoming"], tag: "Fun & community", actionLabels: ["Browse memes"] },
  "5": { title: "RFID and cybersecurity courses", categoryLabel: "Cybersecurity", description: "Practical lessons on security analysis, radio protocols, and RFID/NFC. Complete the course to receive a PDF diploma and a surprise gift.", featuresList: ["Structured lessons without unnecessary jargon", "Real-world examples covering RFID, keyless systems, and NFC payments", "A symbolic completion diploma generated as a PDF", "A Reznex gift at the end of the course"], tag: "Applied security & a gift", actionLabels: ["Explore the course"] },
  "6": { title: "Smart Home guides and automation", categoryLabel: "IoT & automation", description: "Practical guides and step-by-step projects for automating your home with sensors, local protocols such as Zigbee and MQTT, and microcontrollers. Finish the guide to receive a Reznex gift.", featuresList: ["Home Assistant and ESPHome setup guides", "DIY presence, temperature, and energy sensors", "Smart automations without relying on external cloud services", "A surprise Reznex gift at the end of the guide"], tag: "IoT & bonus", actionLabels: ["Smart Home guide"] },
  "7": { title: "Likes, comments, and reports", categoryLabel: "Social & feedback", description: "Connect with the community on every project through dedicated feedback and appreciation features.", featuresList: ["Comments on each published project", "Like projects and comments", "Report content directly from a project page", "Moderation and review when something needs attention"], tag: "Interactive", actionLabels: ["Explore projects"] },
  "8": { title: "Automatic malware and file scanning", categoryLabel: "Platform protection", description: "Every file, image, and archive uploaded to Reznex is automatically checked for security issues before it is published.", featuresList: ["Automatically scan files added to or changed in projects", "Help prevent malicious content from spreading on the site", "Get an instant notice if an upload contains a threat"], tag: "Anti-malware" },
  "9": { title: "Invite friends", categoryLabel: "Access & limits", description: "Signed-in Reznex members can invite friends to join the community.", featuresList: ["Up to five invitations per user each day", "Anti-spam protections to help prevent abuse", "Send invitations from your account"], tag: "Community growth", actionLabels: ["Send an invitation"] },
  "10": { title: "Badges and achievements", categoryLabel: "Progress & account", description: "Earn special badges based on your Reznex activity, including published projects, completed lessons, and community participation.", featuresList: ["Badges stay visible on your account page", "Show them on your public profile if you choose", "Unlock them automatically as you progress", "Collect achievements across different rarity levels"], tag: "Achievements", actionLabels: ["View your account"] },
  "11": { title: "Sign in with a passkey", categoryLabel: "Advanced security", description: "Reznex supports passkeys for secure, password-free sign-in using your device's biometrics or built-in security.", featuresList: ["Windows Hello support", "Sign in with Apple Face ID or Touch ID", "Native Android support and physical security keys", "Strong protection against phishing"], tag: "Passwordless", actionLabels: ["Set up a passkey"] },
  "12": { title: "Sign in with GitHub", categoryLabel: "Easy access", description: "Get into Reznex quickly by signing in with your GitHub account.", featuresList: ["One-click sign-in without creating an account manually", "Quickly sync your GitHub profile details", "Instant access to projects, courses, and tools"], tag: "OAuth sign-in", actionLabels: ["Sign in"] },
  "13": { title: "Save favorite resources and lessons", categoryLabel: "Personal organization", description: "Save any Reznex lesson, guide, or module by tapping the star next to it.", featuresList: ["Save with one tap using the star button", "Find all saved resources in your account", "Quickly return to the material you care about"], tag: "Bookmarks", actionLabels: ["Saved lessons"] },
  "14": { title: "Install the Reznex app", categoryLabel: "PWA & mobile", description: "Install Reznex on your phone or computer's home screen. Find the install option in the footer of the home page.", featuresList: ["Automatically detects your device", "Clear installation steps for iOS, Android, and desktop", "A native-app-like experience without ads"], tag: "Mobile app", actionLabels: ["Install from the home page"] },
  "15": { title: "Dynamic Island-style updates", categoryLabel: "Visual experience", description: "Sign-ins and other activity on Reznex can show as a modern notification at the top of the screen, inspired by Apple's Dynamic Island.", featuresList: ["Personalized welcome messages after sign-in", "Status updates for requests and actions", "A smooth, animated display at the top of the screen"], tag: "Apple-style UI" },
  "16": { title: "Public maker profiles", categoryLabel: "Identity & portfolio", description: "Every Reznex creator can have a public profile featuring their skills and published projects, helping them connect with the community.", featuresList: ["Profiles are private by default for better privacy", "You can make yours public from your account page", "Add a profile photo, skills, and projects"], tag: "Maker identity", actionLabels: ["Profile settings"] },
};

interface TabConfig {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: TabConfig[] = [
  { id: "all", label: "Toate Funcțiile", icon: Zap },
  { id: "radio", label: "Radio & Simulator ANCOM", icon: Radio },
  { id: "antene", label: "Antene & RF", icon: AntennaCustomSvgIcon },
  { id: "proiecte", label: "Publicare Proiecte", icon: FolderPlus },
  { id: "cybersecurity", label: "Cybersecurity & RFID", icon: ShieldAlert },
  { id: "smarthome", label: "Smart Home", icon: HomeIcon },
  { id: "portofoliu", label: "Portofoliu PDF", icon: FileCheck2 },
  { id: "ai", label: "Asistent RezAI", icon: Bot },
  { id: "securitate", label: "Scanner Malware", icon: ShieldCheck },
  { id: "sugestii", label: "Sugestii & Idei", icon: SuggestionsCustomSvgIcon },
  { id: "profile", label: "Profil Public", icon: PublicProfileIcon },
  { id: "passkey", label: "Passkey & Auth", icon: PasskeyIcon },
  { id: "badge", label: "Insigne & Achievements", icon: BadgesIcon },
  { id: "bookmarks", label: "Salvare Resurse", icon: SaveBookmarkIcon },
  { id: "newsletter", label: "Reznex Newsletter", icon: NewsletterCustomSvgIcon },
  { id: "app", label: "Aplicație Reznex", icon: AppInstallIcon },
  { id: "dynamic", label: "Dynamic Island", icon: DynamicIslandIcon },
  { id: "comunitate", label: "Comunitate", icon: MessageSquare },
  { id: "memes", label: "Memes Tech", icon: Smile },
];

const TABS_EN: Record<string, string> = {
  all: "All features", radio: "Radio & ANCOM", antene: "Antennas & RF", newsletter: "Newsletter", sugestii: "Ideas & feedback",
  proiecte: "Projects", cybersecurity: "Cybersecurity & RFID", smarthome: "Smart Home", badge: "Badges & achievements",
  passkey: "Passkeys & sign-in", profile: "Public profile", dynamic: "Dynamic Island", bookmarks: "Saved resources",
  app: "Reznex app", memes: "Tech memes", portofoliu: "PDF portfolio", ai: "RezAI assistant", comunitate: "Community", securitate: "Malware scanner",
};

// ─── Card funcționalitate ──────────────────────────────────────────────────

function FeatureCard({
  item,
  index,
  onShowAiPointer,
  isAuthenticated,
}: {
  item: FeatureItem;
  index: number;
  onShowAiPointer: () => void;
  isAuthenticated: boolean;
}) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const Icon = item.icon;
  const dark = Boolean(item.isAiCard);

  const visibleActions = useMemo(() => {
    if (!item.actions) return [];
    return item.actions.filter((act) => isAuthenticated || act.href !== "/account");
  }, [item.actions, isAuthenticated]);

  const hasAccountLink = useMemo(() => {
    return item.actions?.some((act) => act.href === "/account");
  }, [item.actions]);

  return (
    <motion.article
      custom={index}
      variants={cardAnim}
      initial="hidden"
      animate="visible"
      aria-labelledby={`feature-${item.id}`}
      className={`flex flex-col justify-between rounded-[28px] p-7 sm:rounded-[32px] sm:p-8 border ${
        dark ? "bg-zinc-950 text-white border-zinc-800" : "bg-[#f5f5f7] dark:bg-[#121215] text-zinc-950 dark:text-white border-transparent dark:border-white/[0.08]"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
              dark ? "bg-white/10 text-white dark:bg-zinc-900/10 " : "bg-white dark:bg-white/10 text-zinc-900 dark:text-white"
            }`}
          >
            <Icon className="h-6 w-6" />
          </span>
          <span
            className={`rounded-full px-3 py-1 text-[12px] font-medium ${
              dark ? "bg-white/10 text-zinc-300 dark:bg-zinc-900/10 " : "bg-white dark:bg-white/10 text-zinc-600 dark:text-zinc-300"
            }`}
          >
            {item.tag}
          </span>
        </div>

        <p className={`mt-6 text-[13px] font-medium ${dark ? "text-zinc-400" : "text-zinc-600 dark:text-zinc-400"}`}>
          {item.categoryLabel}
        </p>
        <h3
          id={`feature-${item.id}`}
          className="mt-1 text-[1.375rem] font-semibold leading-[1.15] tracking-[-0.025em] [text-wrap:balance]"
        >
          {item.title}
        </h3>
        <p className={`mt-3 text-[15px] leading-[1.5] [text-wrap:pretty] ${dark ? "text-zinc-300" : "text-zinc-600 dark:text-zinc-400"}`}>
          {item.description}
        </p>

        <div className={`mt-6 border-t pt-5 ${dark ? "border-white/10" : "border-zinc-200 dark:border-white/10"}`}>
          <p className={`mb-3 text-[13px] font-semibold ${dark ? "text-zinc-400" : "text-zinc-600 dark:text-zinc-400"}`}>
            {tr("Ce include:", "What's included:")}
          </p>
          <ul className="space-y-2.5">
            {item.featuresList.map((feat, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-2.5 text-[14px] leading-[1.4] ${
                  dark ? "text-zinc-200" : "text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <Check
                  size={16}
                  strokeWidth={2.5}
                  className={`mt-0.5 shrink-0 ${dark ? "text-[#facc15]" : "text-zinc-900 dark:text-[#facc15]"}`}
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 space-y-3">
        {item.isAiCard ? (
          <button type="button" onClick={onShowAiPointer} className={PRIMARY_BTN}>
            <Bot size={18} strokeWidth={2} aria-hidden="true" />
            {tr("Deschide Asistentul RezAI", "Open the RezAI assistant")}
          </button>
        ) : visibleActions.length > 0 ? (
          <div className="flex flex-col gap-2 sm:flex-row">
            {visibleActions.map((act, i) => (
              <Link
                key={i}
                href={act.href}
                className={`inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full px-5 text-[14px] font-semibold tracking-[-0.01em] ${PRESS} ${FOCUS} ${
                  act.primary
                    ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 [@media(hover:hover)]:hover:bg-zinc-800 dark:[@media(hover:hover)]:hover:bg-zinc-200"
                    : "bg-white dark:bg-white/10 text-zinc-950 dark:text-white border border-transparent dark:border-white/10 [@media(hover:hover)]:hover:bg-zinc-100 dark:[@media(hover:hover)]:hover:bg-white/20"
                }`}
              >
                {act.label}
                {act.primary && <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />}
              </Link>
            ))}
          </div>
        ) : null}

        {!isAuthenticated && hasAccountLink && (
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] p-3 pl-4">
            <span className="text-[13px] leading-snug text-zinc-600 dark:text-zinc-400">
              {tr("Necesită un cont Reznex pentru configurare.", "A Reznex account is required to set this up.")}
            </span>
            <Link
              href="/login"
              className={`inline-flex h-9 shrink-0 items-center rounded-full bg-zinc-950 dark:bg-white px-4 text-[13px] font-semibold text-white dark:text-zinc-950 [@media(hover:hover)]:hover:bg-zinc-800 dark:[@media(hover:hover)]:hover:bg-zinc-200 ${PRESS} ${FOCUS}`}
            >
              {tr("Autentificare", "Sign in")}
            </Link>
          </div>
        )}
      </div>
    </motion.article>
  );
}

// ─── Pagina Principală Biblioteca ──────────────────────────────────────────

export default function BibliotecaPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => (locale === "en" ? en : ro);
  const { user } = useAuth();
  const isAuthenticated = !!user;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const localizedFeatures = useMemo(() => locale === "en" ? REZNEX_FEATURES.map((item) => {
    const copy = FEATURE_COPY_EN[item.id];
    if (!copy) return item;
    return {
      ...item,
      ...copy,
      actions: item.actions?.map((action, index) => ({
        ...action,
        label: copy.actionLabels?.[index] || action.label,
      })),
    };
  }) : REZNEX_FEATURES, [locale]);

  const filteredFeatures = useMemo(() => {
    const matches = localizedFeatures.filter((item) => {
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

    return [...matches].sort((a, b) => {
      const aRank = a.group === "account" ? 1 : 0;
      const bRank = b.group === "account" ? 1 : 0;
      return aRank - bRank;
    });
  }, [searchQuery, selectedCategory, localizedFeatures]);

  const showGrouped = selectedCategory === "all" && !searchQuery.trim();
  const coreFeatures = useMemo(
    () => filteredFeatures.filter((item) => item.group !== "account"),
    [filteredFeatures]
  );
  const accountFeatures = useMemo(
    () => filteredFeatures.filter((item) => item.group === "account"),
    [filteredFeatures]
  );

  const countLabel =
    locale === "en"
      ? filteredFeatures.length === 1
        ? "feature"
        : "features"
      : filteredFeatures.length === 1
      ? "funcție"
      : "funcții";

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${inter.variable} flex min-h-screen flex-col overflow-x-clip bg-[#fbfbfd] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100 antialiased selection:bg-[#facc15] selection:text-black`}
        style={{
          fontFamily: "var(--font-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
        }}
      >

        <Navbar />

        <main className="flex-1">
          {/* Hero */}
          <section className="relative isolate overflow-hidden px-5 pb-10 pt-28 text-center sm:px-8 sm:pb-14 sm:pt-36">
            <HeroTraces />

            <motion.div
              variants={heroContainer}
              initial="hidden"
              animate="visible"
              className="mx-auto flex max-w-3xl flex-col items-center"
            >
              <motion.span
                variants={heroItem}
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] px-3.5 text-[13px] font-medium text-zinc-700 dark:text-zinc-300"
              >
                <Zap size={14} strokeWidth={2} aria-hidden="true" />
                {tr("Ghidul Complet Al Platformei Reznex", "The complete guide to Reznex")}
              </motion.span>

              <motion.h1
                variants={heroItem}
                className="mt-6 [font-size:clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-zinc-950 dark:text-white [text-wrap:balance]"
              >
                {t("biblioteca.title", "Biblioteca de Funcții & Resurse Reznex")}
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="mt-6 max-w-[38rem] text-[clamp(1.0625rem,2vw,1.25rem)] leading-[1.5] text-zinc-600 dark:text-zinc-400 [text-wrap:pretty]"
              >
                {t(
                  "biblioteca.description",
                  "Descoperă tot ce poți face pe Reznex: publicare de proiecte hardware, secțiunea de antene RF, newsletter-ul tehnic, cursuri de securitate, generatorul de portofoliu și multe altele."
                )}
              </motion.p>

              {/* Căutare */}
              <motion.div variants={heroItem} className="relative mt-10 w-full max-w-xl">
                <label htmlFor="library-search" className="sr-only">
                  {tr("Caută o funcție", "Search features")}
                </label>
                <Search
                  size={18}
                  strokeWidth={2}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400"
                  aria-hidden="true"
                />
                <input
                  id="library-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("biblioteca.search", "Caută o funcție (ex: Antene, Newsletter, Passkey, Portofoliu)...")}
                  className="h-12 w-full rounded-full bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] pl-12 pr-12 text-base font-medium text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none transition-shadow duration-150 focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white/30 [&::-webkit-search-cancel-button]:appearance-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label={tr("Șterge", "Clear")}
                    className={`absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-zinc-500 [@media(hover:hover)]:hover:bg-black/[0.06]  dark:text-zinc-400 ${FOCUS}`}
                  >
                    <X size={16} strokeWidth={2} aria-hidden="true" />
                  </button>
                )}
              </motion.div>
            </motion.div>
          </section>

          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
            {/* Categorii */}
            <div className="mb-10 space-y-5">
              <div
                role="group"
                aria-label={tr("Filtrează după categorie", "Filter by category")}
                className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {TABS.map((tab) => {
                  const TabIcon = tab.icon;
                  const isSelected = selectedCategory === tab.id;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[14px] font-semibold ${PRESS} active:scale-[0.96] ${FOCUS} ${
                        isSelected
                          ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950"
                          : "bg-[#f5f5f7] dark:bg-[#18181b] border border-transparent dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 [@media(hover:hover)]:hover:bg-[#e8e8ed] dark:[@media(hover:hover)]:hover:bg-zinc-800"
                      }`}
                    >
                      <TabIcon className="h-4 w-4" />
                      {locale === "en" ? TABS_EN[tab.id] || tab.label : tab.label}
                    </button>
                  );
                })}
              </div>

              <p role="status" className="text-center text-sm text-zinc-600 dark:text-zinc-400">
                {filteredFeatures.length} {countLabel}
              </p>
            </div>

            {/* Grid funcționalități */}
            {filteredFeatures.length === 0 ? (
              <div
                role="status"
                className="mx-auto mb-24 flex max-w-2xl flex-col items-center rounded-[32px] bg-[#f5f5f7] dark:bg-[#121215] border border-transparent dark:border-white/[0.08] px-6 py-16 text-center sm:mb-32"
              >
                <Search size={28} strokeWidth={1.75} className="text-zinc-900 dark:text-zinc-300" aria-hidden="true" />
                <h2 className="mt-5 text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.025em] text-zinc-950 dark:text-white">
                  {tr("Nu am găsit nicio funcție potrivită", "No matching features found")}
                </h2>
                <p className="mt-3 max-w-md text-[17px] leading-[1.5] text-zinc-600 dark:text-zinc-400">
                  {tr(
                    "Încearcă să schimbi termenul de căutare sau resetează filtrele de categorii.",
                    "Try a different search or reset the category filters."
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className={`mt-8 inline-flex h-11 items-center rounded-full bg-zinc-950 px-6 text-[15px] font-semibold text-white [@media(hover:hover)]:hover:bg-zinc-800 ${PRESS} ${FOCUS}`}
                >
                  {tr("Resetează Căutarea", "Reset search")}
                </button>
              </div>
            ) : showGrouped ? (
              <div className="space-y-16 pb-24 sm:pb-32">
                <section aria-labelledby="biblioteca-core-heading" className="space-y-6">
                  <div className="flex items-baseline justify-between border-b border-zinc-200 pb-3 dark:border-white/[0.08]">
                    <h2
                      id="biblioteca-core-heading"
                      className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white"
                    >
                      {tr("Instrumente Radio & Inginerie", "Radio & Engineering Tools")}
                    </h2>
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {coreFeatures.length}
                    </span>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {coreFeatures.map((item, index) => (
                      <FeatureCard
                        key={item.id}
                        item={item}
                        index={index}
                        isAuthenticated={isAuthenticated}
                        onShowAiPointer={() => window.dispatchEvent(new Event("reznex:open-ai"))}
                      />
                    ))}
                  </div>
                </section>

                <section aria-labelledby="biblioteca-account-heading" className="space-y-6">
                  <div className="flex items-baseline justify-between border-b border-zinc-200 pb-3 dark:border-white/[0.08]">
                    <h2
                      id="biblioteca-account-heading"
                      className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white"
                    >
                      {tr("Cont, Personalizare & Comunitate", "Account, UI & Community")}
                    </h2>
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {accountFeatures.length}
                    </span>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {accountFeatures.map((item, index) => (
                      <FeatureCard
                        key={item.id}
                        item={item}
                        index={index}
                        isAuthenticated={isAuthenticated}
                        onShowAiPointer={() => window.dispatchEvent(new Event("reznex:open-ai"))}
                      />
                    ))}
                  </div>
                </section>
              </div>
            ) : (
              <div className="grid gap-5 pb-24 md:grid-cols-2 lg:grid-cols-3 sm:pb-32">
                {filteredFeatures.map((item, index) => (
                  <FeatureCard
                    key={item.id}
                    item={item}
                    index={index}
                    isAuthenticated={isAuthenticated}
                    onShowAiPointer={() => window.dispatchEvent(new Event("reznex:open-ai"))}
                  />
                ))}
              </div>
            )}
          </div>
        </main>

        <Footer />

        <DiscordModal />
      </div>
    </MotionConfig>
  );
}
