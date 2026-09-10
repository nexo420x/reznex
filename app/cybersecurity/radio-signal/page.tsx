"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  ArrowLeft,
  Radio,
  ShieldCheck,
  Clock,
  Sparkles,
  ChevronRight,
  Cpu,
  HelpCircle,
  ShieldAlert,
  Layers,
  Activity,
  AlertTriangle,
  Lock,
  RefreshCw,
  Zap,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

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
        animate={{ rotate: [0, 360], scale: [1, 1.04, 1] }}
        transition={{
          rotate: { duration: 140, repeat: Infinity, ease: "linear" },
          scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[800px] h-[800px] sm:w-[1000px] sm:h-[1000px] relative opacity-[0.015] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Background" fill priority className="object-contain" />
      </motion.div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#facc15]/8 blur-[160px] rounded-full" />
    </div>
  );
}

export default function LessonRadioSignalsPage() {
  const [signalMode, setSignalMode] = useState<"fixed" | "rolling">("fixed");
  const [isCapturing, setIsCapturing] = useState(false);
  const [isReplaying, setIsReplaying] = useState(false);
  const [capturedCode, setCapturedCode] = useState<string | null>(null);
  const [gateOpen, setGateOpen] = useState(false);
  const [rollingCounter, setRollingCounter] = useState(1001);

  const handlePressRemote = () => {
    if (signalMode === "fixed") {
      const code = "0x4A8B9C";
      setCapturedCode(code);
      setGateOpen(true);
      setTimeout(() => setGateOpen(false), 3000);
    } else {
      const nextCounter = rollingCounter + 1;
      setRollingCounter(nextCounter);
      const code = `0xRL-${nextCounter}`;
      setCapturedCode(code);
      setGateOpen(true);
      setTimeout(() => setGateOpen(false), 3000);
    }
  };

  const handleReplayAttack = () => {
    if (!capturedCode) return;
    setIsReplaying(true);

    if (signalMode === "fixed") {
      setTimeout(() => {
        setGateOpen(true);
        setIsReplaying(false);
        setTimeout(() => setGateOpen(false), 3000);
      }, 1000);
    } else {
      setTimeout(() => {
        setGateOpen(false);
        setIsReplaying(false);
      }, 1000);
    }
  };

  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 max-w-4xl mx-auto w-full flex-1 space-y-10">
        
        {/* TOP BAR */}
        <Link 
          href="/cybersecurity" 
          className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Înapoi la toate lecțiile</span>
        </Link>

        {/* HEADER LECȚIE */}
        <div className="space-y-4 border-b border-zinc-200/80 pb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-black uppercase tracking-widest bg-zinc-900 text-white px-3 py-1 rounded-full">
              Hardware & Gadgeturi
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>7 min analiză RF</span>
            </div>
            <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-200">
              Nivel: Avanzat
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
            Semnale Radio: Garaje & Porți Automate
          </h1>

          {/* QUOTE BANNER */}
          <div className="pl-4 border-l-4 border-[#facc15] italic font-semibold text-zinc-700 text-sm sm:text-base">
            "Telecomanda de garaj strigă un cod secret prin aer pe care orice receptor îl poate auzi."
          </div>

          {/* BOX CE ÎNVEȚI */}
          <div className="rounded-2xl bg-zinc-950 text-white p-5 space-y-2 shadow-md">
            <div className="flex items-center gap-2 text-[#facc15] text-xs font-black uppercase tracking-widest">
              <Lock className="h-4 w-4" />
              <span>Ce înveți din asta:</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-zinc-200">
              Înțelegi diferența dintre codurile fixe și cele săritoare (Rolling Code) la mașini și garaje.
            </p>
          </div>
        </div>

        {/* MOC 1: SIMULATOR VIZUAL INTERACTIV REPLAY ATTACK */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
              <Activity className="h-5 w-5 text-zinc-900" />
              <h2>1. Simulator Interactiv: Replay Attack pe Frecvențe Sub-GHz</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">Captură Sub-GHz (433MHz / 868MHz)</span>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 sm:p-6 space-y-6 shadow-xl border border-zinc-800">
            {/* CONTROALE SIMULATOR */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    setSignalMode("fixed");
                    setCapturedCode(null);
                    setGateOpen(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    signalMode === "fixed"
                      ? "bg-amber-500 text-zinc-950"
                      : "bg-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  Sistem Vechi (Cod Fix)
                </button>

                <button
                  onClick={() => {
                    setSignalMode("rolling");
                    setCapturedCode(null);
                    setGateOpen(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    signalMode === "rolling"
                      ? "bg-emerald-500 text-zinc-950"
                      : "bg-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  Sistem Modern (Rolling Code)
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePressRemote}
                  className="px-3.5 py-1.5 rounded-full text-xs font-black bg-[#facc15] text-zinc-950 hover:bg-yellow-400 transition-all"
                >
                  Apasă Telecomanda
                </button>

                <button
                  disabled={!capturedCode || isReplaying}
                  onClick={handleReplayAttack}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    capturedCode && !isReplaying
                      ? "bg-red-600 text-white hover:bg-red-700 animate-pulse"
                      : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
                  }`}
                >
                  Rejoacă Semnalul Capturat
                </button>
              </div>
            </div>

            {/* DIAGRAMĂ FLUX RADIO */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center items-center">
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2">
                <Radio className="h-6 w-6 text-[#facc15] mx-auto" />
                <strong className="text-xs font-black text-white block">Telecomandă Utilizator</strong>
                <span className="text-[10px] text-zinc-400 font-mono block">Frecvență: 433.92 MHz</span>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2">
                <Zap className={`h-6 w-6 mx-auto ${capturedCode ? "text-red-500" : "text-zinc-600"}`} />
                <strong className="text-xs font-black text-white block">SDR / Flipper Zero (Sniffer)</strong>
                <span className="text-[10px] text-zinc-400 font-mono block">
                  {capturedCode ? `Cod Inceput: ${capturedCode}` : "Așteaptă Semnal..."}
                </span>
              </div>

              <div className={`bg-zinc-900 border p-4 rounded-xl space-y-2 transition-all ${
                gateOpen ? "border-emerald-500 bg-emerald-950/20" : "border-zinc-800"
              }`}>
                <ShieldCheck className={`h-6 w-6 mx-auto ${gateOpen ? "text-emerald-400" : "text-zinc-600"}`} />
                <strong className="text-xs font-black text-white block">Receptor Poartă / Garaj</strong>
                <span className={`text-[10px] font-mono font-bold block ${
                  gateOpen ? "text-emerald-400" : "text-zinc-500"
                }`}>
                  {gateOpen ? "STARE: POARTĂ DESCHISĂ" : "STARE: ÎNCHISĂ"}
                </span>
              </div>
            </div>

            {/* JURNAL EXECUȚIE RECEPTOR */}
            <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl font-mono text-xs">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Jurnal Receptor Poartă</div>
              {signalMode === "fixed" ? (
                <div className="space-y-1">
                  <span className="text-amber-400 font-bold">Mod Selectat: Cod Fix (Fixed Code / PT2262)</span>
                  <p className="text-zinc-400 text-[11px]">
                    {capturedCode 
                      ? "Receptorul verifică doar dacă semnalul se potrivește cu codul stocat. Deoarece codul nu se schimbă niciodată, orice reluare a semnalului (Replay Attack) va deschide poarta garantat!"
                      : "Apasă telecomanda pentru a transmite codul static prin aer."}
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <span className="text-emerald-400 font-bold">Mod Selectat: Cod Săritor (Rolling Code / KeeLoq)</span>
                  <p className="text-zinc-400 text-[11px]">
                    {isReplaying ? (
                      <span className="text-red-400 font-bold">ATAC EȘUAT: Receptorul a respins codul retransmis deoarece contorul este deja vechi!</span>
                    ) : capturedCode ? (
                      `Telecomanda a generat codul unic cu contorul #${rollingCounter}. Fiecare apăsare invalidează codurile anterioare.`
                    ) : (
                      "Apasă telecomanda pentru a genera un pachet de date unic bazat pe un contor sincronizat."
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOC 2: DIFERENȚA TEHNICĂ DINTRE COD FIX ȘI ROLLING CODE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900" />
            <h2>2. Cod Fix vs. Rolling Code (Cod Săritor)</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Evoluția securității sistemelor de acces radio se împarte în două mari generații tehnologice:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <Radio className="h-4 w-4 text-amber-600" />
                <span className="text-xs font-black text-zinc-950">Cod Fix (Fixed Code)</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Telecomanda transmite exact aceeași secvență de biți de fiecare dată când este apăsat butonul. Un atacator cu un receptor radio ieftin poate înregistra semnalul o singură dată și îl poate folosi la nesfârșit pentru a deschide garajul.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <RefreshCw className="h-4 w-4 text-emerald-600" />
                <span className="text-xs font-black text-zinc-950">Rolling Code (Cod Săritor)</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Folosește un algoritm de criptare (cum ar fi KeeLoq) și un contor intern care crește la fiecare apăsare. Codul transmis se schimbă continuu, iar receptorul acceptă doar coduri viitoare valid المخ.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: ANATOMIA ATACULUI ROLLJAM (AVANSAȚI) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Layers className="h-5 w-5 text-zinc-900" />
            <h2>3. Cum se poate păcăli Rolling Code? Atacul RollJam</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Deși codurile săritoare blochează atacurile simple de tip Replay, atacatorii avansați folosesc o tehnică numită **RollJam**:
          </p>

          <div className="rounded-2xl bg-white border border-zinc-200 p-5 shadow-2xs space-y-3">
            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">1</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 block">Bruiere și Receptare Simultană</strong>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Când victima apăsă butonul telecomenzii, atacatorul emite un semnal de bruiaj pe o frecvență apropiată pentru a împiedica receptorul garajului să primească pachetul, în timp ce înregistrează codul valid #1.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">2</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 block">A doua apăsare a victimei</strong>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Crezând că poarta nu a auzit comanda, victima mai apăsă o dată butonul. Atacatorul bruiază din nou poarta și înregistrează codul valid #2.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">3</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 block">Execuție și Rămânerea cu un Cod Valabil în Rezervă</strong>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  În fracțiunea următoare de secundă, atacatorul transmite codul #1 către poartă pentru a o deschide (utilizatorul crede că a funcționat a doua apăsare), dar atacatorul păstrează codul valabil #2 în memorie pentru a-l folosi mai târziu.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MOC 4: RECOMANDĂRI DE PROTECȚIE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900" />
            <h2>4. Cum îți securizezi accesul auto și garajul?</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <ShieldCheck className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">Înlocuiește Receptoarele Vechi</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Dacă automatizarea ta de garaj sau poartă are peste 10-15 ani, cel mai probabil folosește dip-switch-uri sau coduri fixe. Schimbă modulul de recepție cu unul modern bazat pe Rolling Code.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <ShieldAlert className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">Verifică Închiderea Fizică</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                În parcări aglomerate, asigură-te întotdeauna vizual că ușile mașinii s-au încuiat sau că poarta s-a închis complet, pentru a preveni atacurile bazate pe bruiere de semnal (Jamming).
              </p>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200/80 text-amber-950 p-4 rounded-xl text-xs font-semibold flex items-start gap-3 shadow-2xs">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Avertisment:</strong> Capturarea și retransmiterea neautorizată a semnalelor radio destinate sistemelor de securitate private reprezintă o încălcare a legii și constituie acces neautorizat la o proprietate privată.
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 flex items-center justify-between">
          <Link
            href="/cybersecurity/badusb"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Lecția anterioară: USB-ul Troian</span>
          </Link>

          <Link
            href="/cybersecurity/ghid-fortificare"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 transition-all shadow-md hover:scale-105"
          >
            <span>Următoarea Lecție: Ghid de Fortificare</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}