"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, LogOut, LogIn, UserPlus, User,
  FolderCode, BookOpen, Cpu, FileText, ChevronRight, PhoneCall, ChevronDown
} from "lucide-react";

const NAV_LINKS = [
  { name: "Proiecte", href: "/projects", icon: FolderCode },
  { name: "Bibliotecă", href: "/biblioteca", icon: BookOpen },
  { name: "Resurse", href: "/resurse", icon: Cpu },
  { name: "Articole", href: "/articole", icon: FileText },
  { name: "Contact", href: "/contact", icon: PhoneCall },
];

function getInitial(label?: string | null) {
  if (!label) return "?";
  return label.trim().charAt(0).toUpperCase();
}

// Mic avatar reutilizabil: poză dacă există, altfel inițială pe fundal negru.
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
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-900 text-white shadow-sm ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {avatarUrl ? (
        <img src={avatarUrl} alt={label || "Avatar"} className="h-full w-full object-cover" />
      ) : (
        <span className="font-semibold">{getInitial(label)}</span>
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

  // Profil (username + avatar) preluat din tabela `profiles`, separat de auth user.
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
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Blocăm scroll-ul paginii cât timp meniul mobil e deschis
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Închidem dropdown-ul de cont la click în afara lui sau la Escape
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setOpen(false);
    setMenuOpen(false);
  };

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm py-2"
            : "bg-white border-b border-gray-100 py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-between h-14">

            {/* Logo */}
            <Link href="/" className="flex items-center transition-transform active:scale-95">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="Reznex"
                className="h-16 w-auto object-contain transition-all"
                style={{ mixBlendMode: "multiply" }}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 bg-gray-50/70 p-1 rounded-xl border border-gray-200/50">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/30 ${
                    isActive(link.href)
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900 hover:bg-white hover:shadow-sm"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop Auth State */}
            <div className="hidden md:flex items-center gap-3">
              {!user ? (
                <>
                  <Link
                    href="/login"
                    className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/30"
                  >
                    Autentificare
                  </Link>

                  <Link
                    href="/register"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold bg-gray-900 text-white rounded-xl hover:bg-gray-800 shadow-sm transition-all hover:shadow hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/40"
                  >
                    <UserPlus className="h-4 w-4" />
                    Înregistrare
                  </Link>
                </>
              ) : (
                <div className="relative" ref={menuRef}>
                  <button
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-xl border border-gray-200/70 bg-gray-50 hover:bg-white hover:border-gray-300 hover:shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/30"
                  >
                    <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={32} className="ring-2 ring-white" />
                    <span className="max-w-[120px] truncate text-sm font-medium text-gray-700">
                      {displayName}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-200 ${
                        menuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    role="menu"
                    className={`absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-gray-200 bg-white shadow-lg shadow-gray-900/5 transition-all duration-150 ${
                      menuOpen
                        ? "opacity-100 scale-100 translate-y-0"
                        : "pointer-events-none opacity-0 scale-95 -translate-y-1"
                    }`}
                  >
                    <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
                      <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={36} />
                      <div className="min-w-0">
                        <p className="text-xs text-gray-400">Conectat ca</p>
                        <p className="truncate text-sm font-medium text-gray-900">{displayName}</p>
                      </div>
                    </div>
                    <div className="p-1.5">
                      <Link
                        href="/account"
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
                      >
                        <User className="h-4 w-4 text-gray-400" />
                        Contul meu
                      </Link>
                      <button
                        onClick={handleLogout}
                        role="menuitem"
                        className="flex w-full items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        Deconectare
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile: avatar (if logged in) + menu button */}
            <div className="flex items-center gap-2 md:hidden">
              {user && (
                <Link href="/account" aria-label="Contul meu" className="active:scale-95 transition-transform">
                  <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={36} className="ring-2 ring-white" />
                </Link>
              )}
              <button
                onClick={() => setOpen(!open)}
                className="flex p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all border border-transparent active:border-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/30"
                aria-label="Deschide meniul"
                aria-expanded={open}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Backdrop */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-gray-900/30 backdrop-blur-sm md:hidden transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Menu Drawer (slide from right, full height) */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-[86%] max-w-sm bg-white shadow-2xl md:hidden transition-transform duration-300 ease-out will-change-transform motion-reduce:transition-none ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex h-full flex-col">
          {/* Drawer header */}
          <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b border-gray-100">
            {user ? (
              <Link
                href="/account"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 min-w-0"
              >
                <Avatar avatarUrl={profile.avatarUrl} label={displayName} size={44} />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-gray-900">
                    {displayName}
                  </span>
                  <span className="block text-xs text-gray-400">Vezi contul meu</span>
                </span>
              </Link>
            ) : (
              <span className="text-base font-semibold tracking-tight text-gray-900">Reznex</span>
            )}
            <button
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors"
              aria-label="Închide meniul"
            >
              <X size={20} />
            </button>
          </div>

          {/* Nav links */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            <p className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-gray-400">
              Navigație
            </p>
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between px-4 py-3.5 text-sm font-semibold rounded-xl transition-colors ${
                    active
                      ? "bg-gray-900 text-white"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${active ? "text-white/80" : "text-gray-400"}`} />
                    {link.name}
                  </span>
                  <ChevronRight className={`h-4 w-4 ${active ? "text-white/50" : "text-gray-300"}`} />
                </Link>
              );
            })}
          </div>

          {/* Auth footer */}
          <div className="px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4 border-t border-gray-100">
            {!user ? (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <LogIn className="h-4 w-4 mr-1.5 text-gray-400" />
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold bg-gray-900 text-white rounded-xl hover:bg-gray-800 shadow-sm transition-colors"
                >
                  Înregistrare
                </Link>
              </div>
            ) : (
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100/70 rounded-xl transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Deconectare cont
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Spacer pentru a preveni suprapunerea conținutului paginii sub navbar-ul fixat */}
      <div className="h-[68px]" />
    </>
  );
}