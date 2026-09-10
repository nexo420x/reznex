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

export default function LessonDdosPage() {
  // Stari pentru simularea interactiva DDoS
  const [attackActive, setAttackActive] = useState(false);
  const [defenseActive, setDefenseActive] = useState(false);
  const [intensity, setIntensity] = useState(50); // % de trafic malițios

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
            <span className="text-[10px] font-black uppercase tracking-widest bg-red-600 text-white px-3 py-1 rounded-full">
              Lecția 5 • Atacuri pe Scara Largă
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>11 min ghid practic</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200/80">
              Blocarea & Suprasolicitarea Serverelor
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
            Atacul DDoS: Cum pot fi prăbușite site-urile de milioane de dolari
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5">Analogie simplă: Ce este un atac DDoS?</strong>
              Imaginează-ți un magazin fizic în care 10.000 de oameni falși intră simultan pe ușă doar pentru a sta la coadă fără să cumpere nimic. Clienții reali nu mai pot intra, iar magazinul este blocat. În lumea digitală, un atac DoS / DDoS (Distributed Denial of Service) inundă un server cu un volum masiv de date false până când acesta rămâne fără resurse și se prăbușește.
            </div>
          </div>
        </div>

        {/* MOC 1: SIMULATOR VIZUAL INTERACTIV BOTNET & TRAFIC */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
              <Activity className="h-5 w-5 text-zinc-900" />
              <h2>1. Simulator Interactiv DDoS & Protecție Anti-Flood</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">Testează comportamentul rețelei</span>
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
                  {attackActive ? "Atac Botnet: PORNIT" : "Lansează Atac Botnet"}
                </button>

                <button
                  onClick={() => setDefenseActive(!defenseActive)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    defenseActive
                      ? "bg-emerald-500 text-zinc-950"
                      : "bg-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  {defenseActive ? "Protecție Cloud (Cloudflare): ACTIVĂ" : "Activează Filtru Anti-DDoS"}
                </button>
              </div>

              {attackActive && (
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <span>Intensitate:</span>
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
                <strong className="text-xs font-black text-white block">Rețea Botnet</strong>
                <span className="text-[10px] text-zinc-400 block font-mono">
                  {attackActive ? `${intensity * 120} Dispozitive Infectate` : "Inactiv (0 Cereri)"}
                </span>
              </div>

              {/* MIJLOC: SCRUBBING / FILTRU DE REȚEA */}
              <div className={`bg-zinc-900 border p-4 rounded-xl space-y-2 transition-all ${
                defenseActive ? "border-emerald-500/50 bg-emerald-950/10" : "border-zinc-800"
              }`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto ${
                  defenseActive 
                    ? "bg-emerald-500/20 border border-emerald-500 text-emerald-400" 
                    : "bg-zinc-800 text-zinc-500"
                }`}>
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <strong className="text-xs font-black text-white block">Filtru Scrubbing Center</strong>
                <span className="text-[10px] text-zinc-400 block font-mono">
                  {defenseActive ? "Filtrează 99.9% din pachetele false" : "Filtru Dezactivat"}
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
                <strong className="text-xs font-black text-white block">Server Web Țintă</strong>
                <span className={`text-[10px] block font-mono font-bold ${
                  attackActive && !defenseActive ? "text-red-400" : "text-emerald-400"
                }`}>
                  {attackActive && !defenseActive ? "CPU 100% - 502 BAD GATEWAY" : "CPU 12% - ONLINE (200 OK)"}
                </span>
              </div>
            </div>

            {/* STATUS JURNAL SISTEM */}
            <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl font-mono text-xs">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Stare Resurse Server</div>
              {!attackActive && (
                <span className="text-emerald-400">Traficul este normal. Serverul funcționează optim.</span>
              )}
              {attackActive && !defenseActive && (
                <div className="text-red-400 space-y-1">
                  <p className="font-bold">CRITICAL ALERT: Serverul a fost prăbușit de volumul de trafic fals!</p>
                  <p className="text-zinc-400 text-[11px]">Memoria RAM și procesorul au fost epuizate de cererile trimise de botnet.</p>
                </div>
              )}
              {attackActive && defenseActive && (
                <div className="text-emerald-400 space-y-1">
                  <p className="font-bold">PROTECȚIE REUȘITĂ: Scutul Anti-DDoS a absorbit atacul!</p>
                  <p className="text-zinc-300 text-[11px]">Traficul malițios a fost blocat în edge-network înainte de a atinge serverul tău.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOC 2: TIPURILE DE ATACURI DDOS (STRUCTURĂ CLARĂ) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900" />
            <h2>2. Cele 3 Categorii Principale de Atacuri DDoS</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Atacatorii își aleg tactica în funcție de vulnerabilitatea vizată. Iată cum se clasifică atacurile pe nivelurile modelului OSI:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">Atacuri Volumetrice</span>
                <span className="text-[10px] font-mono text-zinc-400">Nivel 3 / 4 OSI</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Scopul este blocarea benzii de internet (bandwidth). Atacatorul trimite terabiți de date (UDP Floods, NTP Amplification) consumând toată viteza rețelei.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">Atacuri de Protocol</span>
                <span className="text-[10px] font-mono text-zinc-400">Nivel 3 / 4 OSI</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Epuizează resursele echipamentelor intermediare (firewall-uri, routere, load balancer-e) prin pachete SYN Flood sau Ping of Death.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">Atacuri pe Aplicativ</span>
                <span className="text-[10px] font-mono text-zinc-400">Nivel 7 OSI (HTTP)</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Cea mai periculoasă formă. Trimite cereri HTTP GET/POST complexe către pagini grele (ex: căutări în baza de date) blocând baza de date a site-ului.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: CUM ESTE CREAT UN BOTNET (PAS CU PAS) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Layers className="h-5 w-5 text-zinc-900" />
            <h2>3. Anatomia unui Botnet: Cum devine routerul sau camera ta o "armă"</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Un atac DDoS masiv nu se face de pe un singur calculator, ci folosind o armată de dispozitive zombie numită Botnet:
          </p>

          <div className="rounded-2xl bg-white border border-zinc-200 p-5 shadow-2xs space-y-3">
            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">1</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 block">Infectarea Dispozitivelor (IoT & PC-uri)</strong>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Hackerii scanează internetul după camere web, routere sau calculatoare neactualizate care au parole implicite (ex: `admin/admin`) și le infectează cu malware.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">2</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 block">Conectarea la Serverul Command & Control (C2)</strong>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Dispozitivele infectate devin "zombie" și așteaptă în fundal comenzi discrete de la un server central controlat de atacator, fără ca proprietarii reali să observe.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">3</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 block">Executarea Atacului Coordonat</strong>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Atacatorul dă o singură comandă: "Toate cele 500.000 de dispozitive, accesați simultan site-ul X!". Serverul țintă este copleșit și devine inaccesibil.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MOC 4: STRATEGII DE PROTECȚIE SI MITIGARE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900" />
            <h2>4. Cum se apără companiile împotriva atacurilor DDoS?</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Deoarece un atac volumetric nu poate fi oprit direct pe serverul local, companiile folosesc infrastructuri distribuite de securitate:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Globe className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">1. Anycast Network & CDN</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Răspândirea traficului către sute de servere din întreaga lume (ex: Cloudflare, AWS Shield) astfel încât atacul este absorbit la nivel local.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Zap className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">2. Rate Limiting</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Limitarea numărului de cereri pe care le poate face o singură adresă IP într-un interval de timp (ex: maxim 20 cereri pe secundă).
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Bot className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">3. Provocări CAPTCHA / JS</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Verificarea dacă vizitatorul este un om real înainte de a încărca site-ul propriu-zis, blocând boții automați înainte de a consuma resurse.
              </p>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 flex items-center justify-between">
          <Link
            href="/cybersecurity/phishing"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Lecția 4: Phishing</span>
          </Link>

          <Link
            href="/cybersecurity/deauth"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 transition-all shadow-md hover:scale-105"
          >
            <span>Următoarea Lecție: ESP32 & Wi-Fi Deauth</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}