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
  ArrowUpRight,
  Waves,
  Zap,
  Sparkles,
  Cpu,
  Layers3,
  FileCode,
  FileText,
  Download,
  Briefcase,
  ExternalLink,
  Award,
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

// ─── Animații Ultra-Evidente la Scroll ──────────────────────────────────────

const superPunchyScroll: Variants = {
  hidden: { opacity: 0, y: 90, scale: 0.88, filter: "blur(16px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 140,
      damping: 18,
      mass: 0.9,
    },
  },
};

const staggerSuperFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.05,
    },
  },
};

const cardPopAnim: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.85, filter: "blur(12px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 16,
    },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0, y: 50, rotate: -20 },
  visible: (customDelay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 280,
      damping: 12,
      delay: customDelay,
    },
  }),
};

// ─── Background Logo Subtil ──────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.012]" 
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />

      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.06, 1],
        }}
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: "linear" },
          scale: { duration: 14, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[850px] h-[850px] sm:w-[1100px] sm:h-[1100px] relative opacity-[0.015] grayscale mix-blend-multiply"
      >
        <Image
          src="/vercel.svg"
          alt="Reznex Logo Background"
          fill
          priority
          className="object-contain"
        />
      </motion.div>

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[#facc15]/10 blur-[180px] rounded-full" />
    </div>
  );
}

// ─── Componentă Badge Liquid Glass ─────────────────────────────────────────

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "yellow",
  rotateDeg = 0,
  delay = 0,
  floatDuration = 4,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "yellow" | "pink" | "dark" | "glass";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
}) {
  const bgStyles = {
    yellow: "bg-[#facc15] text-black font-extrabold shadow-[0_12px_35px_rgba(250,204,21,0.45)] border border-[#fde047]",
    pink: "bg-[#ff9e99]/90 backdrop-blur-2xl text-black font-extrabold shadow-[0_12px_35px_rgba(255,158,153,0.35)] border border-[#ffc4c1]",
    dark: "bg-zinc-900/90 backdrop-blur-2xl text-white font-extrabold shadow-[0_14px_40px_rgba(0,0,0,0.6)] border border-white/20",
    glass: "bg-white/85 backdrop-blur-2xl text-zinc-950 font-extrabold shadow-[0_12px_35px_rgba(255,255,255,0.4)] border border-white",
  };

  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10px" }}
      variants={badgePopAnim}
      className={`absolute z-30 pointer-events-auto select-none cursor-pointer ${className}`}
    >
      <motion.div
        animate={{
          y: [0, -14, 0],
          rotate: [rotateDeg, rotateDeg + 5, rotateDeg],
        }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.3,
        }}
        whileHover={{
          scale: 1.15,
          rotate: 0,
          transition: { type: "spring", stiffness: 400, damping: 12 },
        }}
        whileTap={{ scale: 0.9 }}
        className={`px-4.5 py-2.5 rounded-full text-xs sm:text-sm flex items-center gap-2 ${bgStyles[variant]}`}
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
      viewport={{ once: true, amount: 0.1 }}
      variants={superPunchyScroll}
      className="pt-36 pb-20 px-4 sm:px-6 relative flex flex-col items-center text-center z-10"
    >
      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 15 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#facc15]/15 backdrop-blur-md border border-[#facc15]/30 text-xs font-black text-amber-950 mb-8 shadow-sm hover:scale-105 transition-transform cursor-default"
        >
          <span className="px-2.5 py-0.5 rounded-full bg-[#facc15] text-black text-[11px] uppercase font-black tracking-wider shadow-sm">
            GRATUIT & OPEN SOURCE
          </span>
          <span>Comunitatea Makerilor & Radioamatorilor</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter text-zinc-950 leading-[1.05] mb-6"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Unde ideile makerilor <br />
          din România prind{" "}
          <motion.span
            whileHover={{ scale: 1.08, rotate: 2 }}
            transition={{ type: "spring", stiffness: 350 }}
            className="text-black bg-[#facc15] px-4 py-1 rounded-2xl inline-block -rotate-1 shadow-[0_10px_30px_rgba(250,204,21,0.45)] border border-[#eab308] cursor-pointer"
          >
            formă.
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-base sm:text-lg text-zinc-600 font-semibold leading-relaxed mb-10 max-w-2xl mx-auto tracking-tight"
        >
          Află problemele schemelor tale electronice, găsește grile ANCOM actualizate și descarcă cod sursă optimizat direct de la profesioniști.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-300 shadow-[0_12px_30px_rgba(250,204,21,0.35)] hover:scale-105 active:scale-95"
          >
            <span>Explorează Proiectele</span>
            <ArrowRight size={18} className="stroke-[3]" />
          </Link>

          <Link
            href="/despre"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-black text-zinc-900 bg-white/80 backdrop-blur-md border border-zinc-200/90 shadow-sm transition-all duration-300 hover:bg-zinc-50 hover:scale-105 active:scale-95"
          >
            Despre Reznex
          </Link>
        </motion.div>

        {/* Card Radio cu BADGES PLUTITOARE */}
        <div className="w-full max-w-4xl relative mt-4">
          <ScatteredGlassBadge variant="yellow" className="-top-8 -left-2 sm:-left-8" rotateDeg={-12} delay={0.2} floatDuration={4.2}>
            <ShieldCheck size={16} /> Grile ANCOM 2026
          </ScatteredGlassBadge>

          <ScatteredGlassBadge variant="glass" className="-top-9 -right-2 sm:-right-6" rotateDeg={10} delay={0.45} floatDuration={3.8}>
            <Calculator size={16} /> Calculatoare RF
          </ScatteredGlassBadge>

          <ScatteredGlassBadge variant="dark" className="-bottom-7 -left-3 sm:left-2" rotateDeg={7} delay={0.7} floatDuration={4.5}>
            <Waves size={16} className="text-[#facc15]" /> Undă Scurtă HF
          </ScatteredGlassBadge>

          <ScatteredGlassBadge variant="pink" className="-bottom-9 -right-3 sm:right-2" rotateDeg={-8} delay={0.95} floatDuration={4}>
            <Zap size={16} /> Transmisii LoRa / APRS
          </ScatteredGlassBadge>

          <motion.div
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="w-full p-8 sm:p-12 rounded-3xl bg-[#18181b]/95 backdrop-blur-3xl border border-zinc-800/90 text-white shadow-[0_25px_70px_rgba(0,0,0,0.35)] relative overflow-hidden text-left"
          >
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#facc15]/15 blur-[110px] rounded-full pointer-events-none" />

            <div className="max-w-2xl mx-auto text-center flex flex-col items-center py-4 relative z-10">
              <span className="text-xs font-black uppercase tracking-widest text-[#facc15] bg-black/80 border border-[#facc15]/30 px-3.5 py-1.5 rounded-full mb-5 inline-block shadow-sm">
                Ecosistem Radio & RF
              </span>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4 leading-tight">
                Reznex este acum și casă pentru Radioamatori.
              </h2>

              <p className="text-zinc-400 text-xs sm:text-base font-semibold leading-relaxed mb-8 max-w-lg">
                Toate resursele necesare pentru emisie-recepție, unde scurte, echipamente și pregătire completă pentru examenul ANCOM.
              </p>

              <Link
                href="/radio"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-sm transition-all duration-300 shadow-[0_12px_30px_rgba(250,204,21,0.3)] hover:scale-105 active:scale-95"
              >
                <Radio size={18} />
                <span>Accesează Secțiunea Radio</span>
                <ArrowRight size={16} className="stroke-[3]" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

