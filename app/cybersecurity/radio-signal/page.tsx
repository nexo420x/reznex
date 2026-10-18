"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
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



export default function LessonRadioSignalsPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-100 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}>

      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 max-w-4xl mx-auto w-full flex-1 space-y-10">
        
        {/* TOP BAR */}
        <Link 
          href="/cybersecurity" 
          className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{tr("Înapoi la toate lecțiile", "Back to all lessons")}</span>
        </Link>

        {/* HEADER LECȚIE */}
        <div className="space-y-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-black uppercase tracking-widest bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 px-3 py-1 rounded-full">
              {tr("Hardware și dispozitive", "Hardware & devices")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("7 minute • analiză RF", "7-minute RF overview")}</span>
            </div>
            <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-200 dark:text-amber-300 dark:bg-amber-950/30 dark:border-amber-400/25 ">
              {tr("Nivel: Intermediar", "Level: Intermediate")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1]">
            {tr("Semnale radio și telecomenzi pentru garaje", "Radio signals and garage remotes")}
          </h1>

          {/* QUOTE BANNER */}
          <div className="pl-4 border-l-4 border-[#facc15] italic font-semibold text-zinc-700 dark:text-zinc-300 text-sm sm:text-base">
            {tr("O telecomandă transmite un semnal radio; securitatea depinde de modul în care sistemul autentifică fiecare comandă.", "A remote sends a radio signal; security depends on how the system authenticates each command.")}
          </div>

          {/* BOX CE ÎNVEȚI */}
          <div className="rounded-2xl bg-zinc-950 text-white p-5 space-y-2 shadow-md">
            <div className="flex items-center gap-2 text-[#facc15] text-xs font-black uppercase tracking-widest">
              <Lock className="h-4 w-4" />
              <span>{tr("Ce înveți din această lecție:", "What you’ll learn:")}</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-zinc-200">
              {tr("Diferența dintre codurile fixe și cele variabile (rolling code) și cum acestea influențează securitatea telecomenzilor.", "The difference between fixed and rolling codes, and how they affect remote-control security.")}
            </p>
          </div>
        </div>

        {/* MOC 1: SIMULATOR VIZUAL INTERACTIV REPLAY ATTACK */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
              <Activity className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
              <h2>{tr("1. Simulator demonstrativ: cod fix și cod variabil", "1. Demo simulator: fixed and rolling codes")}</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">{tr("Demonstrație vizuală", "Visual demonstration")}</span>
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
                  {tr("Sistem cu cod fix", "Fixed-code system")}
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
                  {tr("Sistem cu rolling code", "Rolling-code system")}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePressRemote}
                  className="px-3.5 py-1.5 rounded-full text-xs font-black bg-[#facc15] text-zinc-950 hover:bg-yellow-400 transition-all"
                >
                  {tr("Apasă telecomanda (demo)", "Press remote (demo)")}
                </button>

                <button
                  disabled={!capturedCode || isReplaying}
                  onClick={handleReplayAttack}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    capturedCode && !isReplaying
                      ? "bg-red-600 text-white hover:bg-red-700 animate-pulse"
                      : "bg-zinc-800 text-zinc-600 cursor-not-allowed dark:text-zinc-400 "
                  }`}
                >
                  {tr("Simulează repetarea semnalului", "Simulate signal replay")}
                </button>
              </div>
            </div>

            {/* DIAGRAMĂ FLUX RADIO */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center items-center">
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2">
                <Radio className="h-6 w-6 text-[#facc15] mx-auto" />
                <strong className="text-xs font-black text-white block">{tr("Telecomanda utilizatorului", "User remote")}</strong>
                <span className="text-[10px] text-zinc-400 font-mono block">{tr("Frecvență demonstrativă: 433,92 MHz", "Demo frequency: 433.92 MHz")}</span>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2">
                <Zap className={`h-6 w-6 mx-auto ${capturedCode ? "text-red-500" : "text-zinc-600 dark:text-zinc-400 "}`} />
                <strong className="text-xs font-black text-white block">{tr("Receptor demonstrativ", "Demo receiver")}</strong>
                <span className="text-[10px] text-zinc-400 font-mono block">
                  {capturedCode ? tr(`Valoare demo: ${capturedCode}`, `Demo value: ${capturedCode}`) : tr("Așteaptă semnalul demo…", "Waiting for demo signal…")}
                </span>
              </div>

              <div className={`bg-zinc-900 border p-4 rounded-xl space-y-2 transition-all ${
                gateOpen ? "border-emerald-500 bg-emerald-950/20" : "border-zinc-800"
              }`}>
                <ShieldCheck className={`h-6 w-6 mx-auto ${gateOpen ? "text-emerald-400" : "text-zinc-600 dark:text-zinc-400 "}`} />
                <strong className="text-xs font-black text-white block">{tr("Receptorul porții / garajului", "Gate / garage receiver")}</strong>
                <span className={`text-[10px] font-mono font-bold block ${
                  gateOpen ? "text-emerald-400" : "text-zinc-500 dark:text-zinc-400 "
                }`}>
                  {gateOpen ? tr("STARE: POARTĂ DESCHISĂ", "STATE: GATE OPEN") : tr("STARE: ÎNCHISĂ", "STATE: CLOSED")}
                </span>
              </div>
            </div>

            {/* JURNAL EXECUȚIE RECEPTOR */}
            <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl font-mono text-xs">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1 dark:text-zinc-400">{tr("Jurnalul receptorului", "Receiver log")}</div>
              {signalMode === "fixed" ? (
                <div className="space-y-1">
                  <span className="text-amber-400 font-bold">{tr("Mod selectat: cod fix (simulare)", "Selected mode: fixed code (simulation)")}</span>
                  <p className="text-zinc-400 text-[11px]">
                    {capturedCode 
                      ? tr("În această simulare, receptorul acceptă din nou aceeași valoare. Sistemele reale diferă; codurile fixe pot fi vulnerabile la reluarea semnalului.", "In this simulation, the receiver accepts the same value again. Real systems vary; fixed codes can be vulnerable to replay.")
                      : tr("Apasă telecomanda pentru a transmite codul static prin aer.", "Press the remote to transmit the fixed code over the air.")}
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <span className="text-emerald-400 font-bold">{tr("Mod selectat: cod variabil (simulare)", "Selected mode: rolling code (simulation)")}</span>
                  <p className="text-zinc-400 text-[11px]">
                    {isReplaying ? (
                      <span className="text-red-400 font-bold">{tr("Cod demo respins: această valoare a fost deja folosită.", "Demo code rejected: this value has already been used.")}</span>
                    ) : capturedCode ? (
                      tr(`Valoare demonstrativă generată: #${rollingCounter}.`, `Demo value generated: #${rollingCounter}.`)
                    ) : (
                      tr("Apasă telecomanda pentru a genera o valoare nouă în simulare.", "Press the remote to generate a new value in the simulation.")
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOC 2: DIFERENȚA TEHNICĂ DINTRE COD FIX ȘI ROLLING CODE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("2. Cod fix și cod variabil", "2. Fixed and rolling codes")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Sistemele de acces radio pot folosi coduri statice sau valori care se schimbă la fiecare utilizare:", "Radio access systems may use static codes or values that change with each use:")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <Radio className="h-4 w-4 text-amber-600 dark:text-amber-300 " />
                <span className="text-xs font-black text-zinc-950 dark:text-white">{tr("Cod fix", "Fixed code")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Telecomanda trimite aceeași valoare la fiecare apăsare. Dacă un sistem acceptă repetarea ei, o înregistrare poate prezenta un risc; implementările și protecțiile diferă.", "The remote sends the same value each time. If a system accepts a replay, a recording may pose a risk; implementations and protections vary.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <RefreshCw className="h-4 w-4 text-emerald-600 dark:text-emerald-300 " />
                <span className="text-xs font-black text-zinc-950 dark:text-white">{tr("Cod variabil (rolling code)", "Rolling code")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Generează valori care se schimbă și le verifică folosind un mecanism sincronizat. Proiectarea și configurarea determină nivelul real de protecție.", "Generates changing values and checks them using a synchronized mechanism. Its design and setup determine the actual level of protection.")}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: ANATOMIA ATACULUI ROLLJAM (AVANSAȚI) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Layers className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("3. RollJam: concept și limite", "3. RollJam: concept and limitations")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("RollJam este un exemplu discutat în cercetarea securității telecomenzilor. Urmează o explicație generală, fără pași de reproducere:", "RollJam is an example discussed in remote-control security research. The overview below avoids reproduction steps:")}
          </p>

          <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-5 shadow-2xs space-y-3">
            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3 dark:border-white/10">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">1</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("Interferență și pierderea comenzii", "Interference and a missed command")}</strong>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("Interferențele radio pot împiedica recepția unei comenzi. O întrerupere neașteptată poate merita investigată, dar nu dovedește singură un atac.", "Radio interference can prevent a command from being received. An unexpected failure may warrant investigation, but does not by itself prove an attack.")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3 dark:border-white/10">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">2</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("Riscul repetării comenzii", "The risk of repeated commands")}</strong>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("Apăsările repetate pot complica depanarea și pot indica o problemă de recepție. Urmează manualul producătorului și verifică vizual starea sistemului.", "Repeated presses can complicate troubleshooting and may indicate a reception issue. Follow the manufacturer's instructions and check the system's state visually.")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">3</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("De ce contează proiectarea sistemului", "Why system design matters")}</strong>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("Cercetarea arată că unele implementări pot avea puncte slabe. Folosește echipamente actualizate și consultă producătorul pentru recomandări specifice modelului.", "Research shows that some implementations may have weaknesses. Use up-to-date equipment and ask the manufacturer for model-specific guidance.")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MOC 4: RECOMANDĂRI DE PROTECȚIE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("4. Recomandări pentru securizarea accesului", "4. Securing your access system")}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <ShieldCheck className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr("Verifică generația echipamentului", "Check your equipment generation")}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Consultă manualul sau producătorul pentru tipul de cod și actualizările disponibile. Apelează la un instalator calificat înainte de a schimba receptorul.", "Check the manual or ask the manufacturer about the code type and available updates. Consult a qualified installer before replacing the receiver.")}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <ShieldAlert className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr("Confirmă închiderea", "Confirm it is closed")}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Verifică vizual că poarta sau ușa s-a închis complet. Dacă observi interferențe repetate ori comportament neobișnuit, contactează administratorul sau producătorul.", "Visually confirm the gate or door has closed fully. If you notice repeated interference or unusual behavior, contact the administrator or manufacturer.")}
              </p>
            </div>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-500/20 text-amber-950 dark:text-amber-200 p-4 rounded-xl text-xs font-semibold flex items-start gap-3 shadow-2xs">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5 dark:text-amber-300 " />
            <div>
              <strong>{tr("Notă legală:", "Legal note:")}</strong> {tr("Legile privind echipamentele radio și sistemele de acces diferă în funcție de jurisdicție. Testează numai sisteme proprii sau pentru care ai permisiune explicită și respectă instrucțiunile producătorului.", "Laws covering radio equipment and access systems vary by jurisdiction. Test only systems you own or have explicit permission to assess, and follow the manufacturer's instructions.")}
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between">
          <Link
            href="/cybersecurity/badusb"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{tr("Lecția anterioară: USB-ul-capcană", "Previous lesson: USB baiting")}</span>
          </Link>

          <Link
            href="/cybersecurity/ghid-fortificare"
            className="inline-flex items-center gap-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-md hover:scale-105"
          >
            <span>{tr("Lecția următoare: ghid de securizare", "Next lesson: security hardening guide")}</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
