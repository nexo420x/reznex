"use client";

import Image from "next/image";
import { useState, useEffect, useRef, ElementType, useMemo } from "react";
import { AnimatePresence, motion, useIsPresent, type PanInfo } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X, LogOut, UserPlus, User, Home,
  GraduationCap, Cpu, FileText, ChevronRight, ChevronDown,
  BookOpen, GitCompare, Radio, Award,
  Layers, FileCode, Search, ArrowLeft, Smile, Lightbulb,
} from "lucide-react";
import NavigationLanguageToggle from "@/components/NavigationLanguageToggle";
import NavigationPreferences from "@/components/NavigationPreferences";
import RezAILauncher from "@/components/RezAILauncher";
import AuthActionLink from "@/components/AuthActionLink";
import { useLocale, useTranslations } from "@/context/LocaleContext";

// --- IMPORT ICONIȚE ELECTRONICE, RADIO & CYBERSECURITY CUSTOM ---
import {
  ResistorIcon,
  CapacitorIcon,
  DiodeIcon,
  TransistorIcon,
  RelayIcon,
  VoltageRegulatorIcon,
  MicrocontrollerIcon,
  ESP32Icon,
  DHTSensorIcon,
  I2CIcon,
  SPIIcon,
  PCBBoardIcon,
  RadioRepeaterIcon,
  RTLSDRIcon,
  AntennaCalculatorIcon,
  AntennaRfIcon,
  QCodeIcon,
  RadiotechnicsIcon,
  RadioLegislationIcon,
  RFSafetyIcon,
  AncomBadgeIcon,
  PortfolioGenerateIcon,
  PortfolioVerifyIcon,
  ShareNodesIcon,
  TechArticlesIcon,
  AboutReznexIcon,
  PartnersIcon,
  ContactTerminalIcon,
  TerminalCliIcon,
  ApiKeySyncIcon,
  // --- ICONIȚE CYBERSECURITY ---
  CybersecurityDomainIcon,
  WifiRouterLessonIcon,
  DnsHttpLessonIcon,
  MitmLessonIcon,
  PhishingLessonIcon,
  DdosLessonIcon,
  Esp32DeauthLessonIcon,
  BadUsbLessonIcon,
  RadioSignalLessonIcon,
  FortificationGhidLessonIcon,
} from "@/components/icons/ElectronicIcons";

// Custom SVG Icon pentru Curs RFID
function RfidChipIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M6 10C6 8.34315 7.34315 7 9 7H15C16.6569 7 18 8.34315 18 10V16C18 17.6569 16.6569 19 15 19H9C7.34315 19 6 17.6569 6 16V10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M10 11C10 10.4477 10.4477 10 11 10H13C13.5523 10 14 10.4477 14 11V13C14 13.5523 13.5523 14 13 14H11C10.4477 14 10 13.5523 10 13V11Z" fill="currentColor" />
      <path d="M3 8C4.5 6.2 6.8 5 9.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M21 8C19.5 6.2 17.2 5 14.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// --- INTERFEȚE TYPESCRIPT ---

interface NavLink {
  name: string;
  href: string;
  icon: ElementType;
  badge?: string;
  categoryName?: string;
}

interface NavColumn {
  title: string;
  links: NavLink[];
}

interface NavCategory {
  name: string;
  icon: ElementType;
  href: string;
  columns: NavColumn[];
}

// --- STRUCTURĂ CATEGORII NAVIGARE ---

const LEARN_CATEGORY: NavCategory = {
  name: "Învățare",
  icon: GraduationCap,
  href: "/learn",
  columns: [
    {
      title: "Lecții de Bază",
      links: [
        { name: "Rezistor", href: "/learn/rezistor", icon: ResistorIcon },
        { name: "Condensator", href: "/learn/condensator", icon: CapacitorIcon },
        { name: "Diodă", href: "/learn/dioda", icon: DiodeIcon },
        { name: "Tranzistor", href: "/learn/tranzistor", icon: TransistorIcon },
        { name: "Releu", href: "/learn/releu", icon: RelayIcon },
        { name: "Regulator Voltaj", href: "/learn/regulator", icon: VoltageRegulatorIcon },
      ],
    },
    {
      title: "Microcontrollere & PCB",
      links: [
        { name: "Microcontroller", href: "/learn/microcontroller", icon: MicrocontrollerIcon },
        { name: "ESP32", href: "/learn/esp32", icon: ESP32Icon },
        { name: "Smarthome", href: "/smarthome", icon: Home },
        { name: "Protocol I2C", href: "/learn/i2c", icon: I2CIcon },
        { name: "Protocol SPI", href: "/learn/spi", icon: SPIIcon },
        { name: "Senzor DHT", href: "/learn/senzordht", icon: DHTSensorIcon },
        { name: "Proiectare Cablaje", href: "/learn/cablaje", icon: PCBBoardIcon },
      ],
    },
    {
      title: "Unelte & Ghiduri",
      links: [
        { name: "Pinouts & Diagrame", href: "/pinouts", icon: Cpu },
        { name: "Comparație Hardware", href: "/compare", icon: GitCompare },
        { name: "Dicționar Tehnic", href: "/dictionar", icon: BookOpen },
      ],
    },
  ],
};

