"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import Link from "next/link";
import Image from "next/image";
import { 
  Zap, 
  Layers, 
  Sliders,
  Activity,
  GitCommit,
  Lightbulb,
  Filter,
  Battery,
  ArrowRightLeft,
  Calculator,
  Cpu,
  Sparkles,
  ShieldCheck,
  Check,
  Box,
  ArrowRight
} from "lucide-react";

// ─── Variante Animații ──────────────────────────────────────────────────────

const premiumScrollReveal: Variants = {
  hidden: { 
    opacity: 0, 
    y: 40, 
    scale: 0.97, 
    filter: "blur(8px)" 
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
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const cardPopAnim: Variants = {
  hidden: { opacity: 0, y: 25, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 140,
      damping: 16,
    },
  },
};

const badgePopAnim: Variants = {
  hidden: { opacity: 0, scale: 0.4, y: 20 },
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

// ─── Componente Vizuale ──────────────────────────────────────────────────────

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.4]" 
        style={{
          backgroundImage: `radial-gradient(#e4e4e7 1.2px, transparent 1.2px)`,
          backgroundSize: '24px 24px'
        }}
      />
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.03, 1],
        }}
        transition={{
          rotate: { duration: 150, repeat: Infinity, ease: "linear" },
          scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[850px] h-[850px] sm:w-[1100px] sm:h-[1100px] relative opacity-[0.035] grayscale"
      >
        <Image
          src="/vercel.svg"
          alt="Reznex Logo Background"
          fill
          priority
          className="object-contain"
        />
      </motion.div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#facc15]/15 blur-[150px] rounded-full" />
    </div>
  );
}

