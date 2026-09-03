"use client";

import { motion, Variants } from "framer-motion";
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
  Award,
  Download,
  ShieldAlert,
  Lock,
  Terminal,
  Library,
  Compass,
  Laugh,
  Smile,
  Info,
  Home,
  Cpu,
  Gift,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații Premium de Scroll ───────────

const premiumScrollReveal: Variants = {
  hidden: { 
    opacity: 0, 
    y: 80, 
    scale: 0.92, 
    filter: "blur(12px)" 
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 18,
      mass: 0.8,
    },
  },
};

const staggerChildrenCascade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const cardPopAnim: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.9, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 140,
      damping: 16,
    },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0.4, y: 30 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 220,
      damping: 16,
      delay: customDelay,
    },
  }),
};

// ─── Background Logo Subtil ──────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.015]" 
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.04, 1],
        }}
        transition={{
          rotate: { duration: 140, repeat: Infinity, ease: "linear" },
          scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[800px] h-[800px] sm:w-[1000px] sm:h-[1000px] relative opacity-[0.015] grayscale mix-blend-multiply"
      >
        <Image
          src="/vercel.svg"
          alt="Reznex Logo Background"
          fill
          priority
          className="object-contain"
        />
      </motion.div>

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#facc15]/8 blur-[160px] rounded-full" />
    </div>
  );
}

