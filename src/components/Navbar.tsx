"use client";

import Image from "next/image";
import { useState, useEffect, useRef, ElementType } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, LogOut, UserPlus, User, Home,
  GraduationCap, Cpu, FileText, ChevronRight, PhoneCall, ChevronDown, Handshake,
  BookOpen, GitCompare, Radio, Sparkles, Award,
  Library, Layers, FileCode, Share2, Compass, CheckCircle2
} from "lucide-react";

// --- IMPORT ICONIȚE ELECTRONICE SI RADIO CUSTOM ---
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
  QCodeIcon,
  RadiotechnicsIcon,
  RadioLegislationIcon,
  RFSafetyIcon,
  AncomBadgeIcon,
  // --- NOI ICONIȚE CUSTOM REZNEX NAVIGAȚIE ---
  PortfolioGenerateIcon,
  PortfolioVerifyIcon,
  ShareNodesIcon,
  TechArticlesIcon,
  AboutReznexIcon,
  PartnersIcon,
  ContactTerminalIcon
} from "@/components/icons/ElectronicIcons";

// --- INTERFEȚE TYPESCRIPT ---

interface NavLink {
  name: string;
  href: string;
  icon: ElementType;
  badge?: string;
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
  name: "Învățare & Hardware",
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
  name: "Resurse & Despre",
  icon: Layers,
  href: "/resurse",
  columns: [
    {
      title: "Portofoliu & Instrumente",
      links: [
        { name: "Generare Portofoliu", href: "/portofoliu", icon: PortfolioGenerateIcon, badge: "NOU" },
        { name: "Verificare Portofoliu", href: "/verify", icon: PortfolioVerifyIcon, badge: "NOU" },
        { name: "Invită un prieten", href: "/invite", icon: ShareNodesIcon, badge: "NOU" },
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
        { name: "Parteneri", href: "/parteneri", icon: PartnersIcon },
        { name: "Contact", href: "/contact", icon: ContactTerminalIcon },
      ],
    },
  ],
};