const CYBERSECURITY_CATEGORY: NavCategory = {
  name: "Cybersecurity",
  icon: CybersecurityDomainIcon,
  href: "/cybersecurity",
  columns: [
    {
      title: "Cursuri Specializate",
      links: [
        { name: "Curs RFID & NFC", href: "/rfid", icon: RfidChipIcon },
        { name: "Wi-Fi & Routere", href: "/cybersecurity/wifi-router", icon: WifiRouterLessonIcon },
        { name: "DNS & HTTP/HTTPS", href: "/cybersecurity/dns-http", icon: DnsHttpLessonIcon },
        { name: "Man-in-the-Middle", href: "/cybersecurity/mitm", icon: MitmLessonIcon },
      ],
    },
    {
      title: "Traseu nou · 7 lecții",
      links: [
        { name: "MFA, passkeys și furtul conturilor", href: "/cybersecurity/mfa-passkeys", icon: BookOpen, badge: "NOU" },
        { name: "Ransomware și copii de siguranță", href: "/cybersecurity/ransomware-backups", icon: BookOpen, badge: "NOU" },
        { name: "Securitatea aplicațiilor web", href: "/cybersecurity/web-app-security", icon: BookOpen, badge: "NOU" },
        { name: "Securitatea dispozitivelor Smart Home și IoT", href: "/cybersecurity/smart-home-iot", icon: BookOpen, badge: "NOU" },
        { name: "Parole compromise și manageri de parole", href: "/cybersecurity/password-managers", icon: BookOpen, badge: "NOU" },
        { name: "Atacuri SIM Swap și protecția numărului", href: "/cybersecurity/sim-swap", icon: BookOpen, badge: "NOU" },
        { name: "Lanțul de aprovizionare software", href: "/cybersecurity/software-supply-chain", icon: BookOpen, badge: "NOU" },
      ],
    },
    {
      title: "Vulnerabilități & Atacuri",
      links: [
        { name: "Social Engineering", href: "/cybersecurity/phishing", icon: PhishingLessonIcon },
        { name: "Atacuri DDoS", href: "/cybersecurity/ddos", icon: DdosLessonIcon },
        { name: "ESP32 Deauther", href: "/cybersecurity/deauth", icon: Esp32DeauthLessonIcon },
      ],
    },
    {
      title: "Hardware & Defensivă",
      links: [
        { name: "BadUSB & Ducky", href: "/cybersecurity/badusb", icon: BadUsbLessonIcon },
        { name: "Semnale RF & Garaj", href: "/cybersecurity/radio-signal", icon: RadioSignalLessonIcon },
        { name: "Ghid Fortificare", href: "/cybersecurity/ghid-fortificare", icon: FortificationGhidLessonIcon },
      ],
    },
  ],
};

const PREGATIRE_CATEGORY: NavCategory = {
  name: "Pregătire ANCOM",
  icon: Award,
  href: "/pregatire/simulare",
  columns: [
    {
      title: "Simulări & Teste",
      links: [
        { name: "Simulare Generală Examen", href: "/pregatire/simulare", icon: AncomBadgeIcon },
        { name: "Simulare Clasa 4", href: "/pregatire/simulare/clasa-4", icon: Award },
        { name: "Grile pe Capitole", href: "/pregatire/grile-pe-capitole", icon: FileText },
      ],
    },
    {
      title: "Materiale Studiul Examenului",
      links: [
        { name: "Radiotehnică", href: "/pregatire/radiotehnica", icon: RadiotechnicsIcon },
        { name: "Legislație Radio", href: "/pregatire/legislatie", icon: RadioLegislationIcon },
        { name: "Codul Q", href: "/pregatire/cod-q", icon: QCodeIcon },
        { name: "Ghid Examen ANCOM", href: "/pregatire/ghid-ancom", icon: AncomBadgeIcon },
        { name: "Siguranță Radiofrecvență", href: "/pregatire/siguranta", icon: RFSafetyIcon },
      ],
    },
  ],
};

const RADIO_CATEGORY: NavCategory = {
  name: "Radioamatorism",
  icon: Radio,
  href: "/radio",
  columns: [
    {
      title: "Echipamente & Instrumente",
      links: [
        { name: "Antene & Sisteme RF", href: "/antene", icon: AntennaRfIcon, badge: "NOU" },
        { name: "Calculator Antene", href: "/radio/calculator-antene", icon: AntennaCalculatorIcon },
        { name: "Hartă Repetoare Radio", href: "/radio/repetoare", icon: RadioRepeaterIcon },
        { name: "Ghid RTL-SDR", href: "/radio/rtl-sdr", icon: RTLSDRIcon },
      ],
    },
    {
      title: "Ghiduri & Licențiere",
      links: [
        { name: "Obținere Licență ANCOM", href: "/radio/licenta-ancom", icon: AncomBadgeIcon },
        { name: "Proiecte Radio ESP32", href: "/radio/proiecte-esp32", icon: FileCode },
      ],
    },
  ],
};

const RESURSE_CATEGORY: NavCategory = {
  name: "Resurse",
  icon: Layers,
  href: "/resurse",
  columns: [
    {
      title: "Portofoliu & Instrumente",
      links: [
        { name: "Reznex CLI Terminal", href: "/terminal", icon: TerminalCliIcon, badge: "CLI" },
        { name: "API Key & Sincronizare", href: "/api-key", icon: ApiKeySyncIcon, badge: "NOU" },
        { name: "Reznex Vault", href: "/vault", icon: PortfolioGenerateIcon, badge: "NOU" },
        { name: "Generare Portofoliu", href: "/portofoliu", icon: PortfolioGenerateIcon, badge: "NOU" },
        { name: "Verificare Portofoliu", href: "/verify", icon: PortfolioVerifyIcon },
        { name: "Invită un prieten", href: "/invite", icon: ShareNodesIcon },
      ],
    },
    {
      title: "Comunitate & Conținut",
      links: [
        { name: "Articole", href: "/articole", icon: TechArticlesIcon },
        { name: "Biblioteca Tehnică", href: "/biblioteca", icon: PCBBoardIcon },
        { name: "Hub Resurse", href: "/resurse", icon: MicrocontrollerIcon },
      ],
    },
    {
      title: "Informații Reznex",
      links: [
        { name: "Despre Reznex", href: "/despre", icon: AboutReznexIcon },
        { name: "Sugestii Platformă", href: "/sugestii", icon: Lightbulb, badge: "NOU" },
        { name: "Parteneri", href: "/parteneri", icon: PartnersIcon },
        { name: "Media & Presă", href: "/media", icon: TechArticlesIcon },
        { name: "Contact", href: "/contact", icon: ContactTerminalIcon },
      ],
    },
  ],
};

const CATEGORIES: NavCategory[] = [
  LEARN_CATEGORY,
  CYBERSECURITY_CATEGORY,
  PREGATIRE_CATEGORY,
  RADIO_CATEGORY,
  RESURSE_CATEGORY,
];

// Opțiuni rapide pe mobil
const QUICK_ACCES_LINKS: NavLink[] = [
  { name: "Lecții noi Cybersecurity", href: "/cybersecurity", icon: CybersecurityDomainIcon, badge: "NOU" },
  { name: "Sugestii Platformă", href: "/sugestii", icon: Lightbulb, badge: "NOU" },
  { name: "Antene & Sisteme RF", href: "/antene", icon: AntennaRfIcon, badge: "NOU" },
  { name: "Reznex Vault", href: "/vault", icon: PortfolioGenerateIcon, badge: "NOU" },
  { name: "Simulare ANCOM", href: "/pregatire/simulare", icon: AncomBadgeIcon },
];

