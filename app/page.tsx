"use client";

import React, { useEffect, useRef } from "react";
import { motion, Variants } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowRight,
  FolderOpen,
  BookOpen,
  Layers,
  Wrench,
  Users,
  Radio,
  ShieldCheck,
  Calculator,
  CircuitBoard,
  Sparkles,
  Briefcase,
  ExternalLink,
  ShieldAlert,
  Lock,
  Terminal,
  Library,
  Compass,
  Home,
  Cpu,
  Gift,
  Award,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import PWAHomepageSection from "@/components/PWAHomepageSection";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Custom SVG Icon Profesional pentru RFID & NFC ─────────────────────────

function RfidChipSvgIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M6 10C6 8.34315 7.34315 7 9 7H15C16.6569 7 18 8.34315 18 10V16C18 17.6569 16.6569 19 15 19H9C7.34315 19 6 17.6569 6 16V10Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 11C10 10.4477 10.4477 10 11 10H13C13.5523 10 14 10.4477 14 11V13C14 13.5523 13.5523 14 13 14H11C10.4477 14 10 13.5523 10 13V11Z"
        fill="currentColor"
      />
      <path
        d="M3 8C4.5 6.2 6.8 5 9.5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M21 8C19.5 6.2 17.2 5 14.5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M1.5 5.5C3.5 3.2 6.5 1.8 10 1.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M22.5 5.5C20.5 3.2 17.5 1.8 14 1.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ─── 1. Card Magnetic 3D Glow (Fără Blur) ──────────────────────────────────

function Magnetic3DCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;

    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-300 ease-out will-change-transform group/magnetic ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover/magnetic:opacity-100 transition-opacity duration-500 z-30"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(250, 204, 21, 0.2), transparent 40%)`,
        }}
      />
      {children}
    </div>
  );
}

// ─── 2. Background Logo & Ambient FX ────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(#000 1.2px, transparent 1.2px)`,
          backgroundSize: "32px 32px",
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], scale: [1, 1.04, 1] }}
        transition={{
          rotate: { duration: 160, repeat: Infinity, ease: "linear" },
          scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[800px] h-[800px] sm:w-[1000px] sm:h-[1000px] relative opacity-[0.018] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Logo Background" fill priority className="object-contain" />
      </motion.div>
    </div>
  );
}