// ─── Componentă Badge Liquid Glass ────────────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "yellow",
  rotateDeg = 0,
  delay = 0,
  floatDuration = 5,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "yellow" | "glass" | "dark" | "pink" | "emerald" | "amberDark" | "cyan";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
}) {
  const bgStyles = {
    yellow: "bg-[#facc15] text-black font-extrabold shadow-[0_10px_30px_rgba(250,204,21,0.4)] border border-[#fde047]",
    glass: "bg-white/90 backdrop-blur-xl text-zinc-950 font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-white",
    dark: "bg-zinc-900/90 backdrop-blur-xl text-white font-extrabold shadow-[0_12px_35px_rgba(0,0,0,0.5)] border border-white/20",
    pink: "bg-rose-400 text-white font-extrabold shadow-[0_10px_30px_rgba(251,113,133,0.35)] border border-rose-300",
    emerald: "bg-emerald-500 text-white font-extrabold shadow-[0_10px_30px_rgba(16,185,129,0.35)] border border-emerald-400",
    amberDark: "bg-amber-950 text-amber-300 font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.4)] border border-amber-800/80",
    cyan: "bg-cyan-500 text-white font-extrabold shadow-[0_10px_30px_rgba(6,182,212,0.35)] border border-cyan-300",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20px" }}
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none cursor-pointer ${className}`}
    >
      <motion.div
        animate={{
          y: [-6, 6, -6],
          rotate: [rotateDeg, rotateDeg + 2, rotateDeg - 1, rotateDeg],
        }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.2,
        }}
        whileHover={{
          scale: 1.12,
          rotate: 0,
          y: -4,
          transition: { type: "spring", stiffness: 400, damping: 14 },
        }}
        whileTap={{ scale: 0.92 }}
        className={`px-4 py-2.5 rounded-full text-xs sm:text-sm flex items-center gap-2.5 transition-shadow duration-300 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────

function Hero() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={premiumScrollReveal}
      className="pt-32 pb-16 px-4 sm:px-6 relative flex flex-col items-center text-center z-10"
    >
      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#facc15]/15 backdrop-blur-md border border-[#facc15]/30 text-xs font-black text-amber-950 mb-8 shadow-sm hover:scale-105 transition-transform cursor-default"
        >
          <span className="px-2.5 py-0.5 rounded-full bg-[#facc15] text-black text-[11px] uppercase font-black tracking-wider shadow-sm">
            GRATUIT 
          </span>
          <span>Comunitatea Makerilor din România</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter text-zinc-950 leading-[1.08] mb-6"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Unde ideile makerilor <br />
          din România prind{" "}
          <motion.span
            whileHover={{ scale: 1.06, rotate: 1.5 }}
            transition={{ type: "spring", stiffness: 350 }}
            className="text-black bg-[#facc15] px-4 py-1 rounded-2xl inline-block -rotate-1 shadow-[0_8px_25px_rgba(250,204,21,0.35)] border border-[#eab308] cursor-pointer"
          >
            formă.
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg text-zinc-600 font-semibold leading-relaxed mb-10 max-w-2xl mx-auto tracking-tight"
        >
          Află problemele schemelor tale electronice, găsește grile ANCOM actualizate și descarcă cod sursă optimizat direct de la profesioniști.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-300 shadow-[0_10px_25px_rgba(250,204,21,0.3)] hover:scale-105 active:scale-95"
          >
            <span>Explorează Proiectele</span>
            <ArrowRight size={18} className="stroke-[3]" />
          </Link>

          <Link
            href="/cybersecurity"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-black text-zinc-900 bg-white/80 backdrop-blur-md border border-zinc-200 shadow-sm transition-all duration-300 hover:bg-zinc-50 hover:scale-105 active:scale-95"
          >
            Cybersecurity
          </Link>
        </motion.div>

        {/* Card Radio - Stil Deschidere Caldă (Amber Clean) */}
        <div className="w-full max-w-3xl relative mt-4">
          <ScatteredGlassBadge variant="yellow" className="-top-6 -left-2 sm:-left-6" rotateDeg={-5} delay={0.15} floatDuration={4.8}>
            <ShieldCheck size={16} /> Grile ANCOM 2026
          </ScatteredGlassBadge>

          <ScatteredGlassBadge variant="glass" className="-top-6 -right-2 sm:-right-6" rotateDeg={5} delay={0.3} floatDuration={5.2}>
            <Calculator size={16} className="text-amber-500" /> Calculatoare RF
          </ScatteredGlassBadge>

          <motion.div
            whileHover={{ y: -6, scale: 1.005 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="w-full p-8 sm:p-12 rounded-3xl bg-amber-50/70 border border-amber-200/80 text-zinc-950 shadow-[0_20px_50px_rgba(251,191,36,0.12)] backdrop-blur-xl relative overflow-hidden text-center flex flex-col items-center"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#facc15]/20 blur-[100px] rounded-full pointer-events-none" />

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
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

// ─── Smart Home Section (Stil Liquid Glass Premium & Translucent Metallic) ──

function SmartHomeSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={premiumScrollReveal}
      className="py-16 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-4xl mx-auto relative">
        {/* Pastilă Stânga: Translucent Metallic Glass */}
        <motion.div
          custom={0.15}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20px" }}
          variants={badgePopAnim}
          className="absolute -top-6 -left-3 sm:-left-7 z-30 pointer-events-auto select-none cursor-pointer"
        >
          <motion.div
            animate={{
              y: [-6, 6, -6],
              rotate: [-6, -4, -7, -6],
            }}
            transition={{
              duration: 4.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.08, rotate: 0, y: -4 }}
            className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-black flex items-center gap-2.5 text-slate-800 bg-gradient-to-r from-slate-100/80 via-white/60 to-slate-200/70 backdrop-blur-2xl border border-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)]"
          >
            <Home size={16} className="text-cyan-600" />
            <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Home Assistant & Zigbee
            </span>
          </motion.div>
        </motion.div>

        {/* Pastilă Dreapta: Translucent Metallic Glass */}
        <motion.div
          custom={0.3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20px" }}
          variants={badgePopAnim}
          className="absolute -top-6 -right-3 sm:-right-7 z-30 pointer-events-auto select-none cursor-pointer"
        >
          <motion.div
            animate={{
              y: [-6, 6, -6],
              rotate: [6, 8, 5, 6],
            }}
            transition={{
              duration: 5.0,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.1,
            }}
            whileHover={{ scale: 1.08, rotate: 0, y: -4 }}
            className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-black flex items-center gap-2.5 text-slate-800 bg-gradient-to-r from-slate-100/80 via-white/60 to-slate-200/70 backdrop-blur-2xl border border-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)]"
          >
            <Cpu size={16} className="text-cyan-500" />
            <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              10 Module Practice
            </span>
          </motion.div>
        </motion.div>

        {/* Blocul Principal Liquid Glass */}
        <motion.div
          whileHover={{ y: -6, scale: 1.005 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="w-full p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-b from-white/70 via-slate-50/40 to-cyan-50/30 backdrop-blur-2xl border border-white/60 text-zinc-950 shadow-[0_25px_60px_-15px_rgba(14,165,233,0.08),inset_0_1px_2px_rgba(255,255,255,0.9)] relative overflow-hidden text-center flex flex-col items-center"
        >
          {/* Reflexii Lichide & Gradient de Fundal */}
          <div className="absolute -top-28 -right-28 w-96 h-96 bg-gradient-to-br from-cyan-300/20 via-sky-200/15 to-transparent blur-[90px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-28 -left-28 w-96 h-96 bg-gradient-to-tr from-blue-300/15 via-cyan-100/20 to-transparent blur-[90px] rounded-full pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80 pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
            {/* Tag Badge Translucent */}
            <span className="text-[11px] font-black uppercase tracking-widest text-cyan-950 bg-gradient-to-r from-cyan-500/15 via-sky-400/15 to-cyan-500/10 border border-cyan-500/30 backdrop-blur-md px-4 py-1.5 rounded-full mb-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)] inline-flex items-center gap-2">
              <Home size={13} className="text-cyan-700" />
              Automatizări & Casă Inteligentă
            </span>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4 leading-tight text-slate-900">
              Reznex integrează acum și secțiunea Smart Home.
            </h2>

            <p className="text-slate-600 text-xs sm:text-base font-semibold leading-relaxed mb-8 max-w-lg">
              De la protocolul Zigbee și relee integrate în doze, până la senzori de prezență, termostate inteligente și rutine complexe în Home Assistant. Explicate pas cu pas.
            </p>

            {/* Grid Mini-Carduri Liquid Glass */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full mb-8 text-left">
              <div className="p-4 rounded-2xl bg-white/40 border border-white/70 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.02),inset_0_1px_1px_rgba(255,255,255,0.8)] hover:bg-white/60 transition-colors">
                <span className="text-xs font-black text-slate-900 block mb-1">Wi-Fi vs. Zigbee</span>
                <p className="text-[11px] text-slate-600 font-semibold leading-snug">Alege protocolul corect pentru casa ta.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/40 border border-white/70 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.02),inset_0_1px_1px_rgba(255,255,255,0.8)] hover:bg-white/60 transition-colors">
                <span className="text-xs font-black text-slate-900 block mb-1">Senzori & Rutine</span>
                <p className="text-[11px] text-slate-600 font-semibold leading-snug">Scenarii automate de iluminat și climă.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/40 border border-white/70 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.02),inset_0_1px_1px_rgba(255,255,255,0.8)] hover:bg-white/60 transition-colors">
                <span className="text-xs font-black text-slate-900 block mb-1">Ecosisteme & Hubs</span>
                <p className="text-[11px] text-slate-600 font-semibold leading-snug">Home Assistant, Tuya, Zigbee2MQTT.</p>
              </div>
            </div>

            {/* CTA Button Premium */}
            <Link
              href="/smarthome"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-950 hover:bg-slate-900 text-cyan-300 font-black text-sm transition-all duration-300 shadow-[0_10px_30px_rgba(15,23,42,0.25)] hover:scale-105 active:scale-95 group mb-8 border border-slate-800"
            >
              <Home size={18} className="text-cyan-400" />
              <span>Ghidul Complet Smart Home</span>
              <ArrowRight size={16} className="stroke-[3] text-white group-hover:translate-x-1 transition-transform" />
            </Link>

            {/* Disclaimer Cadou Metallic Glass */}
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-white/80 via-slate-50/60 to-white/80 border border-white/90 text-xs font-bold text-slate-800 shadow-[0_4px_15px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,1)] backdrop-blur-md">
              <Gift size={15} className="text-cyan-600 shrink-0" />
              <span>Psst! La finalul celor 10 module te așteaptă un <strong>cadou special</strong> din partea Reznex :)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

