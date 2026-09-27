"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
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
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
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
          <span>{tr("Înapoi la toate lecțiile", "Back to all lessons")}</span>
        </Link>

        {/* HEADER LECȚIE */}
        <div className="space-y-4 border-b border-zinc-200/80 pb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-600 text-white px-3 py-1 rounded-full">
              {tr("Protecție practică", "Practical security")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>{tr("6 minute • ghid practic", "6-minute practical guide")}</span>
            </div>
            <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-200">
              {tr("Nivel: Începător", "Level: Beginner")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
            {tr("Ghid de securizare a rețelei de acasă", "A guide to securing your home network")}
          </h1>

          {/* QUOTE BANNER */}
          <div className="pl-4 border-l-4 border-[#facc15] italic font-semibold text-zinc-700 text-sm sm:text-base">
            {tr("Înlocuiește setările implicite și redu accesul neautorizat la rețeaua ta.", "Replace default settings and reduce unauthorized access to your network.")}
          </div>

          {/* BOX CE ÎNVEȚI */}
          <div className="rounded-2xl bg-zinc-950 text-white p-5 space-y-2 shadow-md">
            <div className="flex items-center gap-2 text-[#facc15] text-xs font-black uppercase tracking-widest">
              <Lock className="h-4 w-4" />
              <span>{tr("Ce înveți din această lecție:", "What you’ll learn:")}</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-zinc-200">
              {tr("Pași practici pentru a îmbunătăți securitatea routerului și a rețelei de acasă.", "Practical steps to improve your router and home network security.")}
            </p>
          </div>
        </div>

        {/* MOC 1: SIMULATOR VIZUAL FORTIFICARE ROUTER */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
              <Sliders className="h-5 w-5 text-zinc-900" />
              <h2>{tr("1. Simulator interactiv de verificare a routerului", "1. Interactive router security check")}</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">{tr("Panou de control demonstrativ", "Demo control panel")}</span>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 sm:p-6 space-y-6 shadow-xl border border-zinc-800">
            {/* AUDIT SCORE BANNER */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
              <div>
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">{tr("Scor demonstrativ", "Demo score")}</span>
                <strong className={`text-2xl font-black ${
                  currentScore < 50 ? "text-red-500" : currentScore < 80 ? "text-amber-400" : "text-emerald-400"
                }`}>
                  {currentScore}% - {currentScore < 50 ? tr("Mai sunt setări de verificat", "More settings to review") : currentScore < 80 ? tr("Unele setări sunt configurate", "Some settings are configured") : tr("Multe opțiuni sunt bifate", "Many options are checked")}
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
                    <strong className="text-xs font-black text-white block">{tr("Schimbă parola implicită de administrator", "Change the default administrator password")}</strong>
                    <span className="text-[10px] text-zinc-400">{tr("Reduce riscul accesului neautorizat la setări.", "Reduces the risk of unauthorized access to settings.")}</span>
                  </div>
                </div>
                <button
                  onClick={() => setAdminPassChanged(!adminPassChanged)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
                    adminPassChanged ? "bg-emerald-500 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {adminPassChanged ? tr("Parolă schimbată", "Password changed") : tr("Setare implicită", "Default setting")}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3">
                  <Wifi className="h-5 w-5 text-[#facc15]" />
                  <div>
                    <strong className="text-xs font-black text-white block">{tr("Alege cel mai sigur mod Wi-Fi acceptat", "Choose the strongest supported Wi-Fi security mode")}</strong>
                    <span className="text-[10px] text-zinc-400">{tr("Evită modurile învechite când dispozitivele permit.", "Avoid outdated modes where your devices allow it.")}</span>
                  </div>
                </div>
                <button
                  onClick={() => setWpa3Enabled(!wpa3Enabled)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
                    wpa3Enabled ? "bg-emerald-500 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {wpa3Enabled ? tr("Mod sigur selectat", "Secure mode selected") : tr("Verifică modul Wi-Fi", "Review Wi-Fi mode")}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="h-5 w-5 text-[#facc15]" />
                  <div>
                    <strong className="text-xs font-black text-white block">{tr("Dezactivează WPS dacă nu ai nevoie de el", "Disable WPS if you don’t need it")}</strong>
                    <span className="text-[10px] text-zinc-400">{tr("Reduce o cale suplimentară de conectare.", "Removes an additional connection method.")}</span>
                  </div>
                </div>
                <button
                  onClick={() => setWpsDisabled(!wpsDisabled)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
                    wpsDisabled ? "bg-emerald-500 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {wpsDisabled ? tr("WPS dezactivat", "WPS disabled") : tr("WPS activ", "WPS enabled")}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3">
                  <EyeOff className="h-5 w-5 text-[#facc15]" />
                  <div>
                    <strong className="text-xs font-black text-white block">{tr("Separă rețeaua pentru oaspeți și dispozitive IoT", "Use a separate network for guests and IoT devices")}</strong>
                    <span className="text-[10px] text-zinc-400">{tr("Izolarea depinde de funcțiile suportate și de configurarea routerului.", "Isolation depends on your router’s features and configuration.")}</span>
                  </div>
                </div>
                <button
                  onClick={() => setGuestNetworkActive(!guestNetworkActive)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
                    guestNetworkActive ? "bg-emerald-500 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {guestNetworkActive ? tr("Rețea separată configurată", "Separate network configured") : tr("Nicio rețea separată bifată", "No separate network checked")}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex items-center gap-3">
                  <RefreshCw className="h-5 w-5 text-[#facc15]" />
                  <div>
                    <strong className="text-xs font-black text-white block">{tr("Verifică actualizările routerului", "Check for router updates")}</strong>
                    <span className="text-[10px] text-zinc-400">{tr("Instalează actualizările oferite de producător.", "Install updates provided by the manufacturer.")}</span>
                  </div>
                </div>
                <button
                  onClick={() => setFirmwareUpdated(!firmwareUpdated)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
                    firmwareUpdated ? "bg-emerald-500 text-zinc-950" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {firmwareUpdated ? tr("Actualizări instalate", "Updates installed") : tr("Actualizări neverificate", "Updates not checked")}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MOC 2: CEI 5 PAȘI EXPLICAȚI PE ÎNȚELESUL TUTUROR */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900" />
            <h2>{tr("2. Pași de bază pentru protejarea rețelei de acasă", "2. Basic steps to secure your home network")}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <Key className="h-4 w-4 text-zinc-900" />
                <span className="text-xs font-black text-zinc-950">{tr("Pasul 1: schimbă datele de autentificare implicite", "Step 1: change default sign-in details")}</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                {tr("Înlocuiește parola de administrator cu una unică și puternică. Dacă routerul permite, schimbă și numele de utilizator implicit și dezactivează conturile nefolosite.", "Replace the administrator password with a strong, unique one. If supported, change the default username and disable unused accounts too.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <Wifi className="h-4 w-4 text-zinc-900" />
                <span className="text-xs font-black text-zinc-950">{tr("Pasul 2: folosește securitatea Wi-Fi actuală", "Step 2: use current Wi-Fi security")}</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                {tr("Alege WPA3 dacă toate dispozitivele îl acceptă; altfel folosește WPA2-AES și o parolă Wi-Fi lungă, unică. Evită WEP și WPA-TKIP.", "Choose WPA3 if all your devices support it; otherwise use WPA2-AES and a long, unique Wi-Fi password. Avoid WEP and WPA-TKIP.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <ShieldAlert className="h-4 w-4 text-zinc-900" />
                <span className="text-xs font-black text-zinc-950">{tr("Pasul 3: dezactivează WPS dacă nu este necesar", "Step 3: disable WPS if you don’t need it")}</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                {tr("Wi-Fi Protected Setup (WPS) oferă o metodă suplimentară de conectare. Dacă nu o folosești, dezactivarea ei poate reduce suprafața de atac; opțiunile diferă între routere.", "Wi-Fi Protected Setup (WPS) provides another way to connect. If you don’t use it, disabling it can reduce the attack surface; options vary by router.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <Server className="h-4 w-4 text-zinc-900" />
                <span className="text-xs font-black text-zinc-950">{tr("Pasul 4: separă dispozitivele IoT, unde este posibil", "Step 4: segment IoT devices where possible")}</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                {tr("Mută dispozitivele smart pe o rețea de oaspeți sau VLAN separat dacă routerul oferă izolarea adecvată. Verifică dacă dispozitivele încă pot comunica doar cu serviciile de care au nevoie.", "Move smart devices to a guest network or separate VLAN if your router provides proper isolation. Check that devices can still reach only the services they need.")}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: DE CE ESTE PERICULOASĂ ADMINISTRAREA DE LA DISTANȚĂ */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Lock className="h-5 w-5 text-zinc-900" />
            <h2>{tr("3. Revizuiește administrarea de la distanță", "3. Review remote administration")}</h2>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 shadow-2xs space-y-3 border border-zinc-800">
            <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
              {tr("Opțiunile ", "Settings such as ")}<strong>"Remote Management"</strong>{tr(" sau ", " or ")}<strong>"Allow WAN Access"</strong>{tr(" pot expune interfața de administrare către internet. Dezactivează-le dacă nu ai nevoie de acces la distanță și urmează recomandările producătorului.", " may expose the administration interface to the internet. Disable them if you don’t need remote access, and follow the manufacturer’s guidance.")}
            </p>
            <div className="flex items-center gap-2 text-red-400 font-mono text-xs font-bold bg-red-950/40 p-3 rounded-xl border border-red-800">
              <XCircle className="h-4 w-4 shrink-0" />
              <span>{tr("Accesul de administrare expus public crește riscul; verifică setările și limitează accesul la rețeaua locală când este posibil.", "Publicly exposed administration increases risk; review the settings and restrict access to the local network where possible.")}</span>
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
            <span>{tr("Lecția anterioară: semnale radio", "Previous lesson: radio signals")}</span>
          </Link>

          <Link
            href="/cybersecurity"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 transition-all shadow-md hover:scale-105"
          >
            <span>{tr("Toate lecțiile", "All lessons")}</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
