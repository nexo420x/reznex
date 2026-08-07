"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, LogOut, UserPlus, User, Home,
  FolderCode, GraduationCap, Cpu, FileText, ChevronRight, PhoneCall, ChevronDown, Handshake,
  BookOpen, CpuIcon, GitCompare, Radio, Sparkles
} from "lucide-react";

// Navigația pentru Desktop
const DESKTOP_NAV_LINKS = [
  { name: "Acasă", href: "/", icon: Home },
  { name: "Proiecte", href: "/projects", icon: FolderCode },
  { name: "Radio", href: "/radio", icon: Radio },
  { name: "Învață", href: "/learn", icon: GraduationCap },
  { name: "Pinouts", href: "/pinouts", icon: CpuIcon },
  { name: "Parteneri", href: "/parteneri", icon: Handshake },
  { name: "Contact", href: "/contact", icon: PhoneCall },
];

// Navigația pentru Mobil
const MOBILE_NAV_LINKS = [
  { name: "Acasă", href: "/", icon: Home },
  { name: "Proiecte", href: "/projects", icon: FolderCode },
  { name: "Radio", href: "/radio", icon: Radio },
  { name: "Învață", href: "/learn", icon: GraduationCap },
  { name: "Resurse", href: "/resurse", icon: Cpu },
  { name: "Dicționar", href: "/dictionar", icon: BookOpen },
  { name: "Pinouts", href: "/pinouts", icon: CpuIcon },
  { name: "Comparație", href: "/compare", icon: GitCompare },
  { name: "Articole", href: "/articole", icon: FileText },
  { name: "Parteneri", href: "/parteneri", icon: Handshake },
  { name: "Contact", href: "/contact", icon: PhoneCall },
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
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-950 text-white shadow-sm border border-zinc-800 transition-transform duration-200 hover:scale-105 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {avatarUrl ? (
        <img src={avatarUrl} alt={label || "Avatar"} className="h-full w-full object-cover" />
      ) : (
        <span className="font-black text-[#c8f044] tracking-wider">{getInitial(label)}</span>
      )}
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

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
      if (error) {
        console.error("Navbar: eroare la încărcarea profilului:", error);
        return;
      }
      setProfile({
        username: data?.username || "",
        avatarUrl: data?.avatar_url || "",
      });
    }

    loadProfile();
    return () => {
      active = false;
    };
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
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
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
  }, [pathname]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setOpen(false);
    setMenuOpen(false);
  };

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* 1. Bara de navigare principală cu Liquid Glass */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-white/75 backdrop-blur-2xl border-b border-zinc-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] py-2.5"
            : "bg-white/90 backdrop-blur-xl border-b border-zinc-100 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">

            {/* Logo */}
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

            {/* Desktop Nav - Capsule Glass */}
            <div className="hidden lg:flex items-center gap-1 bg-white/80 backdrop-blur-xl p-1.5 rounded-full border border-zinc-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              {DESKTOP_NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-4 py-2 text-xs font-extrabold tracking-tight rounded-full transition-all duration-200 focus-visible:outline-none ${
                      active
                        ? "bg-zinc-950 text-white shadow-md"
                        : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/80"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Auth */}
            <div className="hidden lg:flex items-center gap-3">
              {!user ? (
                <>
                  <Link
                    href="/login"
                    className="px-4 py-2 text-xs font-extrabold text-zinc-700 hover:text-zinc-950 rounded-full transition-colors"
                  >
                    Autentificare
                  </Link>

                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-black bg-[#c8f044] hover:bg-[#b5db30] text-black rounded-full shadow-[0_8px_20px_rgba(200,240,68,0.35)] transition-all hover:scale-105 active:scale-95 border border-[#b3ea13]"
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
                    className="flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 rounded-full border border-zinc-200 bg-white/80 backdrop-blur-xl hover:bg-white hover:border-zinc-300 hover:shadow-md transition-all focus-visible:outline-none"
                  >
                    <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={30} className="ring-2 ring-[#c8f044]" />
                    <span className="max-w-[110px] truncate text-xs font-black text-zinc-900">
                      {displayName}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-300 ${
                        menuOpen ? "rotate-180 text-zinc-950" : ""
                      }`}
                    />
                  </button>

                  {/* Desktop Dropdown Glass */}
                  <div
                    role="menu"
                    className={`absolute right-0 mt-3 w-64 origin-top-right rounded-3xl border border-zinc-200/90 bg-white/90 backdrop-blur-2xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-200 ease-out ${
                      menuOpen
                        ? "opacity-100 scale-100 translate-y-0"
                        : "pointer-events-none opacity-0 scale-95 -translate-y-2"
                    }`}
                  >
                    <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-2xl border border-zinc-100 mb-1">
                      <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={38} className="ring-2 ring-[#c8f044]" />
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#c8f044] text-[9px] font-black text-black uppercase tracking-wider mb-0.5">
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
                        className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-extrabold text-zinc-700 rounded-2xl hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
                      >
                        <User className="h-4 w-4 text-zinc-400" />
                        Contul meu
                      </Link>
                      <button
                        onClick={handleLogout}
                        role="menuitem"
                        className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-xs font-extrabold text-rose-600 rounded-2xl hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="h-4 w-4 text-rose-500" />
                        Deconectare
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Actions Header */}
            <div className="flex items-center gap-2 lg:hidden">
              {user && (
                <Link href="/account" aria-label="Contul meu" className="active:scale-90 transition-transform">
                  <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={34} className="ring-2 ring-[#c8f044]" />
                </Link>
              )}
              <button
                onClick={() => setOpen(!open)}
                className="flex p-2 text-zinc-800 hover:bg-zinc-100 rounded-full transition-all active:scale-95 border border-zinc-200/80 bg-white/80"
                aria-label={open ? "Închide meniul" : "Deschide meniul"}
                aria-expanded={open}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. MENIUL DE MOBIL - Liquid Drawer */}
      <div className={`lg:hidden fixed inset-0 transition-all duration-300 ${open ? "z-[999999] visible" : "z-[-1] invisible"}`}>
        
        {/* Backdrop blurat */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-zinc-950/40 backdrop-blur-xl transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer Glass */}
        <div
          className={`absolute top-0 right-0 h-full w-[88%] max-w-sm bg-white/95 backdrop-blur-2xl border-l border-zinc-200/80 shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          {/* Header Drawer */}
          <div className="px-6 pt-6 pb-5 border-b border-zinc-100">
            <div className="flex items-center justify-between mb-5">
              <span className="text-lg font-black tracking-tighter text-zinc-950 flex items-center gap-1.5">
                REZNEX <span className="w-2 h-2 rounded-full bg-[#c8f044]" />
              </span>
              <button
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
                aria-label="Închide"
              >
                <X size={20} />
              </button>
            </div>

            {user ? (
              <div className="rounded-3xl p-4 bg-zinc-900 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#c8f044]/20 blur-2xl rounded-full pointer-events-none" />
                <div className="flex items-center gap-3 relative z-10">
                  <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={42} className="ring-2 ring-[#c8f044]" />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#c8f044] text-[9px] font-black text-black uppercase tracking-wider mb-0.5">
                      Membru Comunitate
                    </span>
                    <h4 className="truncate text-xs font-black text-white">{displayName}</h4>
                  </div>
                </div>
                
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="mt-3.5 flex items-center justify-between w-full px-3.5 py-2.5 bg-zinc-800 hover:bg-zinc-700/80 rounded-2xl border border-zinc-700/60 text-xs font-extrabold text-white transition-colors relative z-10"
                >
                  <span className="flex items-center gap-2">
                    <User className="h-3.5 w-3.5 text-[#c8f044]" />
                    Profilul meu
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                </Link>
              </div>
            ) : (
              <div className="rounded-3xl p-5 bg-zinc-950 text-white shadow-xl text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#c8f044]/20 blur-2xl rounded-full pointer-events-none" />
                <h4 className="text-sm font-black mb-1 relative z-10">Alătură-te Reznex</h4>
                <p className="text-[11px] text-zinc-400 font-semibold mb-4 relative z-10">Proiecte, scheme și comunitate Maker.</p>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center py-3 rounded-full bg-[#c8f044] text-black text-xs font-black hover:bg-[#b5db30] transition-colors relative z-10 shadow-[0_8px_20px_rgba(200,240,68,0.3)]"
                >
                  Creează un cont gratuit
                </Link>
              </div>
            )}
          </div>

          {/* Link-uri Mobil */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            <p className="px-3 mb-2 text-[10px] font-black uppercase tracking-widest text-zinc-400">
              Meniu Navigare
            </p>
            {MOBILE_NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between px-4 py-3 text-xs font-extrabold rounded-2xl transition-all ${
                    active
                      ? "bg-zinc-950 text-[#c8f044] shadow-md"
                      : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${active ? "text-[#c8f044]" : "text-zinc-400"}`} />
                    {link.name}
                  </span>
                  <ChevronRight className={`h-3.5 w-3.5 ${active ? "text-[#c8f044]" : "text-zinc-300"}`} />
                </Link>
              );
            })}
          </div>

          {/* Footer Drawer */}
          <div className="px-5 pb-6 pt-4 border-t border-zinc-100 bg-zinc-50/50">
            {!user ? (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-3 text-xs font-extrabold text-zinc-900 border border-zinc-200 rounded-full hover:bg-white transition-colors bg-white shadow-sm"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-3 text-xs font-black bg-[#c8f044] text-black rounded-full hover:bg-[#b5db30] transition-colors shadow-sm"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-xs font-extrabold text-rose-600 bg-rose-50 hover:bg-rose-100/60 rounded-2xl transition-colors border border-rose-100"
              >
                <LogOut className="h-4 w-4" />
                Deconectare
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Spacer fluid adaptat */}
      <div className="h-[68px]" />
    </>
  );
}