// ─── Portfolio Section (Stil Alb Impecabil / Minimalist) ────────────────────

function PortfolioSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={premiumScrollReveal}
      className="py-16 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-4xl mx-auto relative">
        <ScatteredGlassBadge variant="yellow" className="-top-6 -left-3 sm:-left-7" rotateDeg={-6} delay={0.2} floatDuration={4.5}>
          <Briefcase size={16} /> Portofoliu Tehnic
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="dark" className="-top-6 -right-3 sm:-right-7" rotateDeg={6} delay={0.35} floatDuration={5}>
          <Download size={16} className="text-[#facc15]" /> Export PDF Instant
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="glass" className="-bottom-6 left-4 sm:left-8 hidden sm:flex" rotateDeg={4} delay={0.5} floatDuration={4.2}>
          <Award size={16} className="text-amber-500" /> CV pentru Ingineri
        </ScatteredGlassBadge>

        <motion.div
          whileHover={{ y: -6, scale: 1.005 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="w-full p-8 sm:p-12 rounded-3xl bg-white/90 backdrop-blur-xl border border-zinc-200/80 text-zinc-950 shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative overflow-hidden text-center flex flex-col items-center"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#facc15]/15 blur-[120px] rounded-full pointer-events-none" />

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
        </motion.div>
      </div>
    </motion.section>
  );
}