// ─── 3. Scattered Floating Badges ───────────────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "yellow",
  rotateDeg = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "yellow" | "glass" | "dark" | "pink" | "emerald" | "amberDark" | "cyan";
  rotateDeg?: number;
}) {
  const bgStyles = {
    yellow: "bg-[#facc15] text-black font-extrabold shadow-[0_10px_30px_rgba(250,204,21,0.4)] border border-[#fde047]",
    glass: "bg-white/95 text-zinc-950 font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-white",
    dark: "bg-zinc-900 text-white font-extrabold shadow-[0_12px_35px_rgba(0,0,0,0.5)] border border-white/20",
    pink: "bg-rose-400 text-white font-extrabold shadow-[0_10px_30px_rgba(251,113,133,0.35)] border border-rose-300",
    emerald: "bg-emerald-500 text-white font-extrabold shadow-[0_10px_30px_rgba(16,185,129,0.35)] border border-emerald-400",
    amberDark: "bg-amber-950 text-amber-300 font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.4)] border border-amber-800/80",
    cyan: "bg-cyan-500 text-white font-extrabold shadow-[0_10px_30px_rgba(6,182,212,0.35)] border border-cyan-300",
  };

  return (
    <div className={`absolute z-30 pointer-events-auto select-none ${className}`}>
      <motion.div
        animate={{
          y: [-5, 5, -5],
          rotate: [rotateDeg, rotateDeg + 2, rotateDeg - 1, rotateDeg],
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.1, rotate: 0 }}
        className={`px-4 py-2.5 rounded-full text-xs sm:text-sm flex items-center gap-2.5 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </div>
  );
}

// ─── 4. VARIANTE ANIMAȚII UNICE PENTRU FIECARE BLOC ───────────────────────────

const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const heroPartVariants: Variants = {
  hidden: { opacity: 0, y: 100, scale: 0.8, rotateX: 45 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: { type: "spring", stiffness: 100, damping: 14 },
  },
};

const smartHomeVariants: Variants = {
  hidden: { opacity: 0, x: -180, rotateY: -60, scale: 0.85 },
  visible: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 80, damping: 15, mass: 1 },
  },
};

const portfolioVariants: Variants = {
  hidden: { opacity: 0, y: -220, scale: 1.25, rotate: -4 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 160, damping: 13 },
  },
};

const cyberVariants: Variants = {
  hidden: { opacity: 0, x: 220, rotateX: 30, skewX: -12 },
  visible: {
    opacity: 1,
    x: 0,
    rotateX: 0,
    skewX: 0,
    transition: { type: "spring", stiffness: 110, damping: 14 },
  },
};

const rfidVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85, rotateX: -25, y: 100 },
  visible: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 15 },
  },
};

const bentoVariants: Variants = {
  hidden: { opacity: 0, scaleX: 0.2, scaleY: 0.8, y: 80 },
  visible: {
    opacity: 1,
    scaleX: 1,
    scaleY: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 16 },
  },
};

const featuresContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const featureCardVariants: Variants = {
  hidden: { opacity: 0, y: 60, rotateZ: 8, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    rotateZ: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 150, damping: 15 },
  },
};

// ─── 5. SECȚIUNI CU ANIMAȚII UNICE ───────────────────────────────────────────

function Hero() {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 relative flex flex-col items-center text-center z-10">
      <motion.div
        variants={heroContainerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto relative z-10 flex flex-col items-center"
      >
        <motion.div variants={heroPartVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#facc15]/20 border border-[#facc15]/40 text-xs font-black text-amber-950 mb-8 shadow-sm">
          <span className="px-2.5 py-0.5 rounded-full bg-[#facc15] text-black text-[11px] uppercase font-black tracking-wider shadow-sm">
            GRATUIT
          </span>
          <span>Comunitatea Makerilor din România</span>
        </motion.div>

        <motion.h1
          variants={heroPartVariants}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter text-zinc-950 leading-[1.08] mb-6"
        >
          Unde ideile makerilor <br />
          din România prind{" "}
          <span className="text-black bg-[#facc15] px-4 py-1 rounded-2xl inline-block -rotate-1 shadow-[0_8px_25px_rgba(250,204,21,0.35)] border border-[#eab308]">
            formă.
          </span>
        </motion.h1>

        <motion.p variants={heroPartVariants} className="text-base sm:text-lg text-zinc-600 font-semibold leading-relaxed mb-10 max-w-2xl mx-auto tracking-tight">
          Află problemele schemelor tale electronice, găsește grile ANCOM actualizate și descarcă cod sursă optimizat direct de la profesioniști.
        </motion.p>

        <motion.div variants={heroPartVariants} className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-300 shadow-[0_10px_25px_rgba(250,204,21,0.3)] hover:scale-105 active:scale-95"
          >
            <span>Explorează Proiectele</span>
            <ArrowRight size={18} className="stroke-[3]" />
          </Link>

          <Link
            href="/cybersecurity"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-black text-zinc-900 bg-white border border-zinc-200 shadow-sm transition-all duration-300 hover:bg-zinc-50 hover:scale-105 active:scale-95"
          >
            Cybersecurity
          </Link>
        </motion.div>

        <motion.div variants={heroPartVariants} className="w-full max-w-3xl relative mt-4">
          <ScatteredGlassBadge variant="yellow" className="-top-6 -left-2 sm:-left-6" rotateDeg={-5}>
            <ShieldCheck size={16} /> Grile ANCOM 2026
          </ScatteredGlassBadge>

          <ScatteredGlassBadge variant="glass" className="-top-6 -right-2 sm:-right-6" rotateDeg={5}>
            <Calculator size={16} className="text-amber-500" /> Calculatoare RF
          </ScatteredGlassBadge>

          <Magnetic3DCard>
            <div className="w-full p-8 sm:p-12 rounded-3xl bg-amber-50 border border-amber-200 text-zinc-950 shadow-[0_20px_50px_rgba(251,191,36,0.12)] relative overflow-hidden text-center flex flex-col items-center">
              <div className="max-w-xl mx-auto text-center flex flex-col items-center py-2 relative z-10">
                <span className="text-xs font-black uppercase tracking-widest text-amber-950 bg-[#facc15] border border-amber-300 px-3.5 py-1.5 rounded-full mb-4 inline-block shadow-sm">
                  Ecosistem Radio & RF
                </span>

                <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-3 leading-tight text-zinc-950">
                  Reznex este acum și casă pentru Radioamatori.
                </h2>

                <p className="text-zinc-700 text-xs sm:text-sm font-semibold leading-relaxed mb-8 max-w-md">
                  Toate resursele necesare pentru emisie-recepție, unde scurte, echipamente și pregătire completă pentru examenul ANCOM.
                </p>

                <Link
                  href="/radio"
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-zinc-950 hover:bg-black text-[#facc15] font-black text-sm transition-all duration-300 shadow-xl hover:scale-105 active:scale-95"
                >
                  <Radio size={18} />
                  <span>Accesează Secțiunea Radio</span>
                  <ArrowRight size={16} className="stroke-[3] text-white" />
                </Link>
              </div>
            </div>
          </Magnetic3DCard>
        </motion.div>
      </motion.div>
    </section>
  );
}

function SmartHomeSection() {
  return (
    <section className="py-20 px-4 sm:px-6 relative z-10 overflow-hidden" style={{ perspective: "1200px" }}>
      <motion.div
        variants={smartHomeVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto relative"
      >
        <ScatteredGlassBadge variant="glass" className="-top-6 -left-3 sm:-left-7" rotateDeg={-6}>
          <Home size={16} className="text-cyan-600" /> Home Assistant & Zigbee
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="cyan" className="-top-6 -right-3 sm:-right-7" rotateDeg={6}>
          <Cpu size={16} /> 10 Module Practice
        </ScatteredGlassBadge>

        <Magnetic3DCard>
          <div className="w-full p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-b from-white via-slate-50 to-cyan-50/50 border border-slate-200 text-zinc-950 shadow-[0_25px_60px_-15px_rgba(14,165,233,0.15)] relative overflow-hidden text-center flex flex-col items-center">
            <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
              <span className="text-[11px] font-black uppercase tracking-widest text-cyan-950 bg-cyan-100 border border-cyan-300 px-4 py-1.5 rounded-full mb-5 shadow-sm inline-flex items-center gap-2">
                <Home size={13} className="text-cyan-700" />
                Automatizări & Casă Inteligentă
              </span>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4 leading-tight text-slate-900">
                Reznex integrează acum și secțiunea Smart Home.
              </h2>

              <p className="text-slate-600 text-xs sm:text-base font-semibold leading-relaxed mb-8 max-w-lg">
                De la protocolul Zigbee și relee integrate în doze, până la senzori de prezență, termostate inteligente și rutine complexe în Home Assistant. Explicate pas cu pas.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full mb-8 text-left">
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                  <span className="text-xs font-black text-slate-900 block mb-1">Wi-Fi vs. Zigbee</span>
                  <p className="text-[11px] text-slate-600 font-semibold leading-snug">Alege protocolul corect pentru casa ta.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                  <span className="text-xs font-black text-slate-900 block mb-1">Senzori & Rutine</span>
                  <p className="text-[11px] text-slate-600 font-semibold leading-snug">Scenarii automate de iluminat și climă.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                  <span className="text-xs font-black text-slate-900 block mb-1">Ecosisteme & Hubs</span>
                  <p className="text-[11px] text-slate-600 font-semibold leading-snug">Home Assistant, Tuya, Zigbee2MQTT.</p>
                </div>
              </div>

              <Link
                href="/smarthome"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-950 hover:bg-slate-900 text-cyan-300 font-black text-sm transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 group mb-8 border border-slate-800"
              >
                <Home size={18} className="text-cyan-400" />
                <span>Ghidul Complet Smart Home</span>
                <ArrowRight size={16} className="stroke-[3] text-white group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 shadow-sm">
                <Gift size={15} className="text-cyan-600 shrink-0" />
                <span>Psst! La finalul celor 10 module te așteaptă un <strong>cadou special</strong> din partea Reznex :)</span>
              </div>
            </div>
          </div>
        </Magnetic3DCard>
      </motion.div>
    </section>
  );
}

function PortfolioSection() {
  return (
    <section className="py-20 px-4 sm:px-6 relative z-10 overflow-hidden">
      <motion.div
        variants={portfolioVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="max-w-4xl mx-auto relative"
      >
        <ScatteredGlassBadge variant="yellow" className="-top-6 -left-3 sm:-left-7" rotateDeg={-6}>
          <Briefcase size={16} /> Portofoliu Tehnic
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="dark" className="-top-6 -right-3 sm:-right-7" rotateDeg={6}>
          <Award size={16} className="text-[#facc15]" /> Export PDF Instant
        </ScatteredGlassBadge>

        <Magnetic3DCard>
          <div className="w-full p-8 sm:p-12 rounded-3xl bg-white border border-zinc-200 text-zinc-950 shadow-[0_25px_60px_rgba(0,0,0,0.06)] relative overflow-hidden text-center flex flex-col items-center">
            <span className="text-[11px] font-black uppercase tracking-widest text-zinc-900 bg-[#facc15] px-3.5 py-1.5 rounded-full mb-5 shadow-sm">
              NOU Pe Reznex
            </span>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4 leading-tight max-w-xl">
              Munca ta pe Reznex este acum și pe PDF.
            </h2>

            <p className="text-zinc-600 text-xs sm:text-base font-semibold leading-relaxed mb-8 max-w-lg">
              Transformă automat toate proiectele, documentația și realizările tale hardware într-un portofoliu profesional pregătit pentru angajatori.
            </p>

            <Link
              href="/portofoliu"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-zinc-950 hover:bg-black text-white font-black text-sm transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 group"
            >
              <Briefcase size={18} className="text-[#facc15]" />
              <span>Vezi Portofoliul Tău</span>
              <ExternalLink size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
            </Link>
          </div>
        </Magnetic3DCard>
      </motion.div>
    </section>
  );
}

function CybersecuritySection() {
  return (
    <section className="py-20 px-4 sm:px-6 relative z-10 overflow-hidden" style={{ perspective: "1000px" }}>
      <motion.div
        variants={cyberVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto relative"
      >
        <ScatteredGlassBadge variant="emerald" className="-top-6 -left-3 sm:-left-7" rotateDeg={-5}>
          <ShieldAlert size={16} /> Offensive & Defensive
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="glass" className="-top-6 -right-3 sm:-right-7" rotateDeg={6}>
          <Lock size={16} className="text-emerald-600" /> 100% Practic
        </ScatteredGlassBadge>

        <Magnetic3DCard>
          <div className="w-full p-8 sm:p-12 rounded-3xl bg-emerald-50 border border-emerald-200 text-zinc-950 shadow-[0_20px_50px_rgba(16,185,129,0.12)] relative overflow-hidden text-center flex flex-col items-center">
            <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
              <span className="text-[11px] font-black uppercase tracking-widest text-emerald-950 bg-emerald-300 border border-emerald-400 px-3.5 py-1.5 rounded-full mb-5 shadow-sm inline-flex items-center gap-1.5">
                <Terminal size={13} className="text-emerald-950" />
                Securitate Cibernetică Explicată
              </span>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4 leading-tight text-zinc-950">
                Reznex integrează acum și Cybersecurity.
              </h2>

              <p className="text-zinc-700 text-xs sm:text-base font-semibold leading-relaxed mb-8 max-w-lg">
                De la vulnerabilități Wi-Fi cu ESP32 și atacuri MITM, până la protocoale radio și fortificarea rețelelor. Explicate simplu, pe românește.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mb-8 text-left">
                <div className="p-3.5 rounded-2xl bg-white border border-emerald-200 shadow-sm">
                  <span className="text-xs font-black text-emerald-800 block mb-0.5">Fundamente Rețele</span>
                  <p className="text-[11px] text-zinc-600 font-semibold leading-snug">DNS, IP, HTTPS și vulnerabilități.</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-emerald-200 shadow-sm">
                  <span className="text-xs font-black text-emerald-800 block mb-0.5">Hardware Hacking</span>
                  <p className="text-[11px] text-zinc-600 font-semibold leading-snug">ESP32 Deauth, BadUSB & RF.</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-emerald-200 shadow-sm">
                  <span className="text-xs font-black text-emerald-800 block mb-0.5">Ghiduri Defensive</span>
                  <p className="text-[11px] text-zinc-600 font-semibold leading-snug">Cum îți protejezi rețeaua proprie.</p>
                </div>
              </div>

              <Link
                href="/cybersecurity"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-emerald-950 hover:bg-black text-emerald-300 font-black text-sm transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 group"
              >
                <ShieldAlert size={18} />
                <span>Accesează Hub-ul de Cybersecurity</span>
                <ArrowRight size={16} className="stroke-[3] text-white group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </Magnetic3DCard>
      </motion.div>
    </section>
  );
}

// ─── CARD NOU: CURS RFID & NFC ARCHITECTURE ──────────────────────────────────

function RfidSection() {
  return (
    <section className="py-20 px-4 sm:px-6 relative z-10 overflow-hidden" style={{ perspective: "1000px" }}>
      <motion.div
        variants={rfidVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto relative"
      >
        <ScatteredGlassBadge variant="yellow" className="-top-6 -left-3 sm:-left-7" rotateDeg={-6}>
          <RfidChipSvgIcon className="w-4 h-4 text-black" /> Curs RFID & NFC 100% Gratuit
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="amberDark" className="-top-6 -right-3 sm:-right-7" rotateDeg={5}>
          <Award size={16} className="text-[#facc15]" /> Diplomă PDF Cadou
        </ScatteredGlassBadge>

        <Magnetic3DCard>
          <div className="w-full p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-b from-zinc-950 via-zinc-900 to-black border border-amber-500/40 text-white shadow-[0_25px_60px_rgba(250,204,21,0.18)] relative overflow-hidden text-center flex flex-col items-center">
            
            {/* Ambient Accent Glow Background */}
            <div className="absolute top-0 right-1/2 translate-x-1/2 w-96 h-48 bg-[#facc15]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
              <span className="text-[11px] font-black uppercase tracking-widest text-[#facc15] bg-amber-950/80 border border-amber-800 px-4 py-1.5 rounded-full mb-5 shadow-sm inline-flex items-center gap-2">
                <RfidChipSvgIcon className="w-3.5 h-3.5 text-[#facc15]" />
                Modul Tehnic & Hardware Security
              </span>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4 leading-tight text-white">
                Ghidul Aplicat de Arhitectură RFID & NFC.
              </h2>

              <p className="text-zinc-300 text-xs sm:text-base font-semibold leading-relaxed mb-8 max-w-lg">
                Învață cum funcționează cartelele de acces pe 125kHz și 13.56MHz, criptoanaliza Mifare Classic, DESFire EV2/EV3 și emularea cu Flipper Zero.
              </p>

              {/* Grid 3 caracteristici din curs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full mb-8 text-left">
                <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-sm">
                  <span className="text-xs font-black text-[#facc15] block mb-1">125kHz vs. 13.56MHz</span>
                  <p className="text-[11px] text-zinc-400 font-semibold leading-snug">Diferențe între taguri simple și criptate.</p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-sm">
                  <span className="text-xs font-black text-[#facc15] block mb-1">Criptoanaliză & Audit</span>
                  <p className="text-[11px] text-zinc-400 font-semibold leading-snug">Vulnerabilități Crypto1 și atacuri Nested.</p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-sm">
                  <span className="text-xs font-black text-[#facc15] block mb-1">Protecție & Scuturi</span>
                  <p className="text-[11px] text-zinc-400 font-semibold leading-snug">Portofele Faraday și bruiaj activ RFID.</p>
                </div>
              </div>

              {/* Buton catre /rfid */}
              <Link
                href="/rfid"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-300 shadow-[0_10px_30px_rgba(250,204,21,0.3)] hover:scale-105 active:scale-95 group mb-8"
              >
                <RfidChipSvgIcon className="w-5 h-5 text-black" />
                <span>Accesează Cursul RFID</span>
                <ArrowRight size={16} className="stroke-[3] text-black group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Banner disclaimer cu Cadou Exclusiv Reznex */}
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-zinc-900/90 border border-amber-500/30 text-xs font-bold text-zinc-200 shadow-sm">
                <Gift size={15} className="text-[#facc15] shrink-0" />
                <span>Psst! La finalizarea celor 9 lecții aplicate te așteaptă un <strong>cadou special</strong> din partea Reznex! :)</span>
              </div>
            </div>
          </div>
        </Magnetic3DCard>
      </motion.div>
    </section>
  );
}

function BentoSection() {
  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 relative z-10 overflow-hidden">
      <motion.div
        variants={bentoVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto relative pt-4 sm:pt-0"
      >
        <ScatteredGlassBadge
          variant="amberDark"
          className="-top-3 sm:-top-6 left-2 sm:-left-7 text-[10px] sm:text-xs px-2.5 py-1 sm:px-4 sm:py-2 whitespace-nowrap"
          rotateDeg={-3}
        >
          <Compass size={13} className="text-amber-400 shrink-0" />
          <span>Hub Echipamente</span>
        </ScatteredGlassBadge>

        <ScatteredGlassBadge
          variant="yellow"
          className="-top-3 sm:-top-6 right-2 sm:-right-7 text-[10px] sm:text-xs px-2.5 py-1 sm:px-4 sm:py-2 whitespace-nowrap"
          rotateDeg={3}
        >
          <Library size={13} className="shrink-0" />
          <span>Toate Uneltele</span>
        </ScatteredGlassBadge>

        <Magnetic3DCard>
          <div className="w-full p-5 sm:p-12 pt-10 sm:pt-12 rounded-3xl bg-zinc-950 border border-amber-500/30 text-white shadow-[0_25px_60px_rgba(0,0,0,0.4)] relative overflow-hidden text-center flex flex-col items-center">
            
            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-amber-300 bg-amber-950/80 border border-amber-800 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full mb-4 sm:mb-5 shadow-sm inline-flex items-center gap-1.5">
              <Library size={12} className="text-amber-400 shrink-0" />
              <span>Ghidul Tău Pe Reznex</span>
            </span>

            <h2 className="text-xl sm:text-4xl font-black tracking-tight mb-3 sm:mb-4 leading-tight max-w-xl text-white">
              Nu știi de unde să începi sau ce poți face pe platformă?
            </h2>

            <p className="text-zinc-400 text-xs sm:text-base font-semibold leading-relaxed mb-6 sm:mb-8 max-w-lg">
              Am adunat toate funcționalitățile, instrumentele, grilele radio și ghidurile tehnice într-un singur loc. Descoperă tot ce îți oferă ecosistemul Reznex.
            </p>

            <Link
              href="/biblioteca"
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-xs sm:text-sm transition-all duration-300 shadow-[0_10px_25px_rgba(250,204,21,0.25)] hover:scale-105 active:scale-95 group"
            >
              <Library size={16} className="shrink-0" />
              <span className="truncate">Explorează Biblioteca Reznex</span>
              <ArrowRight size={16} className="stroke-[3] text-black group-hover:translate-x-1 transition-transform shrink-0" />
            </Link>

          </div>
        </Magnetic3DCard>
      </motion.div>
    </section>
  );
}

const FEATURES = [
  { Icon: FolderOpen, title: "Proiecte reale", desc: "Publicate de makeri din România, cu cod sursă, scheme și documentație completă." },
  { Icon: Wrench, title: "Publici simplu", desc: "Încarcă proiectul tău în câteva minute. Fără aprobări inutile." },
  { Icon: BookOpen, title: "Tutoriale pas cu pas", desc: "Ghiduri tehnice scrise pentru a învăța concepte reale de inginerie." },
  { Icon: Layers, title: "Categorii curate", desc: "ESP32, Arduino, STM32, PCB Design, Senzori și Robotică." },
  { Icon: CircuitBoard, title: "Resurse Hardware", desc: "Pinout-uri, biblioteci testate și recomandări de componente." },
  { Icon: Users, title: "Comunitate Directă", desc: "Schimb de experiență și suport tehnic în comunitatea Discord." },
];

function FeaturesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 relative z-10 overflow-hidden">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <span className="text-xs font-black uppercase tracking-widest text-[#facc15] bg-black px-4 py-1.5 rounded-full mb-4 shadow-sm inline-flex items-center gap-1.5">
          <Sparkles size={14} /> Ce oferim
        </span>

        <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tighter mb-12 max-w-xl">
          Tot ce ai nevoie pentru proiectul tău
        </h2>

        <motion.div
          variants={featuresContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full text-left"
        >
          {FEATURES.map((f) => (
            <motion.div
              key={f.title}
              variants={featureCardVariants}
              whileHover={{ y: -6, scale: 1.03 }}
              className="p-6 rounded-3xl bg-white border border-zinc-200 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#facc15] text-black font-extrabold flex items-center justify-center mb-4 shadow-sm">
                <f.Icon size={20} />
              </div>
              <h3 className="text-base font-black text-zinc-950 mb-1.5 tracking-tight">{f.title}</h3>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── 6. Main App Component ──────────────────────────────────────────────────

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative overflow-x-hidden`}>
      <ReznexBackgroundLogo />

      <Navbar />
      <main className="relative z-10 overflow-hidden">
        <Hero />
        <SmartHomeSection />
        <PortfolioSection />
        <CybersecuritySection />
        <RfidSection />
        <BentoSection />
        <FeaturesSection />
        <PWAHomepageSection />
      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}