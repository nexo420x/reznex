"use client";

import Image from "next/image";
import { useState, useEffect, useRef, ElementType, useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, LogOut, UserPlus, User, Home,
  GraduationCap, Cpu, FileText, ChevronRight, ChevronDown,
  BookOpen, GitCompare, Radio, Sparkles, Award,
  Layers, FileCode, Search, ArrowLeft, Zap, Smile, Lightbulb, Key
} from "lucide-react";
import HapticsToggle from "@/components/HapticsToggle";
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
  FortificationGhidLessonIcon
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
        { name: "Memes", href: "/memes", icon: Smile },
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
  { name: "Sugestii Platformă", href: "/sugestii", icon: Lightbulb, badge: "NOU" },
  { name: "Antene & Sisteme RF", href: "/antene", icon: AntennaRfIcon, badge: "NOU" },
  { name: "Reznex Vault", href: "/vault", icon: PortfolioGenerateIcon, badge: "NOU" },
  { name: "Simulare ANCOM", href: "/pregatire/simulare", icon: AncomBadgeIcon },
];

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
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-950 text-white shadow-sm border border-white/30 transition-transform duration-200 hover:scale-105 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {avatarUrl ? (
        <img src={avatarUrl} alt={label || "Avatar"} className="h-full w-full object-cover" />
      ) : (
        <span className="font-black text-[#facc15] tracking-wider">{getInitial(label)}</span>
      )}
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobileCategory, setActiveMobileCategory] = useState<NavCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const { user } = useAuth();
  const { locale, setLocale } = useLocale();
  const t = useTranslations();
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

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
  const localizedHref = (href: string) =>
    href;

  const localizeNavText = (value: string) => {
    if (locale === "en") {
      const englishLabels: Record<string, string> = {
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
        "Contact": "Contact",
        "Intră gratuit": "Join for free",
        "Contul meu": "My account",
        "Chei API & Sincronizare": "API Keys & Sync",
        "Deconectare": "Sign out",
        "Membru": "Member",
        "Înapoi la Meniu": "Back to menu",
        "Caută lecții, antene, cybersecurity...": "Search lessons, antennas, cybersecurity...",
      };
      if (englishLabels[value]) return englishLabels[value];
    }
    const translations: Record<string, string> = {
      "Învățare": t("nav.learn", value),
      "Pregătire ANCOM": t("nav.exam", value),
      "Radioamatorism": t("nav.radio", value),
      "Resurse": t("nav.resources", value),
      "Lecții de Bază": t("nav.lessonBasics", value),
      "Microcontrollere & PCB": t("nav.microcontrollers", value),
      "Unelte & Ghiduri": t("nav.toolsGuides", value),
      "Cursuri Specializate": t("nav.specializedCourses", value),
      "Vulnerabilități & Atacuri": t("nav.vulnerabilities", value),
      "Hardware & Defensivă": t("nav.defensiveHardware", value),
      "Simulări & Teste": t("nav.simulations", value),
      "Materiale Studiul Examenului": t("nav.examMaterials", value),
      "Echipamente & Instrumente": t("nav.equipment", value),
      "Ghiduri & Licențiere": t("nav.licensing", value),
      "Portofoliu & Instrumente": t("nav.portfolioTools", value),
      "Comunitate & Conținut": t("nav.communityContent", value),
      "Informații Reznex": t("nav.reznexInfo", value),
    };
    return translations[value] ?? value;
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
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
        setActiveMobileCategory(null);
        setSearchQuery("");
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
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
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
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

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setOpen(false);
    setMenuOpen(false);
    setActiveMobileCategory(null);
  };

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <>
      <nav data-site-chrome
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-white/40 hover:bg-white/90 backdrop-blur-2xl border-b border-white/50 shadow-[0_8px_32px_0_rgba(0,0,0,0.06)] py-2.5"
            : "bg-white/35 hover:bg-white/85 backdrop-blur-xl border-b border-white/40 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">

            {/* LOGO DESKTOP & MOBILE HEADER */}
            <Link href={localizedHref("/")} className="flex items-center gap-2 group transition-transform duration-300 hover:scale-105">
              <Image
                src="/logo.png"
                alt="Reznex"
                width={200}
                height={190}
                priority
                className="h-28 w-auto object-contain mix-blend-multiply"
              />
            </Link>

            {/* DESKTOP NAVIGATION BAR */}
            <div className="hidden lg:flex items-center gap-1 bg-white/40 hover:bg-white/80 backdrop-blur-md p-1.5 rounded-full border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] transition-all duration-300">
              <Link
                href={localizedHref("/")}
                className={`px-3.5 py-2 text-xs font-extrabold tracking-tight rounded-full transition-all duration-200 ${
                  pathname === "/"
                    ? "bg-zinc-950 text-white shadow-md"
                    : "text-zinc-800 hover:text-zinc-950 hover:bg-white/80"
                }`}
              >
                {t("nav.home", "Acasă")}
              </Link>

              {localizedCategories.map((cat) => {
                const active = isActive(localizedHref(cat.href));
                const isOpen = activeDropdown === cat.name;
                const CatIcon = cat.icon;

                return (
                  <div key={cat.name} className="relative">
                    <button
                      onClick={() => setActiveDropdown(isOpen ? null : cat.name)}
                      onMouseEnter={() => setActiveDropdown(cat.name)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold tracking-tight rounded-full transition-all duration-200 ${
                        active || isOpen
                          ? "bg-zinc-950 text-white shadow-md"
                          : "text-zinc-800 hover:text-zinc-950 hover:bg-white/80"
                      }`}
                    >
                      <CatIcon size={13} className={active || isOpen ? "text-[#facc15]" : "text-zinc-600"} />
                      <span>{cat.name}</span>
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        onMouseLeave={() => setActiveDropdown(null)}
                        className="absolute left-1/2 -translate-x-1/2 mt-3 w-[680px] rounded-[2rem] border border-white/70 bg-white/95 backdrop-blur-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-200 animate-in fade-in slide-in-from-top-2 z-50"
                      >
                        <div className="grid grid-cols-3 gap-5">
                          {cat.columns.map((col, idx) => (
                            <div key={idx} className="space-y-2">
                              <h5 className="text-[10px] font-black uppercase tracking-wider text-zinc-400 px-2">
                                {col.title}
                              </h5>
                              <div className="space-y-1">
                                {col.links.map((link) => {
                                  const LinkIcon = link.icon;
                                  return (
                                    <Link
                                      key={link.name}
                                      href={localizedHref(link.href)}
                                      className="flex items-center justify-between p-2 rounded-xl text-xs font-extrabold text-zinc-800 hover:bg-zinc-100/80 hover:text-zinc-950 transition-all group"
                                    >
                                      <span className="flex items-center gap-2.5">
                                        <div className="w-7 h-7 rounded-lg bg-[#facc15]/15 text-zinc-950 flex items-center justify-center border border-[#facc15]/30 group-hover:bg-[#facc15] group-hover:border-[#eab308] transition-all duration-200 shadow-sm shrink-0">
                                          <LinkIcon size={14} className="transition-transform duration-200 group-hover:scale-110" />
                                        </div>
                                        <span>{link.name}</span>
                                      </span>
                                      {link.badge && (
                                        <span className="px-1.5 py-0.5 rounded-full bg-[#facc15] text-[9px] font-black text-black border border-[#eab308]">
                                          {link.badge}
                                        </span>
                                      )}
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* DESKTOP USER ACTIONS */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLocale(locale === "ro" ? "en" : "ro")}
                aria-label={locale === "ro" ? "Switch to English" : "Schimbă limba în română"}
                title={locale === "ro" ? "English" : "Română"}
                className="rounded-full border border-white/70 bg-white/60 px-3 py-2 text-[10px] font-black uppercase tracking-wide text-zinc-700 shadow-sm transition hover:bg-white"
              >
                {locale === "ro" ? "EN" : "RO"}
              </button>
              <HapticsToggle variant="icon" />
              {!user ? (
                <>
                  <AuthActionLink className="inline-flex items-center gap-2 rounded-full border border-[#b3ea13] bg-[#c8f044] px-5 py-2.5 text-xs font-black text-zinc-950 shadow-sm transition hover:bg-[#b5db30] active:scale-95">
 <UserPlus className="h-3.5 w-3.5"/>{locale === "en" ? "Join for free" : "Intră gratuit"}
</AuthActionLink>
                </>
              ) : (
                <div className="relative" ref={menuRef}>
                  <button
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    className="flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 rounded-full border border-white/40 bg-white/30 backdrop-blur-xl hover:bg-white/80 hover:border-white hover:shadow-md transition-all focus-visible:outline-none"
                  >
                    <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={30} className="ring-2 ring-[#facc15]" />
                    <span className="max-w-[110px] truncate text-xs font-black text-zinc-900">
                      {displayName}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-zinc-500 transition-transform duration-300 ${
                        menuOpen ? "rotate-180 text-zinc-950" : ""
                      }`}
                    />
                  </button>

                  <div
                    role="menu"
                    className={`absolute right-0 mt-3 w-64 origin-top-right rounded-3xl border border-white/60 bg-white/95 backdrop-blur-2xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-200 ease-out z-50 ${
                      menuOpen
                        ? "opacity-100 scale-100 translate-y-0"
                        : "pointer-events-none opacity-0 scale-95 -translate-y-2"
                    }`}
                  >
                    <div className="flex items-center gap-3 p-3 bg-white/50 rounded-2xl border border-white/60 mb-1 backdrop-blur-md">
                      <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={38} className="ring-2 ring-[#facc15]" />
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#facc15] text-[9px] font-black text-black uppercase tracking-wider mb-0.5 border border-[#eab308]">
                          <Sparkles size={10} /> Membru
                        </span>
                        <p className="truncate text-xs font-black text-zinc-950">{displayName}</p>
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <Link
                        href={localizedHref("/account")}
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-extrabold text-zinc-800 rounded-2xl hover:bg-white/90 hover:text-zinc-950 transition-colors"
                      >
                        <User className="h-4 w-4 text-zinc-500" />
                        Contul meu
                      </Link>

                      <Link
                        href={localizedHref("/api-key")}
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-extrabold text-zinc-800 rounded-2xl hover:bg-white/90 hover:text-zinc-950 transition-colors"
                      >
                        <ApiKeySyncIcon className="h-4 w-4 text-amber-500" />
                        Chei API & Sincronizare
                      </Link>

                      <Link
                        href={localizedHref("/terminal")}
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-extrabold text-zinc-800 rounded-2xl hover:bg-white/90 hover:text-zinc-950 transition-colors"
                      >
                        <TerminalCliIcon className="h-4 w-4 text-emerald-600" />
                        Reznex CLI Terminal
                      </Link>

                      <Link
                        href={localizedHref("/sugestii")}
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-extrabold text-zinc-800 rounded-2xl hover:bg-white/90 hover:text-zinc-950 transition-colors"
                      >
                        <Lightbulb className="h-4 w-4 text-amber-500" />
                        {locale === "en" ? "Suggest a Feature" : "Sugestii Platformă"}
                      </Link>

                      <Link
                        href={localizedHref("/invite")}
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-extrabold text-zinc-800 rounded-2xl hover:bg-white/90 hover:text-zinc-950 transition-colors"
                      >
                        <ShareNodesIcon className="h-4 w-4 text-[#eab308]" />
                        {locale === "en" ? "Invite a Friend" : "Invită un prieten"}
                      </Link>

                      <button
                        onClick={handleLogout}
                        role="menuitem"
                        className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-xs font-extrabold text-rose-600 rounded-2xl hover:bg-rose-50/80 transition-colors"
                      >
                        <LogOut className="h-4 w-4 text-rose-500" />
                        Deconectare
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* BUTTON TOGGLE MOBIL */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setLocale(locale === "ro" ? "en" : "ro")}
                aria-label={locale === "ro" ? "Switch to English" : "Schimbă limba în română"}
                className="rounded-full border border-white/70 bg-white/60 px-2.5 py-2 text-[10px] font-black uppercase text-zinc-700 shadow-sm"
              >
                {locale === "ro" ? "EN" : "RO"}
              </button>
              <HapticsToggle variant="icon" />
              {user && (
                <Link href={localizedHref("/account")} aria-label="Contul meu" className="active:scale-90 transition-transform">
                  <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={34} className="ring-2 ring-[#facc15]" />
                </Link>
              )}
              <button
                onClick={() => setOpen(!open)}
                className="flex p-2 text-zinc-800 hover:bg-white/90 rounded-full transition-all active:scale-95 border border-white/60 bg-white/50 backdrop-blur-md shadow-sm"
                aria-label={open ? "Închide meniul" : "Deschide meniul"}
                aria-expanded={open}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- MENIU MOBIL LIGHT MODE & FROSTED GLASS --- */}
      <div className={`lg:hidden fixed inset-0 transition-all duration-300 ${open ? "z-[999999] visible" : "z-[-1] invisible"}`}>
        
        {/* Backdrop Overlay Soft cu Blur */}
        <div
          onClick={() => { setOpen(false); setActiveMobileCategory(null); setSearchQuery(""); }}
          className={`absolute inset-0 bg-zinc-950/20 backdrop-blur-md transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Panou Lateral Meniu Mobil Light Mode */}
        <div
          className={`absolute top-0 right-0 h-full w-[88%] max-w-sm bg-white/95 backdrop-blur-2xl text-zinc-900 shadow-2xl flex flex-col transform transition-transform duration-300 ease-out border-l border-white/60 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          {/* Header Meniu Mobil */}
          <div className="px-5 h-14 border-b border-zinc-200/80 flex items-center justify-between shrink-0 bg-white/40 relative">
            {activeMobileCategory ? (
              <button
                onClick={() => setActiveMobileCategory(null)}
                className="flex items-center gap-2 text-xs font-black text-zinc-900 hover:text-amber-600 transition-colors z-10"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{locale === "en" ? "Back to menu" : "Înapoi la Meniu"}</span>
              </button>
            ) : (
              <Link href={localizedHref("/")} onClick={() => setOpen(false)} className="flex items-center h-full">
                <div className="relative w-44 h-16 flex items-center justify-start">
                  <Image
                    src="/logo.png"
                    alt="Reznex"
                    fill
                    priority
                    className="object-contain object-left mix-blend-multiply scale-125 origin-left"
                  />
                </div>
              </Link>
            )}

            <button
              onClick={() => { setOpen(false); setActiveMobileCategory(null); setSearchQuery(""); }}
              className="p-2 rounded-full text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 transition-colors z-10"
              aria-label={locale === "en" ? "Close" : "Închide"}
            >
              <X size={18} />
            </button>
          </div>

          {/* Căutare Rapidă (Quick Search Light) */}
          <div className="px-4 pt-3 pb-1 shrink-0">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
              <input
                type="text"
                placeholder={locale === "en" ? "Search lessons, antennas, cybersecurity..." : "Caută lecții, antene, cybersecurity..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-100/80 border border-zinc-200/80 rounded-xl pl-9 pr-8 py-2 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#facc15] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Corp Meniu Mobil (Scrollable) */}
          <div className="flex-1 overflow-y-auto px-4 py-3 relative">

            {/* REZULTATE CĂUTARE DINAMICĂ */}
            {searchQuery.trim() !== "" ? (
              <div className="space-y-2 animate-in fade-in duration-200">
                <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 px-1">
                  {locale === "en" ? "Search Results" : "Rezultate Căutare"} ({filteredLinks.length})
                </p>
                {filteredLinks.length === 0 ? (
                  <p className="text-xs text-zinc-500 px-1 py-4 text-center">
                    {locale === "en" ? "No results found for" : "Niciun rezultat găsit pentru"} &quot;{searchQuery}&quot;
                  </p>
                ) : (
                  <div className="space-y-1">
                    {filteredLinks.map((link) => {
                      const LinkIcon = link.icon;
                      return (
                        <Link
                          key={link.href + link.name}
                          href={localizedHref(link.href)}
                          onClick={() => { setOpen(false); setSearchQuery(""); }}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-100/60 hover:bg-zinc-100 text-xs font-bold text-zinc-900 transition-colors border border-zinc-200/50"
                        >
                          <span className="flex items-center gap-2.5">
                            <div className="w-6 h-6 rounded-lg bg-[#facc15]/20 text-zinc-950 flex items-center justify-center border border-[#facc15]/40 shrink-0">
                              <LinkIcon size={13} />
                            </div>
                            <span>{link.name}</span>
                          </span>
                          <span className="text-[9px] text-zinc-400 uppercase font-black">
                            {link.categoryName}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              /* NIVEL 1: VIZUALIZARE PRINCIPALĂ SAU NIVEL 2: DRILL-DOWN CATEGORIE */
              <div className="relative">
                
                {/* NIVEL 1 - MENIU PRINCIPAL */}
                <div
                  className={`transition-all duration-300 space-y-4 ${
                    activeMobileCategory
                      ? "-translate-x-full opacity-0 pointer-events-none absolute inset-x-0 top-0"
                      : "translate-x-0 opacity-100 relative"
                  }`}
                >
                  {/* Card Utilizator Light */}
                  {user ? (
                    <div className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex items-center justify-between shadow-sm">
                      <div className="flex items-center gap-3 min-w-0">
                        <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={36} className="ring-2 ring-[#facc15]" />
                        <div className="min-w-0">
                          <p className="text-xs font-black text-zinc-900 truncate">{displayName}</p>
                          <span className="text-[10px] text-amber-600 font-extrabold flex items-center gap-1">
                            <Sparkles size={9} /> {locale === "en" ? "Community member" : "Membru al comunității"}
                          </span>
                        </div>
                      </div>
                      <Link
                        href={localizedHref("/account")}
                        onClick={() => setOpen(false)}
                        className="p-2 bg-zinc-200/60 rounded-xl text-zinc-700 hover:text-zinc-950 transition-colors"
                      >
                        <User size={16} />
                      </Link>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#facc15]/20 to-amber-50/40 border border-[#facc15]/40 text-center shadow-sm">
                      <p className="text-xs font-black text-zinc-900 mb-2">{locale === "en" ? "Reznex community & tools" : "Comunitate &amp; unelte Reznex"}</p>
                      <AuthActionLink onContinue={() => setOpen(false)}
                        className="block w-full py-2 bg-[#facc15] text-black text-xs font-black rounded-xl hover:bg-[#ebd024] transition-all shadow-sm border border-[#eab308]"
                      >
                        {locale === "en" ? "Create a Free Account" : "Creează Cont Gratuit"}
                      </AuthActionLink>
                    </div>
                  )}

                  {/* Unelte Acces Rapid */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 px-1 flex items-center gap-1">
                      <Zap size={11} className="text-amber-500" /> Acces Rapid
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {localizedQuickLinks.map((quick) => {
                        const QIcon = quick.icon;
                        return (
                          <Link
                            key={quick.name}
                            href={quick.href}
                            onClick={() => setOpen(false)}
                            className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-200/70 hover:border-zinc-300 flex flex-col gap-1.5 transition-all group shadow-sm hover:shadow"
                          >
                            <div className="w-6 h-6 rounded-lg bg-[#facc15]/20 text-zinc-900 flex items-center justify-center group-hover:bg-[#facc15] transition-colors border border-[#facc15]/40 shrink-0">
                              <QIcon size={13} />
                            </div>
                            <div className="flex items-center justify-between w-full">
                              <span className="text-[11px] font-extrabold text-zinc-800 truncate">{quick.name}</span>
                              {quick.badge && (
                                <span className="px-1.5 py-0.5 rounded-full bg-[#facc15] text-[8px] font-black text-black border border-[#eab308] shrink-0">
                                  {quick.badge}
                                </span>
                              )}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Listă Categorii Principale */}
                  <div className="space-y-1 pt-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 px-1">
                      Categorii
                    </p>

                    <Link
                      href={localizedHref("/")}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl font-extrabold text-xs text-zinc-800 hover:bg-zinc-100 transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <div className="p-1.5 rounded-lg bg-zinc-100 text-zinc-700">
                          <Home size={15} />
                        </div>
                        {t("nav.home", "Acasă")}
                      </span>
                    </Link>

                    {/* ACCES DIRECT LA MODULUL ANTENE PE MOBIL */}
                    <Link
                      href={localizedHref("/antene")}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-xl font-extrabold text-xs text-zinc-950 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition-all"
                    >
                      <span className="flex items-center gap-3">
                        <div className="p-1.5 rounded-lg bg-[#facc15] text-black shrink-0 shadow-xs">
                          <AntennaRfIcon className="w-3.5 h-3.5" />
                        </div>
                        <span>Antene &amp; Sisteme RF</span>
                      </span>
                      <span className="px-1.5 py-0.5 rounded-full bg-[#facc15] text-[8px] font-black text-black border border-[#eab308]">
                        NOU
                      </span>
                    </Link>

                    {localizedCategories.map((cat) => {
                      const CatIcon = cat.icon;
                      return (
                        <button
                          key={cat.name}
                          onClick={() => setActiveMobileCategory(cat)}
                          className="w-full flex items-center justify-between p-2.5 rounded-xl font-extrabold text-xs text-zinc-800 hover:bg-zinc-100 transition-all border border-transparent hover:border-zinc-200/80"
                        >
                          <span className="flex items-center gap-3">
                            <div className="p-1.5 rounded-lg bg-[#facc15]/20 text-zinc-950 border border-[#facc15]/30 shrink-0">
                              <CatIcon size={15} />
                            </div>
                            {cat.name}
                          </span>
                          <ChevronRight size={14} className="text-zinc-400" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* NIVEL 2 - SUB-MENIU SLIDE DRILL-DOWN */}
                {activeMobileCategory && (
                  <div className="animate-in fade-in slide-in-from-right-6 duration-200 space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-zinc-200">
                      <activeMobileCategory.icon size={16} className="text-amber-600" />
                      <h3 className="text-xs font-black text-zinc-900">{activeMobileCategory.name}</h3>
                    </div>

                    {activeMobileCategory.columns.map((col, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <h4 className="text-[10px] font-black uppercase text-zinc-400 tracking-wider px-1">
                          {col.title}
                        </h4>
                        <div className="space-y-1">
                          {col.links.map((link) => {
                            const LinkIcon = link.icon;
                            return (
                              <Link
                                key={link.name}
                                href={localizedHref(link.href)}
                                onClick={() => { setOpen(false); setActiveMobileCategory(null); }}
                                className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-50 hover:bg-zinc-100 text-xs font-extrabold text-zinc-800 transition-colors border border-zinc-200/60"
                              >
                                <span className="flex items-center gap-2.5">
                                  <div className="w-6 h-6 rounded-lg bg-[#facc15]/20 text-zinc-950 flex items-center justify-center border border-[#facc15]/30 shrink-0">
                                    <LinkIcon size={13} />
                                  </div>
                                  <span>{link.name}</span>
                                </span>
                                {link.badge && (
                                  <span className="px-1.5 py-0.5 rounded-full bg-[#facc15] text-[8px] font-black text-black border border-[#eab308]">
                                    {link.badge}
                                  </span>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer Meniu Mobil */}
          <div className="p-4 border-t border-zinc-200/80 bg-white/60 shrink-0">
            <HapticsToggle variant="compact" className="w-full justify-center mb-3" />
            {!user ? (
              <div className="grid gap-2">
                <AuthActionLink onContinue={() => setOpen(false)}
                  className="py-3 text-center text-xs font-black text-zinc-950 bg-[#c8f044] rounded-xl hover:bg-[#b5db30] transition-colors border border-[#b3ea13]"
                >
                  {locale === "en" ? "Join Reznex for free" : "Intră gratuit în Reznex"}
                </AuthActionLink>
              </div>
            ) : (
              <button
                onClick={handleLogout}
                className="w-full py-2.5 flex items-center justify-center gap-2 text-xs font-extrabold text-rose-600 bg-rose-50 rounded-xl hover:bg-rose-100 transition-colors border border-rose-200/60"
              >
                <LogOut size={14} /> Deconectare
              </button>
            )}
          </div>
        </div>
      </div>

      <div data-site-chrome className="h-[68px]" />
    </>
  );
}