const CATEGORIES: NavCategory[] = [
  LEARN_CATEGORY,
  PREGATIRE_CATEGORY,
  RADIO_CATEGORY,
  RESURSE_CATEGORY,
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
  const [expandedMobile, setExpandedMobile] = useState<Record<string, boolean>>({});
  const [scrolled, setScrolled] = useState(false);

  const { user } = useAuth();
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const [profile, setProfile] = useState<{ username: string; avatarUrl: string }>({
    username: "",
    avatarUrl: "",
  });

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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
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
  }, [pathname]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setOpen(false);
    setMenuOpen(false);
  };

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  const toggleMobileCategory = (catName: string) => {
    setExpandedMobile((prev) => ({ ...prev, [catName]: !prev[catName] }));
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 group ${
          scrolled
            ? "bg-white/25 hover:bg-white/80 backdrop-blur-2xl border-b border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.06)] py-2.5"
            : "bg-white/35 hover:bg-white/85 backdrop-blur-xl border-b border-white/40 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">

            <Link href="/" className="flex items-center gap-2 group transition-transform duration-300 hover:scale-105">
              <Image
                src="/logo.png"
                alt="Reznex"
                width={175}
                height={170}
                priority
                className="h-24 w-auto object-contain mix-blend-multiply"
              />
            </Link>

            <div className="hidden lg:flex items-center gap-1 bg-white/30 hover:bg-white/70 backdrop-blur-md p-1.5 rounded-full border border-white/50 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] transition-all duration-300">
              <Link
                href="/"
                className={`px-3.5 py-2 text-xs font-extrabold tracking-tight rounded-full transition-all duration-200 ${
                  pathname === "/"
                    ? "bg-zinc-950 text-white shadow-md"
                    : "text-zinc-800 hover:text-zinc-950 hover:bg-white/80"
                }`}
              >
                Acasă
              </Link>

              {CATEGORIES.map((cat) => {
                const active = isActive(cat.href);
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
                        className="absolute left-1/2 -translate-x-1/2 mt-3 w-[680px] rounded-[2rem] border border-white/70 bg-white/95 backdrop-blur-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-200 animate-in fade-in slide-in-from-top-2"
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
                                      href={link.href}
                                      className="flex items-center justify-between p-2 rounded-xl text-xs font-extrabold text-zinc-800 hover:bg-zinc-100/80 hover:text-zinc-950 transition-all group"
                                    >
                                      <span className="flex items-center gap-2.5">
                                        <div className="w-7 h-7 rounded-lg bg-[#facc15]/15 text-zinc-950 flex items-center justify-center border border-[#facc15]/30 group-hover:bg-[#facc15] group-hover:border-[#eab308] transition-all duration-200 shadow-sm">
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

            <div className="hidden lg:flex items-center gap-3">
              {!user ? (
                <>
                  <Link
                    href="/login"
                    className="px-4 py-2 text-xs font-extrabold text-zinc-800 hover:text-zinc-950 hover:bg-white/40 rounded-full transition-colors backdrop-blur-sm"
                  >
                    Autentificare
                  </Link>

                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-black bg-[#facc15] hover:bg-[#ebd024] text-black rounded-full shadow-[0_8px_20px_rgba(250,204,21,0.35)] backdrop-blur-md transition-all hover:scale-105 active:scale-95 border border-[#eab308]"
                  >
                    <UserPlus className="h-3.5 w-3.5 stroke-[2.5]" />
                    Înregistrare
                  </Link>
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
                    className={`absolute right-0 mt-3 w-64 origin-top-right rounded-3xl border border-white/60 bg-white/90 backdrop-blur-2xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-200 ease-out ${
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
                        href="/account"
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-extrabold text-zinc-800 rounded-2xl hover:bg-white/90 hover:text-zinc-950 transition-colors"
                      >
                        <User className="h-4 w-4 text-zinc-500" />
                        Contul meu
                      </Link>

                      <Link
                        href="/invite"
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-extrabold text-zinc-800 rounded-2xl hover:bg-white/90 hover:text-zinc-950 transition-colors"
                      >
                        <ShareNodesIcon className="h-4 w-4 text-[#eab308]" />
                        Invită un prieten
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

            <div className="flex items-center gap-2 lg:hidden">
              {user && (
                <Link href="/account" aria-label="Contul meu" className="active:scale-90 transition-transform">
                  <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={34} className="ring-2 ring-[#facc15]" />
                </Link>
              )}
              <button
                onClick={() => setOpen(!open)}
                className="flex p-2 text-zinc-800 hover:bg-white/80 rounded-full transition-all active:scale-95 border border-white/40 bg-white/30 backdrop-blur-md shadow-sm"
                aria-label={open ? "Închide meniul" : "Deschide meniul"}
                aria-expanded={open}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MENIU MOBILE */}
      <div className={`lg:hidden fixed inset-0 transition-all duration-300 ${open ? "z-[999999] visible" : "z-[-1] invisible"}`}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-zinc-950/20 backdrop-blur-md transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`absolute top-0 right-0 h-full w-[90%] max-w-sm bg-white/50 hover:bg-white/85 backdrop-blur-3xl border-l border-white/50 shadow-[0_8px_32px_0_rgba(0,0,0,0.12)] flex flex-col transform transition-all duration-300 ease-out group/mobile ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          <div className="px-6 pt-6 pb-4 border-b border-white/30">
            <div className="flex items-center justify-between mb-4">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center">
                <Image
                  src="/logo.png"
                  alt="Reznex"
                  width={140}
                  height={130}
                  priority
                  className="h-19 w-auto object-contain mix-blend-multiply"
                />
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 hover:text-zinc-950 hover:bg-white/60 backdrop-blur-md border border-white/40 transition-colors"
                aria-label="Închide"
              >
                <X size={20} />
              </button>
            </div>

            {user ? (
              <div className="rounded-3xl p-4 bg-zinc-900/95 backdrop-blur-xl text-white shadow-xl relative overflow-hidden border border-white/10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#facc15]/20 blur-2xl rounded-full pointer-events-none" />
                <div className="flex items-center gap-3 relative z-10">
                  <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={42} className="ring-2 ring-[#facc15]" />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#facc15] text-[9px] font-black text-black uppercase tracking-wider mb-0.5 border border-[#eab308]">
                      Membru Comunitate
                    </span>
                    <h4 className="truncate text-xs font-black text-white">{displayName}</h4>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-3.5 relative z-10">
                  <Link
                    href="/account"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-3 py-2 bg-zinc-800/80 hover:bg-zinc-700/80 rounded-2xl border border-zinc-700/60 text-[11px] font-extrabold text-white transition-colors"
                  >
                    <span className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-[#facc15]" />
                      Profil
                    </span>
                    <ChevronRight className="h-3 w-3 text-zinc-400" />
                  </Link>

                  <Link
                    href="/invite"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-3 py-2 bg-[#facc15] hover:bg-[#ebd024] rounded-2xl text-[11px] font-black text-black border border-[#eab308] transition-colors"
                  >
                    <span className="flex items-center gap-1.5">
                      <ShareNodesIcon className="h-3.5 w-3.5 text-black" />
                      Invită
                    </span>
                    <ChevronRight className="h-3 w-3 text-black/60" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl p-4 bg-zinc-950/95 backdrop-blur-xl text-white shadow-xl text-center relative overflow-hidden border border-white/10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#facc15]/20 blur-2xl rounded-full pointer-events-none" />
                <h4 className="text-sm font-black mb-1 relative z-10">Alătură-te Reznex</h4>
                <p className="text-[11px] text-zinc-400 font-semibold mb-3 relative z-10">Proiecte, scheme și comunitate Maker.</p>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center py-2.5 rounded-full bg-[#facc15] text-black text-xs font-black hover:bg-[#ebd024] transition-colors relative z-10 shadow-[0_8px_20px_rgba(250,204,21,0.3)] border border-[#eab308]"
                >
                  Creează un cont gratuit
                </Link>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-3 text-xs font-extrabold rounded-2xl text-zinc-900 hover:bg-white/60 backdrop-blur-md transition-colors"
            >
              <span className="flex items-center gap-3">
                <Home size={16} className="text-zinc-700" />
                Acasă
              </span>
            </Link>

            {CATEGORIES.map((cat) => {
              const isExpanded = !!expandedMobile[cat.name];
              const CatIcon = cat.icon;

              return (
                <div key={cat.name} className="rounded-2xl border border-white/40 overflow-hidden bg-white/20 backdrop-blur-md transition-all">
                  <button
                    onClick={() => toggleMobileCategory(cat.name)}
                    className="flex items-center justify-between w-full px-4 py-3 text-xs font-extrabold text-zinc-900 hover:bg-white/40 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <CatIcon size={16} className="text-[#eab308]" />
                      {cat.name}
                    </span>
                    <ChevronDown size={14} className={`text-zinc-500 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                  </button>

                  {isExpanded && (
                    <div className="px-3 pb-3 space-y-3 bg-white/50 backdrop-blur-md border-t border-white/30 pt-2">
                      {cat.columns.map((col, idx) => (
                        <div key={idx} className="space-y-1">
                          <p className="px-2 text-[10px] font-black uppercase text-zinc-500 tracking-wider">
                            {col.title}
                          </p>
                          {col.links.map((link) => {
                            const LinkIcon = link.icon;
                            return (
                              <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-extrabold text-zinc-900 hover:bg-white/80 transition-colors group"
                              >
                                <span className="flex items-center gap-2.5">
                                  <div className="w-6 h-6 rounded-lg bg-[#facc15]/20 text-zinc-950 flex items-center justify-center border border-[#facc15]/40">
                                    <LinkIcon size={13} />
                                  </div>
                                  {link.name}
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
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="px-5 pb-6 pt-4 border-t border-white/30 bg-white/20 backdrop-blur-md">
            {!user ? (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-3 text-xs font-extrabold text-zinc-900 border border-white/50 rounded-full hover:bg-white/80 transition-colors bg-white/40 backdrop-blur-md shadow-sm"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-3 text-xs font-black bg-[#facc15] text-black border border-[#eab308] rounded-full hover:bg-[#ebd024] transition-colors shadow-sm"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-xs font-extrabold text-rose-600 bg-rose-50/80 hover:bg-rose-100 backdrop-blur-md rounded-2xl transition-colors border border-rose-100"
              >
                <LogOut className="h-4 w-4" />
                Deconectare
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="h-[68px]" />
    </>
  );
}