// ─── Portfolio Section (NOUĂ: Call to Action Portofoliu & Export PDF) ───────

function PortfolioSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={superPunchyScroll}
      className="py-16 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-4xl mx-auto relative">
        {/* Pastile Plutitoare dedicate Portofoliului */}
        <ScatteredGlassBadge variant="pink" className="-top-7 -left-2 sm:-left-7" rotateDeg={-10} delay={0.2} floatDuration={3.9}>
          <FileText size={16} /> Export PDF Automat
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="yellow" className="-top-8 -right-2 sm:-right-6" rotateDeg={8} delay={0.4} floatDuration={4.3}>
          <Briefcase size={16} /> Portofoliu Tehnic
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="glass" className="-bottom-8 -left-3 sm:left-4" rotateDeg={6} delay={0.65} floatDuration={4.1}>
          <Award size={16} className="text-amber-500" /> CV pentru Ingineri
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="dark" className="-bottom-7 -right-3 sm:right-2" rotateDeg={-7} delay={0.85} floatDuration={3.7}>
          <Download size={16} className="text-[#facc15]" /> Descărcare Instant
        </ScatteredGlassBadge>

        {/* Card Principal Portofoliu */}
        <motion.div
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="w-full p-8 sm:p-12 rounded-3xl bg-white/90 backdrop-blur-2xl border border-zinc-200/90 text-zinc-950 shadow-[0_20px_60px_rgba(0,0,0,0.06)] relative overflow-hidden text-center flex flex-col items-center"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#facc15]/20 blur-[130px] rounded-full pointer-events-none" />

          <span className="text-xs font-black uppercase tracking-widest text-zinc-900 bg-[#facc15] px-3.5 py-1.5 rounded-full mb-5 inline-block shadow-sm">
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

// ─── Bento Grid Section ───────────────────────────────────────────────────

function BentoSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={superPunchyScroll}
      className="py-16 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-5xl mx-auto relative">
        {/* Carduri plutitoare exterioare pentru Bento Grid */}
        <ScatteredGlassBadge variant="yellow" className="-top-6 -left-3 sm:-left-6" rotateDeg={-9} delay={0.1}>
          <Cpu size={15} /> Microcontrollere
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="pink" className="-top-7 -right-3 sm:-right-6" rotateDeg={11} delay={0.3}>
          <FileCode size={15} /> Cod C++ / Arduino
        </ScatteredGlassBadge>

        <ScatteredGlassBadge variant="glass" className="-bottom-6 -left-3 sm:left-4" rotateDeg={6} delay={0.5}>
          <Layers3 size={15} /> Gerber & KiCad
        </ScatteredGlassBadge>

        <div className="grid md:grid-cols-2 gap-6 relative z-10">
          {/* Card 1 - Dark Glass cu Buton Standard */}
          <motion.div
            whileHover={{ y: -8, scale: 1.015 }}
            transition={{ type: "spring", stiffness: 250, damping: 16 }}
            className="p-8 sm:p-10 rounded-3xl bg-[#18181b] text-white flex flex-col justify-between border border-zinc-800 relative overflow-hidden shadow-2xl min-h-[320px]"
          >
            <div className="absolute top-0 right-0 w-52 h-52 bg-[#facc15]/15 blur-[90px] rounded-full pointer-events-none" />

            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[#facc15] mb-3 block">
                #1 Nișă Electronics & RF
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-4 leading-tight">
                Cele mai populare resurse în RO.
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm font-semibold leading-relaxed">
                Biblioteca completă de librării, scheme de circuite și ghiduri de optimizare.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-800/80">
              <Link
                href="/resurse"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#facc15] hover:bg-[#eab308] text-black font-black text-xs sm:text-sm transition-all duration-300 shadow-[0_10px_25px_rgba(250,204,21,0.3)] hover:scale-105 active:scale-95"
              >
                <span>Vezi Toate Resursele</span>
                <ArrowUpRight size={18} className="stroke-[3]" />
              </Link>
            </div>
          </motion.div>

          {/* Card 2 - White Liquid Glass cu Badges & Buton */}
          <motion.div
            whileHover={{ y: -8, scale: 1.015 }}
            transition={{ type: "spring", stiffness: 250, damping: 16 }}
            className="p-8 sm:p-10 rounded-3xl bg-white/85 backdrop-blur-2xl border border-white text-zinc-950 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.05)] min-h-[320px]"
          >
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-rose-500 mb-3 block">
                Proiecte Verificate
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-3 leading-tight">
                Visual & Hardware Engineering
              </h3>
              <p className="text-zinc-600 text-xs sm:text-sm font-semibold leading-relaxed mb-4">
                Scheme electrice testate pe bancul de lucru, gata de producție și optimizate.
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-black text-white text-[11px] font-black shadow-sm">
                  100% Open Source
                </span>
                <span className="px-3 py-1 rounded-full bg-[#facc15] text-black text-[11px] font-black shadow-sm">
                  ANCOM Ready
                </span>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-200/80">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-black text-zinc-900 bg-zinc-100 hover:bg-zinc-200 backdrop-blur-md border border-zinc-300 shadow-sm transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <span>Explorează Schematica</span>
                <ArrowRight size={16} className="stroke-[2.5]" />
              </Link>
            </div>
          </motion.div>
        </div>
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
      viewport={{ once: true, amount: 0.1 }}
      variants={superPunchyScroll}
      className="py-16 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <motion.span
          whileHover={{ rotate: 4, scale: 1.05 }}
          className="text-xs font-black uppercase tracking-widest text-[#facc15] bg-black px-4 py-1.5 rounded-full mb-4 shadow-sm inline-flex items-center gap-1.5 cursor-default"
        >
          <Sparkles size={14} /> Ce oferim
        </motion.span>

        <h2
          className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tighter mb-12 max-w-2xl"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Tot ce ai nevoie pentru proiectul tău
        </h2>

        <motion.div
          variants={staggerSuperFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full text-left"
        >
          {FEATURES.map((f) => (
            <motion.div
              key={f.title}
              variants={cardPopAnim}
              whileHover={{
                y: -8,
                scale: 1.03,
                transition: { type: "spring", stiffness: 350, damping: 14 },
              }}
              className="p-6 sm:p-7 rounded-3xl bg-white/85 backdrop-blur-xl border border-zinc-200/90 shadow-[0_10px_35px_rgba(0,0,0,0.03)] hover:shadow-xl hover:border-zinc-300 transition-colors duration-300 relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#facc15] text-black font-extrabold flex items-center justify-center mb-4 shadow-sm">
                <f.Icon size={22} />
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
        <PortfolioSection />
        <BentoSection />
        <FeaturesSection />
      </main>
      <Footer />
      <DiscordModal />
    </div>
  );
}