// ─── Cybersecurity Section (Stil Emerald Cyber-Glass Deschidere) ───────────

function CybersecuritySection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={premiumScrollReveal}
      className="py-16 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-4xl mx-auto relative">
        <ScatteredGlassBadge
          variant="emerald"
          className="-top-6 -left-3 sm:-left-7"
          rotateDeg={-5}
          delay={0.15}
          floatDuration={4.6}
        >
          <ShieldAlert size={16} /> Offensive & Defensive
        </ScatteredGlassBadge>

        <ScatteredGlassBadge
          variant="glass"
          className="-top-6 -right-3 sm:-right-7"
          rotateDeg={6}
          delay={0.3}
          floatDuration={5.1}
        >
          <Lock size={16} className="text-emerald-600" /> 100% Practic
        </ScatteredGlassBadge>

        <motion.div
          whileHover={{ y: -6, scale: 1.005 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="w-full p-8 sm:p-12 rounded-3xl bg-emerald-50/60 border border-emerald-200/80 text-zinc-950 shadow-[0_20px_50px_rgba(16,185,129,0.08)] backdrop-blur-xl relative overflow-hidden text-center flex flex-col items-center"
        >
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-emerald-300/20 blur-[100px] rounded-full pointer-events-none" />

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
              <div className="p-3.5 rounded-2xl bg-white/80 border border-emerald-200/80 backdrop-blur-sm shadow-sm">
                <span className="text-xs font-black text-emerald-800 block mb-0.5">Fundamente Rețele</span>
                <p className="text-[11px] text-zinc-600 font-semibold leading-snug">DNS, IP, HTTPS și vulnerabilități.</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/80 border border-emerald-200/80 backdrop-blur-sm shadow-sm">
                <span className="text-xs font-black text-emerald-800 block mb-0.5">Hardware Hacking</span>
                <p className="text-[11px] text-zinc-600 font-semibold leading-snug">ESP32 Deauth, BadUSB & RF.</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/80 border border-emerald-200/80 backdrop-blur-sm shadow-sm">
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
        </motion.div>
      </div>
    </motion.section>
  );
}

// ─── Memes Section (Galben Cald + Disclaimer Haios) ─────────────────────────

function MemesSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={premiumScrollReveal}
      className="py-16 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-4xl mx-auto relative">
        <ScatteredGlassBadge
          variant="yellow"
          className="-top-6 -left-3 sm:-left-7"
          rotateDeg={-7}
          delay={0.15}
          floatDuration={4.3}
        >
          <Laugh size={16} /> Strict Unofficial
        </ScatteredGlassBadge>

        <ScatteredGlassBadge
          variant="glass"
          className="-top-6 -right-3 sm:-right-7"
          rotateDeg={5}
          delay={0.3}
          floatDuration={4.9}
        >
          <Smile size={16} className="text-amber-500" /> Magic Smoke Approved
        </ScatteredGlassBadge>

        <motion.div
          whileHover={{ y: -6, scale: 1.005 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="w-full p-8 sm:p-12 rounded-3xl bg-amber-50/90 border border-amber-200/80 text-zinc-950 shadow-[0_20px_50px_rgba(250,204,21,0.12)] backdrop-blur-xl relative overflow-hidden text-center flex flex-col items-center"
        >
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#facc15]/25 blur-[100px] rounded-full pointer-events-none" />

          <span className="text-[11px] font-black uppercase tracking-widest text-black bg-[#facc15] border border-[#eab308] px-3.5 py-1.5 rounded-full mb-5 shadow-sm inline-flex items-center gap-1.5">
            <Laugh size={13} />
            Zona Mai Puțin Serioasă
          </span>

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4 leading-tight max-w-xl text-zinc-950">
            Ai un meme bun despre condensatori prăjiți sau cod care merge doar la tine?
          </h2>

          <p className="text-zinc-700 text-xs sm:text-base font-semibold leading-relaxed mb-8 max-w-lg">
            Am deschis un spațiu underground unde poți posta cele mai dubioase, amuzante și relatable meme-uri din inginerie și electronică.
          </p>

          <Link
            href="/memes"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-zinc-950 hover:bg-black text-[#facc15] font-black text-sm transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 group mb-8"
          >
            <Laugh size={18} />
            <span>Vezi Memes & Umor Tehnic</span>
            <ArrowRight size={16} className="stroke-[3] text-white group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Disclaimer Haios jos */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-amber-200/80 text-[11px] font-bold text-zinc-600 shadow-sm">
            <Info size={14} className="text-amber-500 shrink-0" />
            <span>Totuși, fii decent :)</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

// ─── Biblioteca Section (Stil Dark Warm & Chihlimbar Cald) ─────────────────

function BentoSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={premiumScrollReveal}
      className="py-14 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-4xl mx-auto relative">
        <ScatteredGlassBadge
          variant="amberDark"
          className="-top-6 -left-3 sm:-left-7"
          rotateDeg={-6}
          delay={0.15}
          floatDuration={4.5}
        >
          <Compass size={16} className="text-amber-400" /> Hub de Echipamente & Ghiduri
        </ScatteredGlassBadge>

        <ScatteredGlassBadge
          variant="yellow"
          className="-top-6 -right-3 sm:-right-7"
          rotateDeg={6}
          delay={0.3}
          floatDuration={5}
        >
          <Library size={16} /> Toate Uneltele la Un Loc
        </ScatteredGlassBadge>

        <motion.div
          whileHover={{ y: -6, scale: 1.005 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="w-full p-8 sm:p-12 rounded-3xl bg-zinc-950 border border-amber-500/20 text-white shadow-[0_25px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl relative overflow-hidden text-center flex flex-col items-center"
        >
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#facc15]/10 blur-[120px] rounded-full pointer-events-none" />

          <span className="text-[11px] font-black uppercase tracking-widest text-amber-300 bg-amber-950/80 border border-amber-800/60 px-3.5 py-1.5 rounded-full mb-5 shadow-sm inline-flex items-center gap-1.5">
            <Library size={13} className="text-amber-400" />
            Ghidul Tău Pe Reznex
          </span>

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4 leading-tight max-w-xl text-white">
            Nu știi de unde să începi sau ce poți face pe platformă?
          </h2>

          <p className="text-zinc-400 text-xs sm:text-base font-semibold leading-relaxed mb-8 max-w-lg">
            Am adunat toate funcționalitățile, instrumentele, grilele radio și ghidurile tehnice într-un singur loc. Descoperă tot ce îți oferă ecosistemul Reznex.
          </p>

          <Link
            href="/biblioteca"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-300 shadow-[0_10px_25px_rgba(250,204,21,0.25)] hover:scale-105 active:scale-95 group"
          >
            <Library size={18} />
            <span>Explorează Biblioteca Reznex</span>
            <ArrowRight size={16} className="stroke-[3] text-black group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}

// ─── Features Grid Section ────────────────────────────────────────────────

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
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={premiumScrollReveal}
      className="py-16 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <motion.span
          whileHover={{ rotate: 2, scale: 1.05 }}
          className="text-xs font-black uppercase tracking-widest text-[#facc15] bg-black px-4 py-1.5 rounded-full mb-4 shadow-sm inline-flex items-center gap-1.5 cursor-default"
        >
          <Sparkles size={14} /> Ce oferim
        </motion.span>

        <h2
          className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tighter mb-12 max-w-xl"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Tot ce ai nevoie pentru proiectul tău
        </h2>

        <motion.div
          variants={staggerChildrenCascade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full text-left"
        >
          {FEATURES.map((f) => (
            <motion.div
              key={f.title}
              variants={cardPopAnim}
              whileHover={{
                y: -6,
                scale: 1.02,
                transition: { type: "spring", stiffness: 350, damping: 16 },
              }}
              className="p-6 rounded-3xl bg-white/80 backdrop-blur-md border border-zinc-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-lg hover:border-zinc-300 transition-all duration-300 relative overflow-hidden"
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
    </motion.section>
  );
}

// ─── Main App Component ───────────────────────────────────────────────────

export default function App() {
  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative`}
    >
      <ReznexBackgroundLogo />

      <Navbar />
      <main className="relative z-10 overflow-hidden">
        <Hero />
        <SmartHomeSection />
        <PortfolioSection />
        <CybersecuritySection /> 
        <MemesSection />
        <BentoSection />
        <FeaturesSection />
      </main>
      <Footer />
      <DiscordModal />
    </div>
  );
}