// --- TRADUCERI NAVIGARE (constante de modul: nu se recreează la fiecare randare) ---

const EN_LABELS: Record<string, string> = {
  "Învățare": "Learn",
  "Lecții de Bază": "Core Lessons",
  "Condensator": "Capacitor",
  "Diodă": "Diode",
  "Regulator Voltaj": "Voltage Regulator",
  "Microcontrollere & PCB": "Microcontrollers & PCB",
  "Unelte & Ghiduri": "Tools & Guides",
  "Comparație Hardware": "Hardware Comparison",
  "Dicționar Tehnic": "Technical Dictionary",
  "Cursuri Specializate": "Specialized Courses",
  "Traseu nou · 7 lecții": "New learning path · 7 lessons",
  "MFA, passkeys și furtul conturilor": "MFA, Passkeys, and Account Takeovers",
  "Ransomware și copii de siguranță": "Ransomware and Backup Protection",
  "Securitatea aplicațiilor web": "Web Application Security",
  "Securitatea dispozitivelor Smart Home și IoT": "Smart Home and IoT Security",
  "Parole compromise și manageri de parole": "Compromised Passwords and Password Managers",
  "Atacuri SIM Swap și protecția numărului": "SIM Swap Attacks and Phone Number Security",
  "Lanțul de aprovizionare software": "Software Supply Chain Security",
  "Lecții noi Cybersecurity": "New Cybersecurity Lessons",
  "Curs RFID & NFC": "RFID & NFC Course",
  "Wi-Fi & Routere": "Wi-Fi & Routers",
  "Atacuri DDoS": "DDoS Attacks",
  "Pregătire ANCOM": "ANCOM Exam Prep",
  "Simulări & Teste": "Practice Tests",
  "Simulare Generală Examen": "Full Exam Practice Test",
  "Simulare Clasa 4": "Class IV Practice Test",
  "Grile pe Capitole": "Chapter-by-Chapter Questions",
  "Materiale Studiul Examenului": "Exam Study Materials",
  "Radiotehnică": "Radio Technology",
  "Legislație Radio": "Radio Regulations",
  "Codul Q": "Q Code",
  "Ghid Examen ANCOM": "ANCOM Exam Guide",
  "Siguranță Radiofrecvență": "RF Safety",
  "Radioamatorism": "Amateur Radio",
  "Echipamente & Instrumente": "Equipment & Tools",
  "Antene & Sisteme RF": "Antennas & RF Systems",
  "Calculator Antene": "Antenna Calculator",
  "Hartă Repetoare Radio": "Radio Repeater Map",
  "Ghid RTL-SDR": "RTL-SDR Guide",
  "Ghiduri & Licențiere": "Guides & Licensing",
  "Obținere Licență ANCOM": "Getting an ANCOM License",
  "Proiecte Radio ESP32": "ESP32 Radio Projects",
  "Resurse": "Resources",
  "Portofoliu & Instrumente": "Portfolio & Tools",
  "Generare Portofoliu": "Portfolio Builder",
  "Verificare Portofoliu": "Portfolio Verification",
  "Invită un prieten": "Invite a Friend",
  "Comunitate & Conținut": "Community & Content",
  "Biblioteca Tehnică": "Technical Library",
  "Hub Resurse": "Resource Hub",
  "Informații Reznex": "About Reznex",
  "Despre Reznex": "About Reznex",
  "Sugestii Platformă": "Suggest a Feature",
  "Parteneri": "Partners",
  "Media & Presă": "Media & Press",
  "Contact": "Contact",
  "Intră gratuit": "Join for free",
  "Contul meu": "My account",
  "Chei API & Sincronizare": "API Keys & Sync",
  "Deconectare": "Sign out",
  "Membru": "Member",
  "Înapoi la Meniu": "Back to menu",
  "Caută lecții, antene, cybersecurity...": "Search lessons, antennas, cybersecurity...",
};

const RO_KEYS: Record<string, string> = {
  "Învățare": "nav.learn",
  "Pregătire ANCOM": "nav.exam",
  "Radioamatorism": "nav.radio",
  "Resurse": "nav.resources",
  "Lecții de Bază": "nav.lessonBasics",
  "Microcontrollere & PCB": "nav.microcontrollers",
  "Unelte & Ghiduri": "nav.toolsGuides",
  "Cursuri Specializate": "nav.specializedCourses",
  "Vulnerabilități & Atacuri": "nav.vulnerabilities",
  "Hardware & Defensivă": "nav.defensiveHardware",
  "Simulări & Teste": "nav.simulations",
  "Materiale Studiul Examenului": "nav.examMaterials",
  "Echipamente & Instrumente": "nav.equipment",
  "Ghiduri & Licențiere": "nav.licensing",
  "Portofoliu & Instrumente": "nav.portfolioTools",
  "Comunitate & Conținut": "nav.communityContent",
  "Informații Reznex": "nav.reznexInfo",
};

/* ─────────────────────────────────────────────────────────────────────────
   Sistem vizual (același ca pe Home / Projects / Profil / Cont):
   - material translucid pentru bară și panouri (blur + saturate),
     cu variantă solidă pentru prefers-reduced-transparency
   - galben doar pe acțiunea principală și ca "pad" mic pe badge-uri
   - spring critic (fără overshoot) pentru tot ce apare / dispare
   ───────────────────────────────────────────────────────────────────────── */

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950";

const SOLID_IF_REDUCED =
  "[@media(prefers-reduced-transparency:reduce)]:bg-[#fbfbfd] [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none";

const BLUR = "backdrop-blur-2xl backdrop-saturate-150";

const SPRING = { type: "spring" as const, bounce: 0, duration: 0.4 };

const PRESS = "transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] active:duration-75";

const CTA_BTN =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#facc15] font-semibold tracking-[-0.01em] text-zinc-950 " +
  "transition-[transform,background-color] duration-200 ease-out active:scale-[0.97] active:duration-75 " +
  "[@media(hover:hover)]:hover:bg-[#eab308] " +
  FOCUS;

/* Cât așteaptă meniul înainte să se închidă după ce cursorul pleacă, și cât înainte să se deschidă la prima trecere. */
const CLOSE_DELAY = 140;
const OPEN_INTENT_DELAY = 70;

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';

function getInitial(label?: string | null) {
  if (!label) return "?";
  return label.trim().charAt(0).toUpperCase();
}

