"use client";

import Link from "next/link";
import Image from "next/image";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { motion, Variants } from "framer-motion";
import { 
  Home, 
  ArrowLeft, 
  AlertTriangle, 
  Radio, 
  Terminal, 
  SearchX 
} from "lucide-react";
import { Inter } from "next/font/google";
import { useLocale } from "@/context/LocaleContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animație Smooth de Intrare ──────────────────────────────────────────

const premiumReveal: Variants = {
  hidden: { 
    opacity: 0, 
    y: 25, 
    scale: 0.97, 
    filter: "blur(6px)" 
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 20,
      mass: 0.8,
    },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0.5, y: 15 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 240,
      damping: 18,
      delay: customDelay,
    },
  }),
};

// ─── Pastile Plutitoare Reznex ───────────────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "yellow",
  rotateDeg = 0,
  delay = 0,
  floatDuration = 6,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "yellow" | "glass" | "dark" | "pink";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
}) {
  const bgStyles = {
    yellow: "bg-[#facc15] text-black font-extrabold shadow-[0_10px_25px_rgba(250,204,21,0.35)] border border-[#fde047]",
    glass: "bg-white/95 backdrop-blur-xl text-zinc-950 font-extrabold shadow-[0_10px_25px_rgba(0,0,0,0.06)] border border-white",
    dark: "bg-zinc-900/95 backdrop-blur-xl text-white font-extrabold shadow-[0_12px_30px_rgba(0,0,0,0.4)] border border-white/20",
    pink: "bg-rose-400 text-white font-extrabold shadow-[0_10px_25px_rgba(251,113,133,0.3)] border border-rose-300",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      animate="visible"
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none cursor-pointer ${className}`}
    >
      <motion.div
        animate={{
          y: [0, -6, 0, 6, 0],
          rotate: [rotateDeg, rotateDeg + 1.5, rotateDeg, rotateDeg - 1.5, rotateDeg],
        }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.2,
        }}
        whileHover={{
          scale: 1.1,
          rotate: 0,
          y: -3,
          transition: { type: "spring", stiffness: 400, damping: 14 },
        }}
        whileTap={{ scale: 0.94 }}
        className={`px-3.5 py-2 rounded-full text-xs flex items-center gap-2 transition-shadow duration-300 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Pagina Principală 404 ───────────────────────────────────────────────

export default function NotFound() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans flex flex-col justify-between relative selection:bg-[#facc15] selection:text-black overflow-x-hidden`}
    >
      {/* Background Dot Grid + Glow Reznex */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />
        {/* Glow Central Galben Reznex */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[380px] bg-[#facc15]/15 blur-[140px] rounded-full" />
      </div>

      {/* ─── TEXT "404" OPAC GIGANTIC ÎN SPATE (STIL MODEL) ─── */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center select-none">
        <span className="text-[28vw] sm:text-[32vw] font-black text-black/5 tracking-tighter leading-none translate-y-[-2vh]">
          404
        </span>
      </div>

      {/* Navbar Integrat */}
      <Navbar />

      {/* Conținut Central 404 */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 pt-32 pb-24 relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={premiumReveal}
          className="relative max-w-lg w-full py-4"
        >
          {/* ─── PASTILE PLUTITOARE FIXATE PE COLȚURILE CARTONAȘULUI ─── */}
          <div className="hidden sm:block">
            {/* Stânga Sus */}
            <ScatteredGlassBadge
              variant="yellow"
              className="-top-3 -left-3"
              rotateDeg={-5}
              delay={0.1}
              floatDuration={5.8}
            >
              <AlertTriangle size={15} />
              <span>{tr("Semnal Pierdut", "Signal lost")}</span>
            </ScatteredGlassBadge>

            {/* Dreapta Sus */}
            <ScatteredGlassBadge
              variant="glass"
              className="-top-3 -right-3"
              rotateDeg={4}
              delay={0.2}
              floatDuration={6.5}
            >
              <SearchX size={15} className="text-amber-500" />
              <span>{tr("Rută Necunoscută", "Unknown route")}</span>
            </ScatteredGlassBadge>

            {/* Stânga Jos */}
            <ScatteredGlassBadge
              variant="dark"
              className="-bottom-3 -left-3"
              rotateDeg={-4}
              delay={0.3}
              floatDuration={6.2}
            >
              <Terminal size={15} className="text-[#facc15]" />
              <span>Status 404 (HTTP)</span>
            </ScatteredGlassBadge>

            {/* Dreapta Jos */}
            <ScatteredGlassBadge
              variant="glass"
              className="-bottom-3 -right-3"
              rotateDeg={4}
              delay={0.4}
              floatDuration={5.5}
            >
              <Radio size={15} className="text-emerald-500" />
              <span>{tr("Corectează Calea", "Check the URL")}</span>
            </ScatteredGlassBadge>
          </div>

          {/* ─── CARTONAȘUL CENTRAL ─── */}
          <div className="p-8 sm:p-12 rounded-[2.5rem] bg-white/95 backdrop-blur-xl border border-zinc-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.04)] relative overflow-hidden text-center">
            
            {/* Glow Fin pe Marginea Superioară */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[2px] bg-gradient-to-r from-transparent via-[#facc15] to-transparent" />

            {/* INSIGNĂ CU LOGO REZNEX + 404 (Ca în model) */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100/80 border border-zinc-200/80 text-xs font-bold text-zinc-600 mb-6 shadow-sm">
              <Image 
                src="/logo-nobg.png" 
                alt="Reznex Logo" 
                width={18} 
                height={18} 
                className="object-contain"
              />
              <span className="w-px h-3 bg-zinc-300" />
              <span className="font-extrabold tracking-wider text-zinc-800">404</span>
            </div>

            {/* Cifru 404 Interactiv */}
            <div className="relative mb-6 pt-1">
              <div 
                className="text-8xl sm:text-9xl font-black tracking-tighter text-zinc-950 select-none leading-none flex items-center justify-center gap-1 sm:gap-2"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <motion.span
                  whileHover={{ y: -4, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="inline-block"
                >
                  4
                </motion.span>

                {/* Cifra 0 cu animație specială la hover & click */}
                <motion.span
                  whileHover={{ 
                    scale: 1.15, 
                    rotate: [0, -8, 8, 0],
                    transition: { duration: 0.4, ease: "easeInOut" }
                  }}
                  whileTap={{ 
                    scale: 0.88, 
                    rotate: -15,
                    transition: { type: "spring", stiffness: 500 }
                  }}
                  className="text-black bg-[#facc15] px-3.5 sm:px-5 py-0.5 rounded-3xl inline-block -rotate-3 shadow-[0_10px_25px_rgba(250,204,21,0.4)] border border-[#eab308] cursor-pointer"
                  title={tr("Apasă pe 0!", "Tap the 0!")}
                >
                  0
                </motion.span>

                <motion.span
                  whileHover={{ y: -4, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="inline-block"
                >
                  4
                </motion.span>
              </div>
            </div>

            {/* Titlu & Mesaj */}
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight mb-3">
              {tr("Pagina nu a fost găsită", "Page not found")}
            </h1>

            <p className="text-zinc-500 font-semibold text-sm sm:text-[15px] leading-relaxed max-w-sm mx-auto mb-8">
              {tr("Resursa solicitată nu există sau a fost mutată. Verifică adresa URL sau revino la panoul principal.", "The page you requested doesn't exist or has moved. Check the URL or return to the home page.")}
            </p>

            {/* Butoane Reznex */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#facc15] text-black font-extrabold text-sm hover:bg-[#ebd024] transition-all duration-200 shadow-[0_8px_20px_rgba(250,204,21,0.3)] border border-[#eab308] flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Home size={16} className="stroke-[2.5]" />
                <span>{tr("Mergi pe Home", "Go to home")}</span>
              </Link>

              <button
                onClick={() => window.history.back()}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-extrabold text-sm border border-zinc-200/80 transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
              >
                <ArrowLeft size={16} className="stroke-[2.5]" />
                <span>{tr("Înapoi", "Go back")}</span>
              </button>
            </div>

            {/* Subsol Card - Stil Tehnic & Matur */}
            <div className="mt-9 pt-6 border-t border-zinc-100 flex items-center justify-between text-[11px] font-extrabold tracking-[0.2em] uppercase text-zinc-400">
              <span className="flex items-center gap-2 text-zinc-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                REZNEX ENGINEERING NETWORK
              </span>
              <span className="text-zinc-400 font-bold">&copy; {new Date().getFullYear()}</span>
            </div>

          </div>
        </motion.div>
      </main>

      {/* Footer Integrat */}
      <Footer />
    </div>
  );
}
