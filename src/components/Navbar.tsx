"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { 
  Menu, X, LogOut, LogIn, UserPlus, User,
  FolderCode, BookOpen, Cpu, FileText, ChevronRight, PhoneCall 
} from "lucide-react";

// Definim linkurile cu rute reale și iconițe asociate incluzând noua secțiune Contact
const NAV_LINKS = [
  { name: "Proiecte", href: "/projects", icon: FolderCode },
  { name: "Bibliotecă", href: "/biblioteca", icon: BookOpen },
  { name: "Resurse", href: "/resurse", icon: Cpu },
  { name: "Articole", href: "/articole", icon: FileText },
  { name: "Contact", href: "/contact", icon: PhoneCall },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();

  // Schimbăm aspectul navbar-ului când utilizatorul dă scroll pentru un efect premium
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Închidem meniul mobil la redimensionarea ecranului pentru a evita bug-uri vizuale
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setOpen(false);
  };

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
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg transition-all duration-200 hover:shadow-sm"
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
                    className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-xl transition-colors"
                  >
                    Autentificare
                  </Link>

                  <Link
                    href="/register"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold bg-gray-900 text-white rounded-xl hover:bg-gray-800 shadow-sm transition-all hover:shadow hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <UserPlus className="h-4 w-4" />
                    Înregistrare
                  </Link>
                </>
              ) : (
                <div className="flex items-center gap-3 bg-gray-50 border border-gray-200/60 p-1.5 rounded-xl">
                  {/* Buton redirect către Contul Meu */}
                  <Link
                    href="/account"
                    className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-white border border-gray-200 text-gray-700 rounded-lg hover:border-gray-300 hover:text-gray-900 shadow-sm transition-all max-w-[180px]"
                  >
                    <User className="h-3.5 w-3.5 text-gray-400" />
                    <span className="truncate">{user.email}</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center justify-center h-8 w-8 text-gray-500 hover:text-red-600 bg-white border border-gray-200 hover:border-red-100 rounded-lg shadow-sm transition-all hover:bg-red-50"
                    title="Deconectare"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              className="flex md:hidden p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all border border-transparent active:border-gray-200"
              aria-label="Toggle menu"
            >
              {open ? <X size={22} className="animate-scale-in" /> : <Menu size={22} className="animate-scale-in" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Backdrop */}
        {open && (
          <div 
            className="fixed inset-0 top-[68px] z-40 bg-black/20 backdrop-blur-sm md:hidden animate-fade-in"
            onClick={() => setOpen(false)}
          />
        )}

        {/* Mobile Menu Panel */}
        <div 
          className={`absolute left-0 right-0 z-50 bg-white border-b border-gray-200 md:hidden transition-all duration-300 ease-out transform origin-top ${
            open ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="px-6 py-4 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2 pl-1">Navigație</p>
            
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-gray-400" />
                    {link.name}
                  </span>
                  <ChevronRight className="h-4 w-4 text-gray-300" />
                </Link>
              );
            })}

            {/* Auth section on mobile */}
            <div className="pt-4 border-t border-gray-100 mt-4 space-y-3">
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
                <div className="space-y-2">
                  {/* Link cont utilizator pe mobil */}
                  <Link
                    href="/account"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-100 rounded-xl hover:bg-gray-100/70 transition-colors"
                  >
                    <span className="flex items-center gap-3 truncate">
                      <User className="h-4 w-4 text-gray-400 shrink-0" />
                      <span className="truncate">{user.email} (Contul meu)</span>
                    </span>
                    <ChevronRight className="h-4 w-4 text-gray-400 shrink-0" />
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100/70 rounded-xl transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Deconectare cont
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer pentru a preveni suprapunerea conținutului paginii sub navbar-ul fixat */}
      <div className="h-[68px]" />

      {/* Stiluri utilitare pentru micro-animații */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out forwards;
        }
        .animate-scale-in {
          animation: scaleIn 0.15s ease-out forwards;
        }
      `}</style>
    </>
  );
}