function Avatar({
  avatarUrl,
  label,
  size = 32,
  className = "",
}: {
  avatarUrl?: string | null;
  label?: string | null;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-950 text-white ring-2 ring-white ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatarUrl} alt={label || "Avatar"} className="h-full w-full object-cover" />
      ) : (
        <span className="font-semibold">{getInitial(label)}</span>
      )}
    </span>
  );
}

/* Badge "NOU" / "CLI": text discret + "solder pad" galben */
function NavBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#facc15]" />
      {children}
    </span>
  );
}

/* Hamburger în două linii (stil Apple) */
function MenuLines() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2 6h14M2 12h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

/* ─── Panoul mega-menu ───────────────────────────────────────────────────
   Cheia reparației: cât timp panoul rulează animația de ieșire, `useIsPresent`
   e false. Atunci îl facem transparent pentru cursor (pointer-events-none), ca
   un panou care dispare să nu poată fi "atins" și redeschis din greșeală.
   Spațiul dintre bară și panou e umplut cu `pt-2` (pod invizibil), ca trecerea
   cursorului de la buton la panou să nu închidă meniul. */
function MegaPanel({
  category,
  onPointerEnter,
  onNavigate,
  openLabel,
  renderHref,
}: {
  category: NavCategory;
  onPointerEnter: () => void;
  onNavigate: () => void;
  openLabel: string;
  renderHref: (href: string) => string;
}) {
  const isPresent = useIsPresent();

  return (
    <motion.div
      id="mega-menu"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
      transition={SPRING}
      onPointerEnter={(e) => {
        if (isPresent && e.pointerType === "mouse") onPointerEnter();
      }}
      className={`absolute inset-x-5 top-full mx-auto hidden max-w-[1120px] pt-2 sm:inset-x-8 xl:block ${
        isPresent ? "" : "pointer-events-none"
      }`}
    >
      <div
        className={`rounded-[32px] border border-black/[0.06] bg-[#fbfbfd]/95 shadow-[0_30px_80px_rgba(0,0,0,0.2)] dark:border-white/[0.08] dark:bg-[#121215]/95 dark:shadow-[0_30px_80px_rgba(0,0,0,0.6)] ${BLUR} ${SOLID_IF_REDUCED}`}
      >
        {/* Conținutul se schimbă cu un fade scurt când treci de la o categorie la alta, fără să se repună tot panoul */}
        <motion.div
          key={category.href}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18 }}
          className="px-8 pb-7 pt-7"
        >
          <div
            className="grid gap-x-10 gap-y-8"
            style={{ gridTemplateColumns: `repeat(${category.columns.length}, minmax(0, 1fr))` }}
          >
            {category.columns.map((col, idx) => (
              <div key={idx}>
                <h3 className="mb-2 px-2 text-[12px] font-semibold text-zinc-500 dark:text-zinc-400">{col.title}</h3>
                <ul className="space-y-0.5">
                  {col.links.map((link) => {
                    const LinkIcon = link.icon;
                    return (
                      <li key={link.name}>
                        <Link
                          href={renderHref(link.href)}
                          onClick={onNavigate}
                          className={`group flex items-center gap-3 rounded-2xl px-2 py-2 [@media(hover:hover)]:hover:bg-black/[0.04] dark:[@media(hover:hover)]:hover:bg-white/[0.06] ${PRESS} ${FOCUS}`}
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f5f5f7] text-zinc-900 dark:bg-white/[0.08] dark:text-zinc-100">
                            <LinkIcon size={17} />
                          </span>
                          <span className="min-w-0 flex-1 truncate text-[15px] font-medium tracking-[-0.01em] text-zinc-950 dark:text-white">
                            {link.name}
                          </span>
                          {link.badge && <NavBadge>{link.badge}</NavBadge>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
            <Link
              href={renderHref(category.href)}
              onClick={onNavigate}
              className={`group inline-flex items-center rounded-md text-[14px] font-medium text-zinc-950 dark:text-zinc-100 ${FOCUS}`}
            >
              {openLabel} {category.name}
              <ChevronRight
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className="ml-0.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* Voalul de sub bară: estompează pagina cât timp meniul e deschis.
   La fel ca panoul, nu primește evenimente de cursor cât timp dispare. */
function MegaScrim({ onPointerEnter, onClick }: { onPointerEnter: () => void; onClick: () => void }) {
  const isPresent = useIsPresent();
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onPointerEnter={(e) => {
        if (isPresent && e.pointerType === "mouse") onPointerEnter();
      }}
      onClick={onClick}
      className={`fixed inset-0 z-[99] hidden bg-zinc-950/25 dark:bg-black/60 backdrop-blur-xl backdrop-saturate-150 xl:block ${
        isPresent ? "" : "pointer-events-none"
      }`}
    />
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  /* Păstrăm href-ul categoriei (stabil), nu numele localizat: schimbarea limbii nu mai strică meniul deschis */
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobileCategory, setActiveMobileCategory] = useState<NavCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const { user } = useAuth();
  const { locale } = useLocale();
  const t = useTranslations();
  const pathname = usePathname();

  const menuRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const sheetScrollRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const sheetCloseRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRef = useRef<string | null>(null);
  const lastPointerType = useRef<string>("mouse");
  const wasOpen = useRef(false);

  useEffect(() => {
    activeRef.current = activeDropdown;
  }, [activeDropdown]);

  const [profile, setProfile] = useState<{ username: string; avatarUrl: string }>({
    username: "",
    avatarUrl: "",
  });

  const allLinks = useMemo(() => {
    const links: NavLink[] = [];
    CATEGORIES.forEach((cat) => {
      cat.columns.forEach((col) => {
        col.links.forEach((l) => {
          links.push({ ...l, categoryName: cat.name });
        });
      });
    });
    return links;
  }, []);

  const filteredLinks = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allLinks.filter(
      (l) => l.name.toLowerCase().includes(q) || (l.categoryName && l.categoryName.toLowerCase().includes(q))
    );
  }, [searchQuery, allLinks]);

  useEffect(() => {
    let active = true;
    async function loadProfile() {
      if (!user) {
        setProfile({ username: "", avatarUrl: "" });
        return;
      }
      const { data, error } = await supabase
        .from("profiles")
        .select("username, avatar_url")
        .eq("id", user.id)
        .maybeSingle();

      if (!active) return;
      if (error) return;
      setProfile({
        username: data?.username || "",
        avatarUrl: data?.avatar_url || "",
      });
    }

    loadProfile();
    return () => { active = false; };
  }, [user?.id]);

  const displayName = profile.username || user?.email || "";
  const localizedHref = (href: string) => href;

  const localizeNavText = (value: string) => {
    if (locale === "en" && EN_LABELS[value]) return EN_LABELS[value];
    const key = RO_KEYS[value];
    return key ? t(key, value) : value;
  };

  const localizedCategories = CATEGORIES.map((category) => ({
    ...category,
    name: localizeNavText(category.name),
    columns: category.columns.map((column) => ({
      ...column,
      title: localizeNavText(column.title),
      links: column.links.map((link) => ({
        ...link,
        name: localizeNavText(link.name),
        badge: link.badge === "NOU" ? t("nav.new", link.badge) : link.badge,
      })),
    })),
  }));

  const localizedQuickLinks = QUICK_ACCES_LINKS.map((link) => ({
    ...link,
    name: localizeNavText(link.name),
    badge: link.badge === "NOU" ? t("nav.new", link.badge) : link.badge,
  }));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setOpen(false);
        setActiveMobileCategory(null);
        setSearchQuery("");
      } else {
        setActiveDropdown(null);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* Blocăm derularea paginii cât timp sheet-ul mobil e deschis */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  /* Focus: la deschidere mutăm focusul în sheet, la închidere îl întoarcem pe butonul care l-a deschis */
  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => sheetCloseRef.current?.focus());
      wasOpen.current = true;
      return () => cancelAnimationFrame(id);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      menuBtnRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  /* Capcană de focus în sheet (Tab / Shift+Tab rămân înăuntru) */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !sheetRef.current) return;
      const items = Array.from(sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (current === first || !sheetRef.current.contains(current))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || !sheetRef.current.contains(current))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  /* La schimbarea nivelului în sheet, revenim sus în listă */
  useEffect(() => {
    sheetScrollRef.current?.scrollTo({ top: 0 });
  }, [activeMobileCategory]);

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setActiveDropdown(null);
        setOpen(false);
        setActiveMobileCategory(null);
        setSearchQuery("");
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenuOpen(false);
    setActiveDropdown(null);
    setActiveMobileCategory(null);
    setSearchQuery("");
  }, [pathname]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (openTimer.current) clearTimeout(openTimer.current);
    },
    []
  );

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setOpen(false);
    setMenuOpen(false);
    setActiveMobileCategory(null);
  };

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  /* Hover-intent doar pentru mouse; touch și tastatură folosesc click.
     - Dacă un meniu e deja deschis, comutăm instant între categorii.
     - Dacă nu, așteptăm o clipă scurtă ca o trecere accidentală peste bară să nu deschidă nimic. */
  const clearTimers = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (openTimer.current) clearTimeout(openTimer.current);
    closeTimer.current = null;
    openTimer.current = null;
  };

  const openDropdown = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
    if (activeRef.current) {
      if (openTimer.current) clearTimeout(openTimer.current);
      setActiveDropdown(id);
      return;
    }
    if (openTimer.current) clearTimeout(openTimer.current);
    openTimer.current = setTimeout(() => setActiveDropdown(id), OPEN_INTENT_DELAY);
  };

  const scheduleClose = () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    openTimer.current = null;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveDropdown(null), CLOSE_DELAY);
  };

  const closeDropdownNow = () => {
    clearTimers();
    setActiveDropdown(null);
  };

  const closeSheet = () => {
    setOpen(false);
    setActiveMobileCategory(null);
    setSearchQuery("");
  };

  /* Swipe-back pe nivelul 2: proiectăm poziția finală din viteză (momentum) */
  const handleSubmenuDragEnd = (_: unknown, info: PanInfo) => {
    const projected = info.offset.x + info.velocity.x * 0.2;
    if (projected > 90) setActiveMobileCategory(null);
  };

  const openCategory = localizedCategories.find((c) => c.href === activeDropdown) || null;

  const t2 = (ro: string, en: string) => (locale === "en" ? en : ro);


  return (
    <>
      <nav
        data-site-chrome
        ref={navRef}
        className={`fixed left-0 right-0 top-0 z-[100] transition-[background-color,box-shadow] duration-300 ${BLUR} ${SOLID_IF_REDUCED} ${
          openCategory
            ? "bg-[#fbfbfd]/95 shadow-[0_1px_0_rgba(0,0,0,0.08)] dark:bg-zinc-900/95 "
            : scrolled
            ? "bg-[#fbfbfd]/85 shadow-[0_1px_0_rgba(0,0,0,0.06)] dark:bg-zinc-900/85 "
            : "bg-[#fbfbfd]/70 shadow-[0_1px_0_rgba(0,0,0,0)] dark:bg-zinc-900/70 "
        }`}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") scheduleClose();
        }}
      >
        <div className="site-navigation-inner mx-auto px-5 sm:px-8 2xl:px-10">
          <div
            className={`flex items-center justify-between gap-4 transition-[height] duration-300 ease-out xl:grid xl:grid-cols-[auto_1fr_auto] xl:gap-6 2xl:gap-10 ${
              scrolled ? "h-[60px]" : "h-[68px]"
            }`}
          >
            {/* Logo */}
            <div className="navbar-brand shrink-0 justify-self-start">
            <Link
              href={localizedHref("/")}
              className={`navbar-brand-link rounded-md ${FOCUS}`}
              aria-label="Reznex"
            >
              <Image
                src="/logo.png"
                alt="Reznex"
                width={1536}
                height={1024}
                priority
                className="navbar-brand-image mix-blend-multiply"
              />
            </Link>
            </div>

            {/* Navigare desktop */}
            <div className="hidden items-center justify-self-center gap-0.5 whitespace-nowrap xl:flex">
              <Link
                href={localizedHref("/")}
                onPointerEnter={(e) => e.pointerType === "mouse" && scheduleClose()}
                className={`inline-flex h-9 items-center rounded-full px-2.5 text-[13px] 2xl:px-3.5 font-medium tracking-[-0.01em] ${PRESS} ${FOCUS} ${
                  pathname === "/"
                    ? "bg-black/[0.06] text-zinc-950 dark:bg-white/[0.08] dark:text-white"
                    : "text-zinc-600 [@media(hover:hover)]:hover:text-zinc-950 dark:text-zinc-400 dark:[@media(hover:hover)]:hover:text-white"
                }`}
              >
                {t("nav.home", "Acasă")}
              </Link>

              {localizedCategories.map((cat) => {
                const active = isActive(localizedHref(cat.href));
                const isOpen = activeDropdown === cat.href;

                return (
                  <button
                    key={cat.href}
                    type="button"
                    onPointerDown={(e) => { lastPointerType.current = e.pointerType; }}
                    onClick={(e) => {
                      clearTimers();
                      /* Mouse: meniul s-a deschis deja la hover, un click nu trebuie să-l închidă.
                         Touch și tastatură (detail 0): comută deschis / închis. */
                      if (e.detail > 0 && lastPointerType.current === "mouse") setActiveDropdown(cat.href);
                      else setActiveDropdown(isOpen ? null : cat.href);
                    }}
                    onPointerEnter={(e) => e.pointerType === "mouse" && openDropdown(cat.href)}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? "mega-menu" : undefined}
                    className={`inline-flex h-9 items-center gap-1 rounded-full px-2.5 text-[13px] 2xl:px-3.5 font-medium tracking-[-0.01em] ${PRESS} ${FOCUS} ${
                      active || isOpen
                        ? "bg-black/[0.06] text-zinc-950 dark:bg-white/[0.08] dark:text-white"
                        : "text-zinc-600 [@media(hover:hover)]:hover:text-zinc-950 dark:text-zinc-400 dark:[@media(hover:hover)]:hover:text-white"
                    }`}
                  >
                    {cat.name}
                    <ChevronDown
                      size={13}
                      strokeWidth={2.25}
                      aria-hidden="true"
                      className={`transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Acțiuni desktop */}
            <div data-rezai-navigation className="hidden items-center justify-self-end gap-2 xl:flex 2xl:gap-3" onPointerEnter={(e) => e.pointerType === "mouse" && scheduleClose()}>
              <RezAILauncher compact />
              <NavigationLanguageToggle />
              <NavigationPreferences />

              {!user ? (
                <AuthActionLink className={`${CTA_BTN} h-10 shrink-0 whitespace-nowrap px-4 text-[13px]`}>
                  <UserPlus size={15} strokeWidth={2} aria-hidden="true" />
                  {locale === "en" ? "Join for free" : "Intră gratuit"}
                </AuthActionLink>
              ) : (
                <div className="relative" ref={menuRef}>
                  <button
                    type="button"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    className={`flex items-center gap-2 rounded-full bg-black/[0.05] py-1 pl-1 pr-3 [@media(hover:hover)]:hover:bg-black/[0.09] dark:bg-white/[0.08] dark:[@media(hover:hover)]:hover:bg-white/[0.12] ${PRESS} ${FOCUS}`}
                  >
                    <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={30} />
                    <span className="max-w-[110px] truncate text-[13px] font-medium text-zinc-900 dark:text-zinc-100">{displayName}</span>
                    <ChevronDown
                      size={13}
                      strokeWidth={2.25}
                      aria-hidden="true"
                      className={`text-zinc-500 transition-transform duration-300 ease-out  dark:text-zinc-400 ${menuOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence>
                    {menuOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, scale: 0.96, y: -6 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -6 }}
                        transition={SPRING}
                        style={{ transformOrigin: "top right" }}
                        className={`absolute right-0 top-full z-50 mt-3 w-72 rounded-[24px] bg-white/85 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:bg-[#161619]/90 dark:border dark:border-white/10 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6)] [@media(prefers-reduced-transparency:reduce)]:bg-white dark:[@media(prefers-reduced-transparency:reduce)]:bg-[#161619] [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none`}
                      >
                        <div className="flex items-center gap-3 rounded-2xl bg-[#f5f5f7] p-3 dark:bg-white/[0.05]">
                          <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={40} />
                          <div className="min-w-0">
                            <p className="truncate text-[15px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-white">{displayName}</p>
                            <p className="mt-0.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-zinc-500 dark:text-zinc-400">
                              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#facc15]" />
                              {localizeNavText("Membru")}
                            </p>
                          </div>
                        </div>

                        <div className="mt-1 space-y-0.5">
                          {[
                            { href: "/account", icon: <User size={18} strokeWidth={1.75} />, label: localizeNavText("Contul meu") },
                            { href: "/api-key", icon: <ApiKeySyncIcon className="h-[18px] w-[18px]" />, label: localizeNavText("Chei API & Sincronizare") },
                            { href: "/terminal", icon: <TerminalCliIcon className="h-[18px] w-[18px]" />, label: "Reznex CLI Terminal" },
                            { href: "/sugestii", icon: <Lightbulb size={18} strokeWidth={1.75} />, label: locale === "en" ? "Suggest a Feature" : "Sugestii Platformă" },
                            { href: "/invite", icon: <ShareNodesIcon className="h-[18px] w-[18px]" />, label: locale === "en" ? "Invite a Friend" : "Invită un prieten" },
                          ].map((item) => (
                            <Link
                              key={item.href}
                              href={localizedHref(item.href)}
                              role="menuitem"
                              onClick={() => setMenuOpen(false)}
                              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-zinc-900 [@media(hover:hover)]:hover:bg-black/[0.05] dark:text-zinc-100 dark:[@media(hover:hover)]:hover:bg-white/[0.06] ${PRESS} ${FOCUS}`}
                            >
                              <span className="text-zinc-600 dark:text-zinc-400" aria-hidden="true">{item.icon}</span>
                              {item.label}
                            </Link>
                          ))}
                        </div>

                        <div className="mx-3 my-1 h-px bg-zinc-200/80 dark:bg-white/10" />

                        <button
                          type="button"
                          onClick={handleLogout}
                          role="menuitem"
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-rose-600 [@media(hover:hover)]:hover:bg-rose-50 dark:text-rose-400 dark:[@media(hover:hover)]:hover:bg-rose-500/10 ${PRESS} ${FOCUS}`}
                        >
                          <LogOut size={18} strokeWidth={1.75} aria-hidden="true" />
                          {localizeNavText("Deconectare")}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Acțiuni mobil */}
            <div data-rezai-navigation className="flex shrink-0 items-center gap-1.5 sm:gap-3 xl:hidden">
              <RezAILauncher compact />
              <NavigationLanguageToggle />
              {user && (
                <Link
                  href={localizedHref("/account")}
                  aria-label={localizeNavText("Contul meu")}
                  className={`hidden min-[400px]:flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-150 active:scale-[0.96] ${FOCUS}`}
                >
                  <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={36} />
                </Link>
              )}
              <button
                ref={menuBtnRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-label={t2("Deschide meniul", "Open menu")}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-zinc-900 dark:bg-white/[0.08] dark:text-zinc-100 ${PRESS} ${FOCUS}`}
              >
                <MenuLines />
              </button>
            </div>
          </div>
        </div>

        {/* Panou mega-menu desktop */}
        <AnimatePresence>
          {openCategory && (
            <MegaPanel
              key="mega"
              category={openCategory}
              onPointerEnter={() => openDropdown(openCategory.href)}
              onNavigate={closeDropdownNow}
              openLabel={t2("Deschide", "Open")}
              renderHref={localizedHref}
            />
          )}
        </AnimatePresence>
      </nav>

      {/* Voalul de sub bară */}
      <AnimatePresence>
        {openCategory && <MegaScrim key="scrim" onPointerEnter={scheduleClose} onClick={closeDropdownNow} />}
      </AnimatePresence>

      {/* --- MENIU MOBIL: sheet full-screen, material translucid --- */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-sheet"
            id="mobile-menu"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label={t2("Meniu", "Menu")}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={SPRING}
            style={{ paddingTop: "env(safe-area-inset-top)" }}
            className={`fixed inset-0 z-[999999] flex h-[100dvh] flex-col bg-[#fbfbfd]/95 backdrop-blur-2xl backdrop-saturate-150 dark:bg-[#09090b]/98 dark:text-zinc-100 xl:hidden ${SOLID_IF_REDUCED}`}
          >
            {/* Antet */}
            <div className="flex h-16 shrink-0 items-center justify-between px-5">
              {activeMobileCategory ? (
                <button
                  type="button"
                  onClick={() => setActiveMobileCategory(null)}
                  className={`flex h-10 items-center gap-1.5 rounded-full text-[15px] font-medium text-zinc-950 dark:text-zinc-100 ${PRESS} ${FOCUS}`}
                >
                  <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
                  {localizeNavText("Înapoi la Meniu")}
                </button>
              ) : (
                <Link href={localizedHref("/")} onClick={closeSheet} className={`flex h-full items-center rounded-md ${FOCUS}`} aria-label="Reznex">
                  <div className="relative flex h-16 w-44 items-center justify-start">
                    <Image
                      src="/logo.png"
                      alt="Reznex"
                      fill
                      priority
                      className="origin-left scale-125 object-contain object-left mix-blend-multiply"
                    />
                  </div>
                </Link>
              )}

              <button
                ref={sheetCloseRef}
                type="button"
                onClick={closeSheet}
                aria-label={t2("Închide", "Close")}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/[0.06] text-zinc-900 dark:bg-white/[0.08] dark:text-zinc-100 ${PRESS} ${FOCUS}`}
              >
                <X size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Căutare */}
            <div className="shrink-0 px-5 pb-3">
              <div className="relative">
                <Search
                  size={18}
                  strokeWidth={2}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
                  aria-hidden="true"
                />
                <label htmlFor="nav-search" className="sr-only">
                  {localizeNavText("Caută lecții, antene, cybersecurity...")}
                </label>
                <input
                  id="nav-search"
                  type="search"
                  enterKeyHint="search"
                  autoComplete="off"
                  placeholder={localizeNavText("Caută lecții, antene, cybersecurity...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-11 w-full rounded-full bg-black/[0.06] pl-11 pr-10 text-base text-zinc-950 placeholder:text-zinc-500 outline-none transition-shadow duration-150 focus:ring-2 focus:ring-zinc-950 dark:bg-white/[0.08] dark:text-white dark:placeholder-zinc-400 dark:focus:ring-white/20 [&::-webkit-search-cancel-button]:appearance-none dark:placeholder:text-zinc-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label={t2("Șterge căutarea", "Clear search")}
                    className={`absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-zinc-500  dark:text-zinc-400 ${FOCUS}`}
                  >
                    <X size={15} strokeWidth={2} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Corp derulabil */}
            <div ref={sheetScrollRef} className="relative flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 pb-6">
              {searchQuery.trim() !== "" ? (
                /* Rezultate căutare */
                <div role="status" aria-live="polite">
                  <p className="mb-3 mt-2 px-1 text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                    {t2("Rezultate Căutare", "Search Results")} ({filteredLinks.length})
                  </p>
                  {filteredLinks.length === 0 ? (
                    <p className="py-10 text-center text-[17px] text-zinc-500 dark:text-zinc-400">
                      {t2("Niciun rezultat găsit pentru", "No results found for")} „{searchQuery}”
                    </p>
                  ) : (
                    <ul className="divide-y divide-zinc-200/70 overflow-hidden rounded-[22px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/[0.08] dark:divide-white/[0.06]">
                      {filteredLinks.map((link) => {
                        const LinkIcon = link.icon;
                        return (
                          <li key={link.href + link.name}>
                            <Link
                              href={localizedHref(link.href)}
                              onClick={closeSheet}
                              className={`flex items-center gap-3 px-4 py-3.5 active:bg-black/[0.05] dark:active:bg-white/[0.06] ${FOCUS}`}
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-zinc-900 dark:bg-white/[0.08] dark:text-zinc-100">
                                <LinkIcon size={16} />
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[17px] font-medium tracking-[-0.01em] text-zinc-950 dark:text-white">
                                {localizeNavText(link.name)}
                              </span>
                              <span className="shrink-0 text-[12px] text-zinc-500 dark:text-zinc-400">{localizeNavText(link.categoryName || "")}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  {!activeMobileCategory ? (
                    /* NIVEL 1 */
                    <motion.div
                      key="root"
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                      className="space-y-7 pt-1"
                    >
                      {user && (
                        <Link
                          href={localizedHref("/account")}
                          onClick={closeSheet}
                          className={`flex items-center gap-3 rounded-[22px] bg-[#f5f5f7] p-4 dark:bg-[#121215] dark:border dark:border-white/[0.08] ${PRESS} active:scale-[0.985] ${FOCUS}`}
                        >
                          <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={44} />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[17px] font-semibold tracking-[-0.01em] text-zinc-950 dark:text-white">{displayName}</p>
                            <p className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] text-zinc-500 dark:text-zinc-400">
                              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#facc15]" />
                              {t2("Membru al comunității", "Community member")}
                            </p>
                          </div>
                          <ChevronRight size={18} strokeWidth={2} className="shrink-0 text-zinc-300 dark:text-zinc-600" aria-hidden="true" />
                        </Link>
                      )}

                      {/* Acces rapid */}
                      <section aria-label={t2("Acces Rapid", "Quick Access")}>
                        <h2 className="mb-3 px-1 text-[13px] font-semibold text-zinc-500 dark:text-zinc-400">{t2("Acces Rapid", "Quick Access")}</h2>
                        <div className="grid grid-cols-2 gap-3">
                          {localizedQuickLinks.map((quick) => {
                            const QIcon = quick.icon;
                            return (
                              <Link
                                key={quick.href}
                                href={localizedHref(quick.href)}
                                onClick={closeSheet}
                                className={`flex min-h-[96px] flex-col justify-between rounded-[22px] bg-[#f5f5f7] p-4 dark:bg-[#121215] dark:border dark:border-white/[0.08] ${PRESS} active:scale-[0.97] ${FOCUS}`}
                              >
                                <span className="flex items-center justify-between">
                                  <QIcon size={22} className="h-[22px] w-[22px] shrink-0 text-zinc-900 dark:text-zinc-100" />
                                  {quick.badge && <NavBadge>{quick.badge}</NavBadge>}
                                </span>
                                <span className="mt-3 text-[15px] font-semibold leading-snug tracking-[-0.01em] text-zinc-950 dark:text-white">
                                  {quick.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </section>

                      {/* Categorii: tipografie mare, fără decor */}
                      <section aria-label={t2("Categorii", "Categories")}>
                        <h2 className="mb-1 px-1 text-[13px] font-semibold text-zinc-500 dark:text-zinc-400">{t2("Categorii", "Categories")}</h2>
                        <ul className="divide-y divide-zinc-200/80 dark:divide-white/[0.06]">
                          <li>
                            <Link
                              href={localizedHref("/")}
                              onClick={closeSheet}
                              className={`flex items-center justify-between px-1 py-4 active:opacity-60 ${FOCUS}`}
                            >
                              <span className="text-[1.5rem] font-semibold leading-none tracking-[-0.03em] text-zinc-950 dark:text-white">
                                {t("nav.home", "Acasă")}
                              </span>
                            </Link>
                          </li>
                          {localizedCategories.map((cat) => (
                            <li key={cat.href}>
                              <button
                                type="button"
                                onClick={() => setActiveMobileCategory(cat)}
                                className={`flex w-full items-center justify-between px-1 py-4 text-left active:opacity-60 ${FOCUS}`}
                              >
                                <span className="text-[1.5rem] font-semibold leading-none tracking-[-0.03em] text-zinc-950 dark:text-white">
                                  {cat.name}
                                </span>
                                <ChevronRight size={20} strokeWidth={2} className="text-zinc-300 dark:text-zinc-600" aria-hidden="true" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </section>
                    </motion.div>
                  ) : (
                    /* NIVEL 2: drill-down, cu swipe-back (rubber band spre dreapta) */
                    <motion.div
                      key={activeMobileCategory.href}
                      initial={{ opacity: 0, x: 32 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 32 }}
                      transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                      drag="x"
                      dragDirectionLock
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={{ left: 0, right: 0.6 }}
                      onDragEnd={handleSubmenuDragEnd}
                      className="space-y-7 pt-1"
                    >
                      <div className="flex items-center gap-3 px-1">
                        <activeMobileCategory.icon size={26} className="text-zinc-900 dark:text-zinc-100" />
                        <h2 className="text-[2rem] font-semibold leading-none tracking-[-0.035em] text-zinc-950 dark:text-white">
                          {activeMobileCategory.name}
                        </h2>
                      </div>

                      {activeMobileCategory.columns.map((col, idx) => (
                        <section key={idx} aria-label={col.title}>
                          <h3 className="mb-2 px-1 text-[13px] font-semibold text-zinc-500 dark:text-zinc-400">{col.title}</h3>
                          <ul className="divide-y divide-zinc-200/70 overflow-hidden rounded-[22px] bg-[#f5f5f7] dark:bg-[#121215] dark:border dark:border-white/[0.08] dark:divide-white/[0.06]">
                            {col.links.map((link) => {
                              const LinkIcon = link.icon;
                              return (
                                <li key={link.name}>
                                  <Link
                                    href={localizedHref(link.href)}
                                    onClick={closeSheet}
                                    className={`flex items-center gap-3 px-4 py-3.5 transition-colors duration-100 active:bg-black/[0.05] dark:active:bg-white/[0.06] ${FOCUS}`}
                                  >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-zinc-900 dark:bg-white/[0.08] dark:text-zinc-100">
                                      <LinkIcon size={16} />
                                    </span>
                                    <span className="min-w-0 flex-1 truncate text-[17px] font-medium tracking-[-0.01em] text-zinc-950 dark:text-white">
                                      {link.name}
                                    </span>
                                    {link.badge && <NavBadge>{link.badge}</NavBadge>}
                                    <ChevronRight size={16} strokeWidth={2} className="shrink-0 text-zinc-300 dark:text-zinc-600" aria-hidden="true" />
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </section>
                      ))}

                      <Link
                        href={localizedHref(activeMobileCategory.href)}
                        onClick={closeSheet}
                        className={`group inline-flex items-center rounded-md px-1 text-[15px] font-medium text-zinc-950 dark:text-zinc-100 ${FOCUS}`}
                      >
                        {t2("Deschide", "Open")} {activeMobileCategory.name}
                        <ChevronRight size={17} strokeWidth={2} aria-hidden="true" className="ml-0.5" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>

            {/* Subsol: acțiunea principală mereu la îndemână */}
            <div className="shrink-0 border-t border-black/[0.06] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 dark:border-white/[0.08]">
              <div className="mb-4"><NavigationPreferences mobile /></div>
              {!user ? (
                <AuthActionLink onContinue={() => setOpen(false)} className={`${CTA_BTN} h-12 w-full text-[15px]`}>
                  {locale === "en" ? "Join Reznex for free" : "Intră gratuit în Reznex"}
                </AuthActionLink>
              ) : (
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#f5f5f7] text-[15px] font-semibold text-rose-600 dark:bg-[#18181b] dark:text-rose-400 ${PRESS} ${FOCUS}`}
                >
                  <LogOut size={18} strokeWidth={2} aria-hidden="true" />
                  {localizeNavText("Deconectare")}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div data-site-chrome className="h-[68px]" />
    </>
  );
}
