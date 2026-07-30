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
  BookOpen, CpuIcon, GitCompare
} from "lucide-react";

// Navigația pentru Desktop (fără Resurse/Articole, înlocuite cu cele 3 noi)
const DESKTOP_NAV_LINKS = [
  { name: "Acasă", href: "/", icon: Home },
  { name: "Proiecte", href: "/projects", icon: FolderCode },
  { name: "Învață", href: "/learn", icon: GraduationCap },
  { name: "Dicționar", href: "/dictionar", icon: BookOpen },
  { name: "Pinouts", href: "/pinouts", icon: CpuIcon },
  { name: "Comparație", href: "/compare", icon: GitCompare },
  { name: "Parteneri", href: "/parteneri", icon: Handshake },
  { name: "Contact", href: "/contact", icon: PhoneCall },
];

// Navigația pentru Mobil (păstrează tot + adaugă cele 3 noi)
const MOBILE_NAV_LINKS = [
  { name: "Acasă", href: "/", icon: Home },
  { name: "Proiecte", href: "/projects", icon: FolderCode },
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
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-950 text-white shadow-[0_2px_8px_rgba(0,0,0,0.15)] border border-white/20 transition-transform duration-200 hover:scale-105 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {avatarUrl ? (
        <img src={avatarUrl} alt={label || "Avatar"} className="h-full w-full object-cover" />
      ) : (
        <span className="font-bold tracking-wider">{getInitial(label)}</span>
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
      if (window.innerWidth >= 1024) setOpen(false); // threshold ajustat pentru ecran mediu/mare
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
      {/* 1. Bara de navigare principală */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-md border-b border-slate-200/50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-2"
            : "bg-white border-b border-slate-100 py-3"
        }`}
      >
        {scrolled && (
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent opacity-80" />
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">

            {/* Logo */}
            <Link href="/" className="flex items-center justify-center h-16 w-28 sm:w-32 transition-transform hover:scale-105">
              <Image
                src="/logo.png"
                alt="Reznex"
                width={175}
                height={170}
                priority
                className="h-28 w-auto object-contain"
                style={{
                  mixBlendMode: "multiply",
                  flexShrink: 0,
                }}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-100/60 backdrop-blur-sm p-1.5 rounded-2xl border border-slate-200/60">
              {DESKTOP_NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-3.5 py-2 text-xs font-bold tracking-wide rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950/20 ${
                      active
                        ? "bg-white text-slate-950 shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-slate-200/40"
                        : "text-slate-600 hover:text-slate-950 hover:bg-white/60"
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
                    className="px-4 py-2 text-xs font-bold tracking-wide text-slate-600 hover:text-slate-950 rounded-xl transition-colors"
                  >
                    Autentificare
                  </Link>

                  <Link
                    href="/register"
                    className="inline-flex items-center gap-1.5 px-4.5 py-2 text-xs font-bold tracking-wide bg-slate-950 text-white rounded-xl hover:bg-slate-800 shadow-sm transition-all hover:shadow hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    Înregistrare
                  </Link>
                </>
              ) : (
                <div className="relative" ref={menuRef}>
                  <button
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-2xl border border-slate-200/60 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.03)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950/20"
                  >
                    <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={32} className="ring-2 ring-white/80" />
                    <span className="max-w-[110px] truncate text-xs font-bold text-slate-700">
                      {displayName}
                    </span>
                    <ChevronDown
                      className={`h-3 w-3 text-slate-400 transition-transform duration-300 ${
                        menuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Desktop Dropdown */}
                  <div
                    role="menu"
                    className={`absolute right-0 mt-2.5 w-60 origin-top-right rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-xl p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-200 ease-out ${
                      menuOpen
                        ? "opacity-100 scale-100 translate-y-0"
                        : "pointer-events-none opacity-0 scale-95 -translate-y-1"
                    }`}
                  >
                    <div className="flex items-center gap-3 px-3 py-3 border-b border-slate-100/80">
                      <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={36} />
                      <div className="min-w-0">
                        <span className="inline-block px-1.5 py-0.5 rounded-md bg-slate-100 text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                          Membru Reznex
                        </span>
                        <p className="truncate text-xs font-extrabold text-slate-900">{displayName}</p>
                      </div>
                    </div>
                    <div className="space-y-0.5 pt-1.5">
                      <Link
                        href="/account"
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold text-slate-700 rounded-xl hover:bg-slate-50 hover:text-slate-950 transition-colors"
                      >
                        <User className="h-4 w-4 text-slate-400" />
                        Contul meu
                      </Link>
                      <button
                        onClick={handleLogout}
                        role="menuitem"
                        className="flex w-full items-center gap-2.5 px-3 py-2.5 text-xs font-semibold text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="h-4 w-4 text-red-400" />
                        Deconectare
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Actions Header */}
            <div className="flex items-center gap-2.5 lg:hidden">
              {user && (
                <Link href="/account" aria-label="Contul meu" className="active:scale-90 transition-transform">
                  <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={36} className="ring-2 ring-white shadow-sm" />
                </Link>
              )}
              <button
                onClick={() => setOpen(!open)}
                className="flex p-2 text-slate-600 hover:text-slate-950 hover:bg-slate-100 rounded-2xl transition-all border border-transparent active:border-slate-200"
                aria-label={open ? "Închide meniul" : "Deschide meniul"}
                aria-expanded={open}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. MENIUL DE MOBIL */}
      <div className={`lg:hidden fixed inset-0 transition-all duration-300 ${open ? "z-[999999] visible" : "z-[-1] invisible"}`}>
        
        {/* Backdrop blurat */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-slate-950/40 backdrop-blur-md transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer din dreapta */}
        <div
          className={`absolute top-0 right-0 h-full w-[88%] max-w-sm bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          <div className="px-6 pt-6 pb-5 border-b border-slate-100">
            <div className="flex items-center justify-between mb-5">
              <span className="text-lg font-black tracking-tight text-slate-950">REZNEX</span>
              <button
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                aria-label="Închide"
              >
                <X size={20} />
              </button>
            </div>

            {user ? (
              <div className="relative rounded-2xl p-3.5 bg-slate-50 border border-slate-200/50 shadow-sm overflow-hidden">
                <div className="flex items-center gap-3">
                  <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={42} className="ring-2 ring-white" />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-slate-200/75 text-[9px] font-extrabold text-slate-600 uppercase tracking-wider mb-0.5">
                      Membru Comunitate
                    </span>
                    <h4 className="truncate text-xs font-black text-slate-950">{displayName}</h4>
                  </div>
                </div>
                
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="mt-3 flex items-center justify-between w-full px-3 py-2 bg-white rounded-xl border border-slate-200/60 text-xs font-bold text-slate-700 hover:text-slate-950 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <User className="h-3.5 w-3.5 text-slate-400" />
                    Profilul meu
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </Link>
              </div>
            ) : (
              <div className="rounded-2xl p-4 bg-slate-950 text-white shadow-md text-center">
                <h4 className="text-sm font-bold mb-1">Alătură-te comunității Reznex</h4>
                <p className="text-[11px] text-slate-300 mb-3">Accesează proiecte și resurse exclusiviste.</p>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center py-2.5 rounded-xl bg-white text-slate-950 text-xs font-extrabold hover:bg-slate-100 transition-colors"
                >
                  Creează un cont gratuit
                </Link>
              </div>
            )}
          </div>

          {/* Link-uri navigare mobil */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            <p className="px-3 mb-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
              Navigare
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
                  className={`flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
                    active
                      ? "bg-slate-950 text-white shadow-md"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${active ? "text-white" : "text-slate-400"}`} />
                    {link.name}
                  </span>
                  <ChevronRight className={`h-3.5 w-3.5 ${active ? "text-white/50" : "text-slate-300"}`} />
                </Link>
              );
            })}
          </div>

          {/* Footer Mobil */}
          <div className="px-5 pb-6 pt-4 border-t border-slate-100 bg-slate-50/50">
            {!user ? (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold text-slate-700 border border-slate-200 rounded-xl hover:bg-white transition-colors bg-white shadow-sm"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold bg-slate-950 text-white rounded-xl hover:bg-slate-800 transition-colors shadow-sm"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100/50 rounded-xl transition-colors border border-red-100/30"
              >
                <LogOut className="h-4 w-4" />
                Deconectare
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Spacer fluid */}
      <div className="h-[68px]" />
    </>
  );
}