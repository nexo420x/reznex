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
  Server,
  Zap,
  Shield,
  Clock,
  Sparkles,
  ChevronRight,
  Bot,
  Activity,
  AlertOctagon,
  ShieldCheck,
  Globe,
  Radio,
  Cpu,
  HelpCircle,
  Layers,
  Flame,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});



export default function LessonDdosPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  // Stari pentru simularea interactiva DDoS
  const [attackActive, setAttackActive] = useState(false);
  const [defenseActive, setDefenseActive] = useState(false);
  const [intensity, setIntensity] = useState(50); // % de trafic malițios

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
            <span className="text-[10px] font-black uppercase tracking-widest bg-red-600 text-white px-3 py-1 rounded-full">
              {tr("Lecția 5 • Atacuri la scară largă", "Lesson 5 • Large-scale attacks")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("11 minute • ghid practic", "11-minute practical guide")}</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.06] px-2.5 py-0.5 rounded-full border border-zinc-200/80 dark:border-white/[0.08]">
              {tr("Blocarea și suprasolicitarea serverelor", "Server overload and denial of service")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1]">
            {tr("Atacurile DDoS: cum pot deveni serviciile inaccesibile", "DDoS attacks: how services can be overwhelmed")}
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs dark:text-zinc-100">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5 dark:text-zinc-100" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5 dark:text-zinc-100">{tr("Pe scurt: ce este un atac DDoS?", "In brief: what is a DDoS attack?")}</strong>
              {tr("Imaginează-ți un magazin blocat de un număr uriaș de vizitatori falși. În mediul digital, un atac DoS sau DDoS trimite trafic nedorit către un serviciu până când utilizatorii legitimi întâmpină întârzieri sau nu-l mai pot accesa.", "Imagine a shop blocked by a huge crowd of fake visitors. Online, a DoS or DDoS attack directs unwanted traffic at a service until legitimate users experience delays or can no longer reach it.")}
            </div>
          </div>
        </div>

        {/* MOC 1: SIMULATOR VIZUAL INTERACTIV BOTNET & TRAFIC */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
              <Activity className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
              <h2>{tr("1. Simulator vizual: atac și filtrare de trafic", "1. Visual simulator: traffic overload and filtering")}</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">{tr("Explorează scenariul", "Explore the scenario")}</span>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 sm:p-6 space-y-6 shadow-xl border border-zinc-800">
            {/* PANOU CONTROALE SIMULATOR */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setAttackActive(!attackActive)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    attackActive
                      ? "bg-red-600 text-white animate-pulse"
                      : "bg-zinc-800 text-zinc-300 hover:text-white"
                  }`}
                >
                  {attackActive ? tr("Simulare de trafic: ACTIVĂ", "Traffic simulation: ON") : tr("Simulează trafic excesiv", "Simulate excessive traffic")}
                </button>

                <button
                  onClick={() => setDefenseActive(!defenseActive)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    defenseActive
                      ? "bg-emerald-500 text-zinc-950"
                      : "bg-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  {defenseActive ? tr("Filtrarea simulată: ACTIVĂ", "Simulated filtering: ON") : tr("Activează filtrarea", "Enable filtering")}
                </button>
              </div>

              {attackActive && (
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <span>{tr("Intensitate:", "Intensity:")}</span>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={intensity}
                    onChange={(e) => setIntensity(Number(e.target.value))}
                    className="accent-[#facc15] cursor-pointer"
                  />
                  <span className="text-[#facc15] font-bold">{intensity * 100} RPS</span>
                </div>
              )}
            </div>

            {/* DIAGRAMA SCHEMATICĂ A ATACULUI */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative items-center text-center">
              {/* STÂNGA: BOTNETUL */}
              <div className={`bg-zinc-900 border p-4 rounded-xl space-y-2 transition-all ${
                attackActive ? "border-red-500/50 bg-red-950/10" : "border-zinc-800"
              }`}>
                <div className="w-10 h-10 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center mx-auto text-red-400">
                  <Bot className="h-5 w-5" />
                </div>
                <strong className="text-xs font-black text-white block">{tr("Rețea de dispozitive compromise", "Compromised device network")}</strong>
                <span className="text-[10px] text-zinc-400 block font-mono">
                  {attackActive ? `${intensity * 120} ${tr("dispozitive simulate", "simulated devices")}` : tr("Inactiv (0 cereri)", "Idle (0 requests)")}
                </span>
              </div>

              {/* MIJLOC: SCRUBBING / FILTRU DE REȚEA */}
              <div className={`bg-zinc-900 border p-4 rounded-xl space-y-2 transition-all ${
                defenseActive ? "border-emerald-500/50 bg-emerald-950/10" : "border-zinc-800"
              }`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto ${
                  defenseActive 
                    ? "bg-emerald-500/20 border border-emerald-500 text-emerald-400" 
                    : "bg-zinc-800 text-zinc-500 dark:text-zinc-400 "
                }`}>
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <strong className="text-xs font-black text-white block">{tr("Filtru de trafic", "Traffic filtering")}</strong>
                <span className="text-[10px] text-zinc-400 block font-mono">
                  {defenseActive ? tr("Filtrare simulată activă", "Simulated filtering active") : tr("Filtrarea este dezactivată", "Filtering is off")}
                </span>
              </div>

              {/* DREAPTA: SERVERUL APLICAȚIEI */}
              <div className={`bg-zinc-900 border p-4 rounded-xl space-y-2 transition-all ${
                attackActive && !defenseActive
                  ? "border-red-600 bg-red-950/30 animate-bounce"
                  : "border-zinc-800"
              }`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto ${
                  attackActive && !defenseActive
                    ? "bg-red-500/20 text-red-500 border border-red-500"
                    : "bg-purple-500/10 text-purple-400 border border-purple-500/30"
                }`}>
                  <Server className="h-5 w-5" />
                </div>
                <strong className="text-xs font-black text-white block">{tr("Serviciu web", "Web service")}</strong>
                <span className={`text-[10px] block font-mono font-bold ${
                  attackActive && !defenseActive ? "text-red-400" : "text-emerald-400"
                }`}>
                  {attackActive && !defenseActive ? tr("ÎNCĂRCARE RIDICATĂ - INDISPONIBIL", "HIGH LOAD - UNAVAILABLE") : tr("ONLINE - FUNCȚIONAL", "ONLINE - AVAILABLE")}
                </span>
              </div>
            </div>

            {/* STATUS JURNAL SISTEM */}
            <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl font-mono text-xs">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1 dark:text-zinc-400">{tr("Starea serviciului", "Service status")}</div>
              {!attackActive && (
                <span className="text-emerald-400">{tr("Trafic normal. Serviciul este disponibil.", "Normal traffic. The service is available.")}</span>
              )}
              {attackActive && !defenseActive && (
                <div className="text-red-400 space-y-1">
                  <p className="font-bold">{tr("ALERTĂ: serviciul nu mai răspunde în simulare", "ALERT: service is unresponsive in this simulation")}</p>
                  <p className="text-zinc-400 text-[11px]">{tr("Resursele disponibile sunt depășite de traficul simulat.", "Available resources are overwhelmed by simulated traffic.")}</p>
                </div>
              )}
              {attackActive && defenseActive && (
                <div className="text-emerald-400 space-y-1">
                  <p className="font-bold">{tr("Filtrarea reduce impactul în această simulare", "Filtering reduces the impact in this simulation")}</p>
                  <p className="text-zinc-300 text-[11px]">{tr("Serviciile reale necesită măsuri adaptate; un filtru nu garantează protecție completă.", "Real services need tailored mitigations; a filter does not guarantee complete protection.")}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOC 2: TIPURILE DE ATACURI DDOS (STRUCTURĂ CLARĂ) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("2. Trei categorii de atacuri DDoS", "2. Three categories of DDoS attacks")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Atacurile pot viza lățimea de bandă, protocoalele de rețea sau resursele aplicației. Clasificarea de mai jos este una generală.", "Attacks may target bandwidth, network protocols, or application resources. The categories below are a high-level overview.")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">{tr("Atacuri volumetrice", "Volumetric attacks")}</span>
                <span className="text-[10px] font-mono text-zinc-400">Nivel 3 / 4 OSI</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Traficul excesiv încearcă să consume capacitatea de rețea disponibilă, astfel încât cererile legitime să nu mai poată ajunge la serviciu.", "Excess traffic attempts to consume available network capacity so legitimate requests can no longer reach the service.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">{tr("Atacuri asupra protocoalelor", "Protocol attacks")}</span>
                <span className="text-[10px] font-mono text-zinc-400">Nivel 3 / 4 OSI</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Abuzează de comportamentul protocoalelor și poate suprasolicita firewall-uri, routere sau alte echipamente intermediare.", "Abuse protocol behavior and can overwhelm firewalls, routers, or other network devices.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">{tr("Atacuri la nivel de aplicație", "Application-layer attacks")}</span>
                <span className="text-[10px] font-mono text-zinc-400">Nivel 7 OSI (HTTP)</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Cereri repetate pot suprasolicita funcții costisitoare ale unei aplicații și pot reduce disponibilitatea acesteia.", "Repeated requests can overwhelm resource-intensive application features and reduce availability.")}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: CUM ESTE CREAT UN BOTNET (PAS CU PAS) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Layers className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("3. Ce este un botnet și cum sunt abuzate dispozitivele nesecurizate", "3. What a botnet is and how insecure devices are abused")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Un botnet este o rețea de dispozitive compromise, controlate fără știrea proprietarilor și folosite în activități coordonate.", "A botnet is a network of compromised devices controlled without their owners’ knowledge and used for coordinated activity.")}
          </p>

          <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-5 shadow-2xs space-y-3">
            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3 dark:border-white/10">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">1</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("Compromiterea dispozitivelor", "Device compromise")}</strong>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("Dispozitivele cu vulnerabilități necorectate, parole slabe sau setări nesigure pot fi compromise cu malware.", "Devices with unpatched vulnerabilities, weak passwords, or insecure settings may be compromised with malware.")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3 dark:border-white/10">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">2</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("Comunicarea cu infrastructura de control", "Communication with control infrastructure")}</strong>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("Dispozitivele compromise pot primi comenzi de la distanță fără ca proprietarii să observe.", "Compromised devices may receive remote commands without their owners noticing.")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">3</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("Activitate coordonată", "Coordinated activity")}</strong>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("Operatorul poate coordona dispozitivele pentru a trimite trafic către o țintă, afectând disponibilitatea serviciului.", "An operator may coordinate the devices to send traffic at a target, affecting service availability.")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MOC 4: STRATEGII DE PROTECȚIE SI MITIGARE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("4. Cum pot fi atenuate atacurile DDoS?", "4. How can DDoS attacks be mitigated?")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Apărarea depinde de tipul atacului și de arhitectura serviciului. Măsurile uzuale pot include infrastructură distribuită, limitarea cererilor și monitorizare.", "Defenses depend on the attack and service architecture. Common measures can include distributed infrastructure, request limits, and monitoring.")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Globe className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr("1. Rețea Anycast și CDN", "1. Anycast network and CDN")}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Distribuirea traficului prin infrastructură globală poate ajuta la absorbția și filtrarea lui. Eficiența depinde de capacitate și configurare.", "Routing traffic through global infrastructure can help absorb and filter it. Effectiveness depends on capacity and configuration.")}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Zap className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">2. Limitarea ratei cererilor</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Aplicarea unor limite adaptate la volum și comportament poate reduce anumite tipuri de abuz, fără să blocheze utilizatorii legitimi.", "Applying limits based on volume and behavior can reduce some abuse without blocking legitimate users.")}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Bot className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr("3. Verificări anti-bot", "3. Anti-bot checks")}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Verificările anti-bot pot filtra unele cereri automate, dar trebuie configurate atent pentru accesibilitate și pentru a evita blocarea vizitatorilor legitimi.", "Anti-bot checks can filter some automated requests, but should be configured carefully for accessibility and to avoid blocking legitimate visitors.")}
              </p>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between">
          <Link
            href="/cybersecurity/phishing"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{tr("Lecția 4: phishing", "Lesson 4: phishing")}</span>
          </Link>

          <Link
            href="/cybersecurity/deauth"
            className="inline-flex items-center gap-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-md hover:scale-105"
          >
            <span>{tr("Lecția următoare: ESP32 și deautentificarea Wi-Fi", "Next lesson: ESP32 and Wi-Fi deauthentication")}</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
