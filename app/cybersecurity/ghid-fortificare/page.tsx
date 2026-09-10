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
  ShieldCheck,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldAlert,
  Lock,
  Wifi,
  Key,
  RefreshCw,
  EyeOff,
  Server,
  CheckCircle2,
  XCircle,
  Sliders,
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

export default function LessonHomeFortificationPage() {
  const [adminPassChanged, setAdminPassChanged] = useState(false);
  const [wpa3Enabled, setWpa3Enabled] = useState(false);
  const [wpsDisabled, setWpsDisabled] = useState(false);
  const [guestNetworkActive, setGuestNetworkActive] = useState(false);
  const [firmwareUpdated, setFirmwareUpdated] = useState(false);

  const calculateScore = () => {
    let score = 20;
    if (adminPassChanged) score += 20;
    if (wpa3Enabled) score += 20;
    if (wpsDisabled) score += 20;
    if (guestNetworkActive) score += 10;
    if (firmwareUpdated) score += 10;
    return score;
  };

  const currentScore = calculateScore();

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
            <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-600 text-white px-3 py-1 rounded-full">
              Protecție Practică
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>6 min ghid practic</span>
            </div>
            <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Nivel: Ușor
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
            Ghid de Fortificare: Protejează-ți Casa
          </h1>

          {/* QUOTE BANNER */}
          <div className="pl-4 border-l-4 border-[#facc15] italic font-semibold text-zinc-700 text-sm sm:text-base">
            "Schimbarea yalei: cum elimini parolele implicite și blochezi accesul neautorizat."
          </div>

          {/* BOX CE ÎNVEȚI */}
          <div className="rounded-2xl bg-zinc-950 text-white p-5 space-y-2 shadow-md">
            <div className="flex items-center gap-2 text-[#facc15] text-xs font-black uppercase tracking-widest">
              <Lock className="h-4 w-4" />
              <span>Ce înveți din asta:</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-zinc-200">
              Înveți 5 pași simpli prin care îți faci rețeaua de acasă imposibil de spart.
            </p>
          </div>
        </div>

        {/* MOC 1: SIMULATOR VIZUAL FORTIFICARE ROUTER */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
              <Sliders className="h-5 w-5 text-zinc-900" />
              <h2>1. Interactive Router Audit & Hardening Simulator</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">Consolă Panou Router</span>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 sm:p-6 space-y-6 shadow-xl border border-zinc-800">
            {/* AUDIT SCORE BANNER */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
              <div>
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">Nivel de Securitate Rețea</span>
                <strong className={`text-2xl font-black ${
                  currentScore < 50 ? "text-red-500" : currentScore < 80 ? "text-amber-400" : "text-emerald-400"
                }`}>
                  {currentScore}% - {currentScore < 50 ? "Vulnerabil la Atac" : currentScore < 80 ? "Securitate Medie" : "Fortificat (Optiuni Recomandate)"}
                </strong>
              </div>

              {/* BARA DE PROGRES */}
              <div className="w-full sm:w-48 bg-zinc-800 rounded-full h-3 overflow-hidden border border-zinc-700">
                <div 
                  className={`h-full transition-all duration-500 ${
                    currentScore < 50 ? "bg-red-500" : currentScore < 80 ? "bg-amber-400" : "bg-emerald-400"
                  }`}
                  style={{ width: `${currentScore}%` }}
                />
              </div>
            </div>

            {/* TOGGLES CONFIGURARE */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3">
                  <Key className="h-5 w-5 text-[#facc15]" />
                  <div>
                    <strong className="text-xs font-black text-white block">Schimbă parola implicită de admin (admin/admin)</strong>
                    <span className="text-[10px] text-zinc-400">Previne preluarea controlului routerului prin rețea</span>
                  </div>
                </div>
                <button
                  onClick={() => setAdminPassChanged(!adminPassChanged)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
                    adminPassChanged ? "bg-emerald-500 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {adminPassChanged ? "Fortificat" : "Implicit (Nesigur)"}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3">
                  <Wifi className="h-5 w-5 text-[#facc15]" />
                  <div>
                    <strong className="text-xs font-black text-white block">Activează Criptarea WPA3 sau WPA2-AES</strong>
                    <span className="text-[10px] text-zinc-400">Elimină algoritmii învechiți (WEP / WPA-TKIP)</span>
                  </div>
                </div>
                <button
                  onClick={() => setWpa3Enabled(!wpa3Enabled)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
                    wpa3Enabled ? "bg-emerald-500 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {wpa3Enabled ? "WPA3 / WPA2-AES" : "WPA2 Insecur"}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="h-5 w-5 text-[#facc15]" />
                  <div>
                    <strong className="text-xs font-black text-white block">Dezactivează opțiunea WPS (Wi-Fi Protected Setup)</strong>
                    <span className="text-[10px] text-zinc-400">Elimină atacurile de tip brute-force pe codul PIN din 8 cifre</span>
                  </div>
                </div>
                <button
                  onClick={() => setWpsDisabled(!wpsDisabled)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
                    wpsDisabled ? "bg-emerald-500 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {wpsDisabled ? "WPS Dezactivat" : "WPS Activ (Periculos)"}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3">
                  <EyeOff className="h-5 w-5 text-[#facc15]" />
                  <div>
                    <strong className="text-xs font-black text-white block">Creează rețea separată pentru Oaspeți și dispozitive IoT</strong>
                    <span className="text-[10px] text-zinc-400">Izolează becurile smart și televizoarele de laptopul de muncă</span>
                  </div>
                </div>
                <button
                  onClick={() => setGuestNetworkActive(!guestNetworkActive)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
                    guestNetworkActive ? "bg-emerald-500 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {guestNetworkActive ? "Izolare Activă" : "Fără Rețea Oaspeți"}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3">
                  <RefreshCw className="h-5 w-5 text-[#facc15]" />
                  <div>
                    <strong className="text-xs font-black text-white block">Actualizează Firmware-ul Routerului</strong>
                    <span className="text-[10px] text-zinc-400">Repară vulnerabilitățile cunoscute de securitate</span>
                  </div>
                </div>
                <button
                  onClick={() => setFirmwareUpdated(!firmwareUpdated)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
                    firmwareUpdated ? "bg-emerald-500 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {firmwareUpdated ? "Firmware Zi" : "Firmware Învechit"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MOC 2: CEI 5 PAȘI EXPLICAȚI PE ÎNȚELESUL TUTUROR */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900" />
            <h2>2. Cei 5 Pași de Bază pentru Protecția Rețelei de Acasă</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <Key className="h-4 w-4 text-zinc-900" />
                <span className="text-xs font-black text-zinc-950">Pasul 1: Schimbarea Credențialelor Implicite</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Multe routere vin din fabrică cu utilizatorul "admin" și parola "admin" sau "1234". Atacatorii folosesc baze de date automate pentru a testa aceste combinații imediat ce descoperă un router expus.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <Wifi className="h-4 w-4 text-zinc-900" />
                <span className="text-xs font-black text-zinc-950">Pasul 2: Trecerea la WPA3 / WPA2-AES</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Standardele vechi precum WEP sau WPA-TKIP pot fi sparte în doar câteva minute. Folosește cel puțin criptarea WPA2-PSK (AES) și o parolă complexă de minim 14 caractere.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <ShieldAlert className="h-4 w-4 text-zinc-900" />
                <span className="text-xs font-black text-zinc-950">Pasul 3: Dezactivarea Opțiunii WPS</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                WPS permite conectarea rapidă printr-un cod PIN din 8 cifre. Datorită modului în care este conceput, un program automatizat poate ghici PIN-ul în câteva ore, oferind acces direct la parola Wi-Fi.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <Server className="h-4 w-4 text-zinc-900" />
                <span className="text-xs font-black text-zinc-950">Pasul 4: Izolarea Dispozitivelor Smart (IoT)</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Becurile inteligente, aspiratoarele robot și camerele web au adesea actualizări rare de securitate. Dacă sunt infectate, un atacator nu trebuie să poată accesa laptopul tău de pe aceeași rețea.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: DE CE ESTE PERICULOASĂ ADMINISTRAREA DE LA DISTANȚĂ */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Lock className="h-5 w-5 text-zinc-900" />
            <h2>3. Regula de Aur: Dezactivează Remote Management (WAN Access)</h2>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 shadow-2xs space-y-3 border border-zinc-800">
            <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
              Setarea <strong>"Remote Management"</strong> sau <strong>"Allow WAN Access"</strong> permite accesarea panoului de configurare al routerului direct de pe Internet, din afara casei tale.
            </p>
            <div className="flex items-center gap-2 text-red-400 font-mono text-xs font-bold bg-red-950/40 p-3 rounded-xl border border-red-800">
              <XCircle className="h-4 w-4 shrink-0" />
              <span>Dacă această opțiune este activă, oricine pe Internet vă poate ataca pagina de administrare!</span>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 flex items-center justify-between">
          <Link
            href="/cybersecurity/semnale-radio-garaje-si-porti-automate"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Lecția anterioară: Semnale Radio</span>
          </Link>

          <Link
            href="/cybersecurity"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 transition-all shadow-md hover:scale-105"
          >
            <span>Toate Lecțiile</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}