function ScatteredGlassBadge({
  children,
  className = "",
  variant = "black",
  rotateDeg = 0,
  delay = 0,
  floatDuration = 5,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "yellow" | "black" | "white";
  rotateDeg?: number;
  delay?: number;
  floatDuration?: number;
}) {
  const bgStyles = {
    yellow: "bg-[#facc15] text-black font-extrabold shadow-[0_10px_25px_rgba(250,204,21,0.35)] border border-[#fde047]",
    black: "bg-zinc-950 text-white font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.2)] border border-zinc-800",
    white: "bg-white/90 backdrop-blur-xl text-zinc-900 font-extrabold shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-zinc-200/80",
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
          y: [-5, 5, -5],
          rotate: [rotateDeg, rotateDeg + 2, rotateDeg - 1, rotateDeg],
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
        whileTap={{ scale: 0.95 }}
        className={`px-4 py-2.5 rounded-full text-xs sm:text-sm flex items-center gap-2.5 transition-shadow duration-300 ${bgStyles[variant]}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Date Culori Rezistoare ───────────────────────────────────────────────

const CULORI_BENZI = [
  { nume: "Negru", en: "Black", clasa: "bg-black text-white", valoare: 0, multiplicator: 1, toleranta: null },
  { nume: "Maro", en: "Brown", clasa: "bg-amber-900 text-white", valoare: 1, multiplicator: 10, toleranta: 1 },
  { nume: "Roșu", en: "Red", clasa: "bg-red-600 text-white", valoare: 2, multiplicator: 100, toleranta: 2 },
  { nume: "Portocaliu", en: "Orange", clasa: "bg-orange-500 text-white", valoare: 3, multiplicator: 1000, toleranta: null },
  { nume: "Galben", en: "Yellow", clasa: "bg-yellow-400 text-black", valoare: 4, multiplicator: 10000, toleranta: null },
  { nume: "Verde", en: "Green", clasa: "bg-emerald-600 text-white", valoare: 5, multiplicator: 100000, toleranta: 0.5 },
  { nume: "Albastru", en: "Blue", clasa: "bg-blue-600 text-white", valoare: 6, multiplicator: 1000000, toleranta: 0.25 },
  { nume: "Violet", en: "Violet", clasa: "bg-purple-600 text-white", valoare: 7, multiplicator: 10000000, toleranta: 0.1 },
  { nume: "Gri", en: "Gray", clasa: "bg-zinc-500 text-white", valoare: 8, multiplicator: null, toleranta: 0.05 },
  { nume: "Alb", en: "White", clasa: "bg-white text-zinc-950 border border-zinc-300", valoare: 9, multiplicator: null, toleranta: null },
  { nume: "Auriu", en: "Gold", clasa: "bg-amber-400 text-zinc-950", valoare: null, multiplicator: 0.1, toleranta: 5 },
  { nume: "Argintiu", en: "Silver", clasa: "bg-slate-300 text-zinc-950", valoare: null, multiplicator: 0.01, toleranta: 10 },
];

// ─── Pagina Principală ─────────────────────────────────────────────────────

export default function ResourcesPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [ohmTarget, setOhmTarget] = useState<"V" | "I" | "R">("V");
  const [val1, setVal1] = useState("");
  const [val2, setVal2] = useState("");
  const [ohmResult, setOhmResult] = useState<string | null>(null);

  const [banda1, setBanda1] = useState(1);
  const [banda2, setBanda2] = useState(0);
  const [multiplicator, setMultiplicator] = useState(2);
  const [toleranta, setToleranta] = useState(10);

  const [vIn, setVIn] = useState("");
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [vOutResult, setVOutResult] = useState<string | null>(null);

  const [freqVal, setFreqVal] = useState("");
  const [periodResult, setPeriodResult] = useState<string | null>(null);

  const [vLedIn, setVLedIn] = useState("");
  const [vLedFwd, setVLedFwd] = useState("");
  const [iLed, setILed] = useState("");
  const [ledResult, setLedResult] = useState<{ r: string; p: string } | null>(null);

  const [rFilter, setRFilter] = useState("");
  const [cFilter, setCFilter] = useState("");
  const [cFilterUnit, setCFilterUnit] = useState<"uF" | "nF" | "pF">("uF");
  const [filterResult, setFilterResult] = useState<string | null>(null);

  const [batCapacity, setBatCapacity] = useState("");
  const [batCurrent, setBatCurrent] = useState("");
  const [batEfficiency, setBatEfficiency] = useState("80");
  const [batteryResult, setBatteryResult] = useState<string | null>(null);

  const [capVal, setCapVal] = useState("");
  const [capUnit, setCapUnit] = useState<"pF" | "nF" | "uF">("nF");
  const [capConv, setCapConv] = useState<{ pF: string; nF: string; uF: string } | null>(null);

  const calculateOhm = (e: React.FormEvent) => {
    e.preventDefault();
    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);
    if (isNaN(n1) || isNaN(n2) || n2 <= 0) return;

    if (ohmTarget === "V") {
      setOhmResult(`${(n1 * n2).toFixed(2)} V`);
    } else if (ohmTarget === "I") {
      setOhmResult(`${(n1 / n2).toFixed(4)} A`);
    } else {
      setOhmResult(`${(n1 / n2).toFixed(2)} Ω`);
    }
  };

  const b1Val = CULORI_BENZI[banda1]?.valoare ?? 0;
  const b2Val = CULORI_BENZI[banda2]?.valoare ?? 0;
  const multVal = CULORI_BENZI[multiplicator]?.multiplicator ?? 1;
  const tolVal = CULORI_BENZI[toleranta]?.toleranta ?? 5;

  const valoareFinalaOhmi = (b1Val * 10 + b2Val) * multVal;
  let textAfisajRezistenta = `${valoareFinalaOhmi} Ω`;
  if (valoareFinalaOhmi >= 1000000) {
    textAfisajRezistenta = `${(valoareFinalaOhmi / 1000000).toFixed(2)} MΩ`;
  } else if (valoareFinalaOhmi >= 1000) {
    textAfisajRezistenta = `${(valoareFinalaOhmi / 1000).toFixed(2)} kΩ`;
  }

  const calculateVoltageDivider = (e: React.FormEvent) => {
    e.preventDefault();
    const vin = parseFloat(vIn);
    const res1 = parseFloat(r1);
    const res2 = parseFloat(r2);

    if (isNaN(vin) || isNaN(res1) || isNaN(res2) || (res1 + res2) === 0) {
      setVOutResult("Eroare valori");
      return;
    }
    const vout = vin * (res2 / (res1 + res2));
    setVOutResult(`${vout.toFixed(3)} V`);
  };

  const calculateFrequency = (value: string) => {
    setFreqVal(value);
    const hz = parseFloat(value);
    if (isNaN(hz) || hz <= 0) {
      setPeriodResult(null);
      return;
    }
    const secunde = 1 / hz;
    if (secunde < 0.001) {
      setPeriodResult(`${(secunde * 1000000).toFixed(2)} µs`);
    } else if (secunde < 1) {
      setPeriodResult(`${(secunde * 1000).toFixed(2)} ms`);
    } else {
      setPeriodResult(`${secunde.toFixed(3)} s`);
    }
  };

  const calculateLedResistor = (e: React.FormEvent) => {
    e.preventDefault();
    const vin = parseFloat(vLedIn);
    const vfed = parseFloat(vLedFwd);
    const iled = parseFloat(iLed) / 1000;

    if (isNaN(vin) || isNaN(vfed) || isNaN(iled) || iled <= 0 || vin <= vfed) {
      setLedResult(null);
      return;
    }

    const r = (vin - vfed) / iled;
    const p = (vin - vfed) * iled;

    let rText = `${r.toFixed(1)} Ω`;
    if (r >= 1000) rText = `${(r / 1000).toFixed(2)} kΩ`;

    setLedResult({
      r: rText,
      p: `${(p * 1000).toFixed(1)} mW`
    });
  };

  const calculateRCFilter = (e: React.FormEvent) => {
    e.preventDefault();
    const r = parseFloat(rFilter);
    let c = parseFloat(cFilter);

    if (isNaN(r) || isNaN(c) || r <= 0 || c <= 0) {
      setFilterResult(null);
      return;
    }

    if (cFilterUnit === "uF") c *= 1e-6;
    if (cFilterUnit === "nF") c *= 1e-9;
    if (cFilterUnit === "pF") c *= 1e-12;

    const fc = 1 / (2 * Math.PI * r * c);

    if (fc >= 1e6) {
      setFilterResult(`${(fc / 1e6).toFixed(2)} MHz`);
    } else if (fc >= 1e3) {
      setFilterResult(`${(fc / 1e3).toFixed(2)} kHz`);
    } else {
      setFilterResult(`${fc.toFixed(2)} Hz`);
    }
  };

  const calculateBatteryLife = (e: React.FormEvent) => {
    e.preventDefault();
    const cap = parseFloat(batCapacity);
    const curr = parseFloat(batCurrent);
    const eff = parseFloat(batEfficiency) / 100;

    if (isNaN(cap) || isNaN(curr) || isNaN(eff) || curr <= 0 || cap <= 0) {
      setBatteryResult(null);
      return;
    }

    const hours = (cap / curr) * eff;
    const days = hours / 24;

    if (hours < 24) {
      setBatteryResult(`${hours.toFixed(1)} ore`);
    } else {
      setBatteryResult(`${hours.toFixed(1)} ore (~${days.toFixed(1)} zile)`);
    }
  };

  const handleCapConvert = (val: string, unit: "pF" | "nF" | "uF") => {
    setCapVal(val);
    setCapUnit(unit);
    const num = parseFloat(val);

    if (isNaN(num) || num <= 0) {
      setCapConv(null);
      return;
    }

    let pF = 0;
    if (unit === "pF") pF = num;
    if (unit === "nF") pF = num * 1000;
    if (unit === "uF") pF = num * 1000000;

    setCapConv({
      pF: `${pF.toLocaleString()} pF`,
      nF: `${(pF / 1000).toFixed(3)} nF`,
      uF: `${(pF / 1000000).toFixed(6)} µF`
    });
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 selection:bg-zinc-900 selection:text-white flex flex-col justify-between relative overflow-hidden font-sans">
      <ReznexBackgroundLogo />

      <div>
        <Navbar />

        <main className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
          
          {/* HERO SECTION LIGHT STYLE */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={premiumScrollReveal}
            className="relative max-w-4xl mx-auto my-8"
          >
            {/* BADGES PLUTITOARE */}
            <ScatteredGlassBadge variant="yellow" className="-top-6 -left-2 sm:-left-6" rotateDeg={-5} delay={0.15} floatDuration={4.8}>
              <Zap size={15} /> {tr("Doar Practică.", "Just Practical Tools.")}
            </ScatteredGlassBadge>

            <ScatteredGlassBadge variant="black" className="-top-6 -right-2 sm:-right-6" rotateDeg={5} delay={0.3} floatDuration={5.2}>
              <Calculator size={15} className="text-[#facc15]" /> {tr("8 Unelte Tehnice", "8 Technical Tools")}
            </ScatteredGlassBadge>

            <ScatteredGlassBadge variant="white" className="-bottom-6 left-4 sm:left-8 hidden sm:flex" rotateDeg={-4} delay={0.4} floatDuration={4.5}>
              <Battery size={15} className="text-zinc-900" /> {tr("Autonomie & Filtre", "Battery Life & Filters")}
            </ScatteredGlassBadge>

            <ScatteredGlassBadge variant="yellow" className="-bottom-6 right-4 sm:right-8 hidden sm:flex" rotateDeg={4} delay={0.5} floatDuration={5}>
              <Cpu size={15} /> Hardware + Cyber
            </ScatteredGlassBadge>

            {/* HERO CONTENT */}
            <div className="relative rounded-3xl border border-zinc-200/80 bg-white/80 p-8 sm:p-14 text-center shadow-xl shadow-zinc-200/50 backdrop-blur-xl overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#facc15]/20 blur-[120px] rounded-full pointer-events-none" />

              <span className="text-xs font-black uppercase tracking-widest text-white bg-zinc-950 px-4 py-2 rounded-full mb-6 inline-flex items-center gap-2 shadow-sm">
                <Sparkles size={13} className="text-[#facc15]" /> REZNEX KNOWLEDGE BASE
              </span>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-zinc-950 mb-6 leading-tight">
                {t("resurse.title", "Calculatoare & Convertoare Tehnice.")}
              </h1>

              <div className="inline-block bg-zinc-950 text-white font-black text-xl sm:text-2xl md:text-3xl px-6 py-2 rounded-2xl mb-6 shadow-md">
                {t("resurse.description", "Explicate pe românește.")}
              </div>

              <p className="max-w-xl mx-auto text-xs sm:text-sm text-zinc-600 font-semibold leading-relaxed tracking-tight">
                {tr("Elimină matematica repetitivă din proiectele tale de electronică și hardware. Rezultate instant direct pe bancul de lucru.", "Skip repetitive calculations in your electronics and hardware projects. Get instant results right at your workbench.")}
              </p>
            </div>
          </motion.div>

          {/* FEATURED BANNER - REZNEX VAULT (RESURSE GATA FĂCUTE) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={premiumScrollReveal}
            className="relative max-w-6xl mx-auto mt-10 mb-14"
          >
            <div className="relative rounded-3xl border-2 border-amber-300/80 bg-gradient-to-r from-amber-400/20 via-orange-400/10 to-amber-300/20 p-8 sm:p-10 backdrop-blur-2xl shadow-[0_15px_40px_rgba(250,204,21,0.15)] overflow-hidden">
              {/* Ambient Glow Effects */}
              <div className="absolute -top-10 -right-10 w-72 h-72 bg-amber-400/30 blur-[100px] rounded-full pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-orange-400/20 blur-[100px] rounded-full pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-4 text-center md:text-left max-w-2xl">
                  {/* Floating Pills */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                    <span className="px-3.5 py-1 rounded-full bg-zinc-950 text-white text-[11px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                      <Sparkles size={13} className="text-[#facc15]" />
                      <span>{tr("NOU ÎN REZNEX", "NEW ON REZNEX")}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-amber-400/30 border border-amber-400/60 text-amber-950 text-[11px] font-extrabold uppercase tracking-wider">
                      {tr("23 RESURSE GATA FĂCUTE", "23 READY-TO-USE RESOURCES")}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/90 border border-zinc-200/90 text-zinc-900 text-[11px] font-extrabold uppercase tracking-wider shadow-xs">
                      Modele 3D &amp; Cod ESP32
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-zinc-950 leading-tight">
                    Reznex Vault —{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                      {tr("Resurse Hardware Gata Făcute", "Ready-to-Use Hardware Resources")}
                    </span>
                  </h2>

                  <p className="text-xs sm:text-sm text-zinc-700 font-semibold leading-relaxed">
                    {tr("Ai nevoie de cod C++ testat pentru ESP32/Arduino, configurații ESPHome YAML sau carcase 3D imprimabile (`.STL` & OpenSCAD) pentru proiectele tale? Descarcă totul gratuit cu 1-click.", "Need tested C++ code for ESP32/Arduino, ESPHome YAML configs or 3D-printable enclosures (.STL and OpenSCAD) for your projects? Download everything free in one click.")}
                  </p>

                  {/* Listă Puncte Cheie */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-xs font-black text-zinc-900 pt-1">
                    <span className="flex items-center gap-1.5">
                      <Check size={14} className="text-amber-600 stroke-[3]" />
                      <span>{tr("15 Schițe Cod (C++, Python, YAML)", "15 Code Examples (C++, Python, YAML)")}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Check size={14} className="text-amber-600 stroke-[3]" />
                      <span>{tr("8 Modele 3D Carcase Vizualizabile 3D", "8 3D-Previewable Enclosure Models")}</span>
                    </span>
                  </div>
                </div>

                {/* Button Action */}
                <div className="shrink-0 w-full md:w-auto text-center">
                  <Link
                    href="/vault"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#facc15] hover:bg-[#ebd024] text-black font-black text-sm transition-all duration-300 shadow-[0_10px_30px_rgba(250,204,21,0.4)] hover:scale-105 active:scale-95 border border-[#eab308] group"
                  >
                    <Box size={18} className="stroke-[2.3]" />
                    <span>{tr("Explorează Reznex Vault", "Explore Reznex Vault")}</span>
                    <ArrowRight size={16} className="stroke-[3] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* GRID CALCULATOARE */}
          <motion.div 
            variants={staggerChildrenCascade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mt-12"
          >
            
            {/* 1. LEGEA LUI OHM */}
            <motion.div variants={cardPopAnim} className="rounded-3xl border border-zinc-200/80 bg-white p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-zinc-200/60 flex flex-col justify-between hover:border-zinc-300 transition-all relative overflow-hidden group">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-[#facc15]">
                    <Zap className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-black text-zinc-950">Legea lui Ohm</h2>
                </div>

                <div className="flex rounded-2xl bg-zinc-100 p-1 mb-5 border border-zinc-200">
                  {(["V", "I", "R"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setOhmTarget(t);
                        setOhmResult(null);
                        setVal1("");
                        setVal2("");
                      }}
                      className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all ${
                        ohmTarget === t 
                          ? "bg-zinc-950 text-white shadow-md" 
                          : "text-zinc-600 hover:text-zinc-950"
                      }`}
                    >
                      {tr("Află", "Find")} {t}
                    </button>
                  ))}
                </div>

                <form onSubmit={calculateOhm} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">
                        {ohmTarget === "V" ? "Curent (I) - A" : "Tensiune (V) - V"}
                      </label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={val1}
                        onChange={(e) => setVal1(e.target.value)}
                        placeholder="Ex: 0.02"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">
                        {ohmTarget === "R" ? "Curent (I) - A" : "Rezistență (R) - Ω"}
                      </label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={val2}
                        onChange={(e) => setVal2(e.target.value)}
                        placeholder="Ex: 220"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-zinc-950 hover:bg-zinc-800 py-3 text-xs font-black text-white transition-all shadow-md active:scale-98">
                    {tr("Calculează", "Calculate")}
                  </button>
                </form>
              </div>

              {ohmResult && (
                <div className="mt-5 rounded-2xl bg-zinc-50 p-4 border border-zinc-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500 font-semibold">{tr("Rezultat:", "Result:")}</span>
                  <span className="text-base font-black text-zinc-950">{ohmResult}</span>
                </div>
              )}
            </motion.div>

            {/* 2. DIVIZOR DE TENSIUNE */}
            <motion.div variants={cardPopAnim} className="rounded-3xl border border-zinc-200/80 bg-white p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-zinc-200/60 flex flex-col justify-between hover:border-zinc-300 transition-all relative overflow-hidden group">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-[#facc15]">
                    <GitCommit className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-black text-zinc-950">{tr("Divizor de Tensiune", "Voltage Divider")}</h2>
                </div>

                <form onSubmit={calculateVoltageDivider} className="space-y-4">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">V In (V)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={vIn}
                        onChange={(e) => setVIn(e.target.value)}
                        placeholder="5"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">R1 (Ω)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={r1}
                        onChange={(e) => setR1(e.target.value)}
                        placeholder="1000"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">R2 (Ω)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={r2}
                        onChange={(e) => setR2(e.target.value)}
                        placeholder="2000"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-zinc-950 hover:bg-zinc-800 py-3 text-xs font-black text-white transition-all shadow-md active:scale-98">
                    {tr("Calculează Vout", "Calculate Vout")}
                  </button>
                </form>
              </div>

              {vOutResult && (
                <div className="mt-5 rounded-2xl bg-zinc-50 p-4 border border-zinc-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500 font-semibold">{tr("Tensiune ieșire (Vout):", "Output voltage (Vout):")}</span>
                  <span className="text-base font-black text-zinc-950">{vOutResult}</span>
                </div>
              )}
            </motion.div>

            {/* 3. REZISTENȚĂ LED */}
            <motion.div variants={cardPopAnim} className="rounded-3xl border border-zinc-200/80 bg-white p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-zinc-200/60 flex flex-col justify-between hover:border-zinc-300 transition-all relative overflow-hidden group">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-[#facc15]">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-black text-zinc-950">{tr("Rezistență Serie LED", "LED Series Resistor")}</h2>
                </div>

                <form onSubmit={calculateLedResistor} className="space-y-4">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">{tr("V Sursă (V)", "Supply Voltage (V)")}</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={vLedIn}
                        onChange={(e) => setVLedIn(e.target.value)}
                        placeholder="5"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">V LED (V)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={vLedFwd}
                        onChange={(e) => setVLedFwd(e.target.value)}
                        placeholder="2"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">I LED (mA)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={iLed}
                        onChange={(e) => setILed(e.target.value)}
                        placeholder="20"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-zinc-950 hover:bg-zinc-800 py-3 text-xs font-black text-white transition-all shadow-md active:scale-98">
                    {tr("Calculează Rezistență", "Calculate Resistance")}
                  </button>
                </form>
              </div>

              {ledResult && (
                <div className="mt-5 rounded-2xl bg-zinc-50 p-4 border border-zinc-200 flex items-center justify-between text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-zinc-500 font-semibold block">{tr("Rezistență:", "Resistance:")}</span>
                    <span className="text-base font-black text-zinc-950">{ledResult.r}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-500 font-semibold block">{tr("Putere disipată:", "Power dissipated:")}</span>
                    <span className="text-xs font-bold text-zinc-700">{ledResult.p}</span>
                  </div>
                </div>
              )}
            </motion.div>

            {/* 4. FILTRU RC PASIV */}
            <motion.div variants={cardPopAnim} className="rounded-3xl border border-zinc-200/80 bg-white p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-zinc-200/60 flex flex-col justify-between hover:border-zinc-300 transition-all relative overflow-hidden group">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-[#facc15]">
                    <Filter className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-black text-zinc-950">{tr("Filtru RC Pasiv (Cutoff)", "Passive RC Filter (Cutoff)")}</h2>
                </div>

                <form onSubmit={calculateRCFilter} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">{tr("Rezistență (Ω)", "Resistance (Ω)")}</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={rFilter}
                        onChange={(e) => setRFilter(e.target.value)}
                        placeholder="10000"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">{tr("Capacitate", "Capacitance")}</label>
                        <select
                          value={cFilterUnit}
                          onChange={(e) => setCFilterUnit(e.target.value as any)}
                          className="text-[10px] bg-transparent font-black text-zinc-950 outline-none cursor-pointer"
                        >
                          <option value="uF" className="bg-white text-zinc-900">µF</option>
                          <option value="nF" className="bg-white text-zinc-900">nF</option>
                          <option value="pF" className="bg-white text-zinc-900">pF</option>
                        </select>
                      </div>
                      <input
                        type="number"
                        step="any"
                        required
                        value={cFilter}
                        onChange={(e) => setCFilter(e.target.value)}
                        placeholder="100"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-zinc-950 hover:bg-zinc-800 py-3 text-xs font-black text-white transition-all shadow-md active:scale-98">
                    {tr("Calculează Cutoff", "Calculate Cutoff")}
                  </button>
                </form>
              </div>

              {filterResult && (
                <div className="mt-5 rounded-2xl bg-zinc-50 p-4 border border-zinc-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500 font-semibold">{tr("Frecvență tăiere (fc):", "Cutoff frequency (fc):")}</span>
                  <span className="text-base font-black text-zinc-950">{filterResult}</span>
                </div>
              )}
            </motion.div>

            {/* 5. AUTONOMIE BATERIE */}
            <motion.div variants={cardPopAnim} className="rounded-3xl border border-zinc-200/80 bg-white p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-zinc-200/60 flex flex-col justify-between hover:border-zinc-300 transition-all relative overflow-hidden group">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-[#facc15]">
                    <Battery className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-black text-zinc-950">{tr("Autonomie Baterie", "Battery Life")}</h2>
                </div>

                <form onSubmit={calculateBatteryLife} className="space-y-4">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">Cap. (mAh)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={batCapacity}
                        onChange={(e) => setBatCapacity(e.target.value)}
                        placeholder="2500"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">Consum (mA)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={batCurrent}
                        onChange={(e) => setBatCurrent(e.target.value)}
                        placeholder="150"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">{tr("Eficiență (%)", "Efficiency (%)")}</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={batEfficiency}
                        onChange={(e) => setBatEfficiency(e.target.value)}
                        placeholder="80"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-zinc-950 hover:bg-zinc-800 py-3 text-xs font-black text-white transition-all shadow-md active:scale-98">
                    {tr("Estimează Timp", "Estimate Runtime")}
                  </button>
                </form>
              </div>

              {batteryResult && (
                <div className="mt-5 rounded-2xl bg-zinc-50 p-4 border border-zinc-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500 font-semibold">Autonomie:</span>
                  <span className="text-base font-black text-zinc-950">{batteryResult}</span>
                </div>
              )}
            </motion.div>

            {/* 6. CONVERTOR CAPACITATE CONDENSATOARE */}
            <motion.div variants={cardPopAnim} className="rounded-3xl border border-zinc-200/80 bg-white p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-zinc-200/60 flex flex-col justify-between hover:border-zinc-300 transition-all relative overflow-hidden group">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-[#facc15]">
                    <ArrowRightLeft className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-black text-zinc-950">{tr("Convertor Capacitate Condensatoare", "Capacitor Value Converter")}</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-2.5">
                    <div className="flex-1">
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">{tr("Valoare introdusă", "Entered value")}</label>
                      <input
                        type="number"
                        step="any"
                        value={capVal}
                        onChange={(e) => handleCapConvert(e.target.value, capUnit)}
                        placeholder="Ex: 100"
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                      />
                    </div>
                    <div className="w-28">
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">Unitate</label>
                      <select
                        value={capUnit}
                        onChange={(e) => handleCapConvert(capVal, e.target.value as any)}
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs text-zinc-900 outline-none focus:border-zinc-950 h-[39px] cursor-pointer font-bold"
                      >
                        <option value="nF">nF</option>
                        <option value="uF">µF</option>
                        <option value="pF">pF</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {capConv && (
                <div className="mt-5 rounded-2xl bg-zinc-50 p-3.5 border border-zinc-200 grid grid-cols-3 gap-2 text-center font-mono">
                  <div>
                    <span className="text-[10px] text-zinc-500 font-semibold block">picoFarazi</span>
                    <span className="text-xs font-black text-zinc-950">{capConv.pF}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 font-semibold block">nanoFarazi</span>
                    <span className="text-xs font-black text-zinc-950">{capConv.nF}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 font-semibold block">microFarazi</span>
                    <span className="text-xs font-black text-zinc-950">{capConv.uF}</span>
                  </div>
                </div>
              )}
            </motion.div>

            {/* 7. CODUL CULORILOR REZISTOARE (FULL WIDTH) */}
            <motion.div variants={cardPopAnim} className="md:col-span-2 rounded-3xl border border-zinc-200/80 bg-white p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-zinc-200/60 hover:border-zinc-300 transition-all relative overflow-hidden group">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-[#facc15]">
                  <Layers className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-black text-zinc-950">{tr("Codul Culorilor Rezistoare (4 Benzi)", "4-Band Resistor Color Code")}</h2>
              </div>

              {/* REZISTOR VIZUAL LIGHT */}
              <div className="mb-6 flex h-16 w-full items-center justify-center rounded-2xl bg-zinc-100 border border-zinc-200 relative shadow-inner">
                <div className="h-2.5 w-full bg-zinc-300 rounded-full max-w-[320px] flex justify-between px-10 relative items-center">
                  <div className={`h-8 w-3.5 rounded-sm shadow-md transition-colors ${CULORI_BENZI[banda1]?.clasa}`} />
                  <div className={`h-8 w-3.5 rounded-sm shadow-md transition-colors ${CULORI_BENZI[banda2]?.clasa}`} />
                  <div className={`h-8 w-3.5 rounded-sm shadow-md transition-colors ${CULORI_BENZI[multiplicator]?.clasa}`} />
                  <div className={`h-8 w-3.5 rounded-sm shadow-md transition-colors ${CULORI_BENZI[toleranta]?.clasa}`} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">Banda 1</label>
                  <select
                    value={banda1}
                    onChange={(e) => setBanda1(Number(e.target.value))}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-xs text-zinc-900 outline-none focus:border-zinc-950 cursor-pointer font-bold"
                  >
                    {CULORI_BENZI.filter(c => c.valoare !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)} className="bg-white text-zinc-900">{locale === "en" ? c.en : c.nume}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">Banda 2</label>
                  <select
                    value={banda2}
                    onChange={(e) => setBanda2(Number(e.target.value))}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-xs text-zinc-900 outline-none focus:border-zinc-950 cursor-pointer font-bold"
                  >
                    {CULORI_BENZI.filter(c => c.valoare !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)} className="bg-white text-zinc-900">{locale === "en" ? c.en : c.nume}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">Multiplicator</label>
                  <select
                    value={multiplicator}
                    onChange={(e) => setMultiplicator(Number(e.target.value))}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-xs text-zinc-900 outline-none focus:border-zinc-950 cursor-pointer font-bold"
                  >
                    {CULORI_BENZI.filter(c => c.multiplicator !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)} className="bg-white text-zinc-900">x {c.multiplicator}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">{tr("Toleranță", "Tolerance")}</label>
                  <select
                    value={toleranta}
                    onChange={(e) => setToleranta(Number(e.target.value))}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-xs text-zinc-900 outline-none focus:border-zinc-950 cursor-pointer font-bold"
                  >
                    {CULORI_BENZI.filter(c => c.toleranta !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)} className="bg-white text-zinc-900">±{c.toleranta}%</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-zinc-50 p-4 border border-zinc-200 font-mono">
                <div>
                  <span className="text-[10px] text-zinc-500 font-semibold block">{tr("Valoare calculată:", "Calculated value:")}</span>
                  <span className="text-xl font-black text-zinc-950">{textAfisajRezistenta}</span>
                </div>
                <div className="text-xs font-bold text-zinc-800 bg-zinc-200/60 px-3.5 py-1.5 rounded-xl border border-zinc-300">
                  {tr("Toleranță:", "Tolerance:")} ±{tolVal}%
                </div>
              </div>
            </motion.div>

            {/* 8. FRECVENȚĂ ÎN PERIOADĂ (FULL WIDTH) */}
            <motion.div variants={cardPopAnim} className="md:col-span-2 rounded-3xl border border-zinc-200/80 bg-white p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-zinc-200/60 flex flex-col justify-between hover:border-zinc-300 transition-all relative overflow-hidden group">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-[#facc15]">
                    <Activity className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-black text-zinc-950">{tr("Conversie Frecvență în Perioadă (PWM / Semnal)", "Frequency-to-Period Conversion (PWM / Signal)")}</h2>
                </div>
                <p className="text-xs text-zinc-600 mb-6 font-semibold">{tr("Introduceți frecvența în Hz pentru a obține durata exactă a unui ciclu complet de ceas.", "Enter a frequency in Hz to calculate the exact duration of one complete cycle.")}</p>

                <div className="max-w-md">
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1.5 font-bold">{tr("Frecvență (Hz)", "Frequency (Hz)")}</label>
                  <input
                    type="number"
                    step="any"
                    value={freqVal}
                    onChange={(e) => calculateFrequency(e.target.value)}
                    placeholder="Ex: 1000 (pentru 1kHz)"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              {periodResult && (
                <div className="mt-6 rounded-2xl bg-zinc-50 p-4 border border-zinc-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500 font-semibold">{tr("Durata perioadei (T):", "Period duration (T):")}</span>
                  <span className="text-base font-black text-zinc-950">{periodResult}</span>
                </div>
              )}
            </motion.div>

          </motion.div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
