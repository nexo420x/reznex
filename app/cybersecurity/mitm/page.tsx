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
  Shield,
  ShieldAlert,
  ShieldCheck,
  Lock,
  Clock,
  Sparkles,
  ChevronRight,
  Wifi,
  Radio,
  Eye,
  Terminal,
  AlertTriangle,
  KeyRound,
  Server,
  Laptop,
  Unlock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Layers,
  Cpu,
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

export default function LessonMitmPage() {
  // Stare pentru simularea interactiva integrata
  const [mitmActive, setMitmActive] = useState(true);
  const [passwordInput, setPasswordInput] = useState("ParolaMea123!");
  const [packetStatus, setPacketStatus] = useState<"idle" | "sending" | "intercepted" | "delivered">("idle");

  const runSimulation = () => {
    setPacketStatus("sending");
    setTimeout(() => {
      if (mitmActive) {
        setPacketStatus("intercepted");
      } else {
        setPacketStatus("delivered");
      }
    }, 1200);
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
            <span className="text-[10px] font-black uppercase tracking-widest bg-red-600 text-white px-3 py-1 rounded-full">
              Lecția 3 • Atacuri Cibernetice
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>10 min ghid practic</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200/80">
              Interceptare & Interceptare Rețea
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
            Atacul Man-in-the-Middle (MITM): Cum îți pot fi interceptate datele
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5">Ce este un atac Man-in-the-Middle?</strong>
              Un atac Man-in-the-Middle are loc atunci când un atacator se interpune secret între tine și site-ul sau serviciul pe care îl accesezi. Ambele părți cred că vorbesc direct una cu cealaltă, însă atacatorul citește, modifică sau fură toate datele trimise (parole, date de card, mesaje).
            </div>
          </div>
        </div>

        {/* MOC 1: SIMULATOR VIZUAL INTERACTIV MITM */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
              <Terminal className="h-5 w-5 text-zinc-900" />
              <h2>1. Simulare Interactivă Rețea</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">Încearcă ambele moduri</span>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 sm:p-6 space-y-6 shadow-xl border border-zinc-800">
            {/* CONTROALE SIMULARE */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => { setMitmActive(!mitmActive); setPacketStatus("idle"); }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    mitmActive 
                      ? "bg-red-500 text-white" 
                      : "bg-emerald-500 text-zinc-950"
                  }`}
                >
                  {mitmActive ? "Mod Atac: ACTIVAT (MITM)" : "Mod Securizat: DEZACTIVAT (HTTPS)"}
                </button>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Introdu o parolă test"
                  className="bg-zinc-900 border border-zinc-700 text-xs text-white px-3 py-1.5 rounded-lg focus:outline-none focus:border-[#facc15] w-full sm:w-48 font-mono"
                />
                <button
                  onClick={runSimulation}
                  className="bg-[#facc15] text-zinc-950 px-4 py-1.5 rounded-lg text-xs font-black hover:bg-yellow-400 transition-colors shrink-0"
                >
                  Trimite Date
                </button>
              </div>
            </div>

            {/* GRAFICA REȚELEI */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative items-center text-center">
              {/* NODE 1: VICTIMA */}
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2 relative z-10">
                <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/30 rounded-full flex items-center justify-center mx-auto text-blue-400">
                  <Laptop className="h-5 w-5" />
                </div>
                <strong className="text-xs font-black text-white block">Victima (Tu)</strong>
                <span className="text-[10px] text-zinc-400 block font-mono">IP: 192.168.1.50</span>
              </div>

              {/* NODE 2: ATACATOR / PIPELINE */}
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2 relative z-10">
                {mitmActive ? (
                  <>
                    <div className="w-10 h-10 bg-red-500/20 border border-red-500/50 rounded-full flex items-center justify-center mx-auto text-red-400 animate-pulse">
                      <Eye className="h-5 w-5" />
                    </div>
                    <strong className="text-xs font-black text-red-400 block">Atacator (MITM)</strong>
                    <span className="text-[10px] text-red-300/80 block font-mono">Interceptat pe Wi-Fi</span>
                  </>
                ) : (
                  <>
                    <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                      <Lock className="h-5 w-5" />
                    </div>
                    <strong className="text-xs font-black text-emerald-400 block">Tunel Criptat TLS</strong>
                    <span className="text-[10px] text-emerald-300/80 block font-mono">Date Protejate</span>
                  </>
                )}
              </div>

              {/* NODE 3: SERVER */}
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2 relative z-10">
                <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/30 rounded-full flex items-center justify-center mx-auto text-purple-400">
                  <Server className="h-5 w-5" />
                </div>
                <strong className="text-xs font-black text-white block">Server Banca</strong>
                <span className="text-[10px] text-zinc-400 block font-mono">IP: 104.22.11.4</span>
              </div>
            </div>

            {/* STATUS CONTEXTUAL PACHET */}
            <div className="bg-zinc-900/80 border border-zinc-800 p-4 rounded-xl font-mono text-xs">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Jurnal Trafic Rețea</div>
              {packetStatus === "idle" && (
                <span className="text-zinc-400">Apasă pe "Trimite Date" pentru a simula transferul pachetului...</span>
              )}
              {packetStatus === "sending" && (
                <span className="text-[#facc15] animate-pulse">Se transmite pachetul prin rețea...</span>
              )}
              {packetStatus === "intercepted" && (
                <div className="space-y-1 text-red-400">
                  <p className="font-bold">ALERTĂ DE INTECEPTARE: Atacatorul a citit datele!</p>
                  <p className="text-zinc-300 text-[11px]">Date brute vizibile în clar: <code className="bg-red-950 text-red-200 px-1.5 py-0.5 rounded border border-red-800">{passwordInput}</code></p>
                </div>
              )}
              {packetStatus === "delivered" && (
                <div className="space-y-1 text-emerald-400">
                  <p className="font-bold">SUCCES: Datele au ajuns direct la server prin conexiune cifrată.</p>
                  <p className="text-zinc-300 text-[11px]">Niciun intermediar nu a putut citi conținutul pachetului.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOC 2: DICȚIONARUL TEHNICILOR DE ATAC MITM */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900" />
            <h2>2. Cum reușesc atacatorii să se pună la mijloc?</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Există mai multe metode prin care un hacker poate deturna traficul tău de rețea. Iată cele mai frecvente tehnici utilizate:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">ARP Spoofing</span>
                <span className="text-[10px] font-mono text-zinc-400">Nivel Rețea Locală</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Atacatorul trimite mesaje false în rețeaua Wi-Fi locală, păcălind calculatorul tău să creadă că laptopul hackerului este routerul. Tot traficul tău va trece mai întâi prin el.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">Rogue Access Point (Evil Twin)</span>
                <span className="text-[10px] font-mono text-zinc-400">Wi-Fi Fals</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Hackerul creează un hotspot Wi-Fi public gratuit cu un nume identic cu cel al unei cafenele (ex: "Starbucks_Free_WiFi"). Când te conectezi, el controlează tot traficul tău.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">DNS Spoofing / Poisoning</span>
                <span className="text-[10px] font-mono text-zinc-400">Deturnare Adrese</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Atacatorul corupe răspunsurile DNS. Când scrii în browser <code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-900 font-mono">banca.ro</code>, ești redirecționat către o pagină clonată controlată de hacker.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                <span className="text-xs font-black text-zinc-950">SSL / TLS Stripping</span>
                <span className="text-[10px] font-mono text-zinc-400">Retrogradare HTTPS ➔ HTTP</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Atacatorul intervine în conexiune și obligă browserul să încarce versiunea necriptată HTTP a site-ului, eliminând lacătul verde de securitate fără ca tu să observi imediat.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: ANATOMIA UNUI ATAC REAL PAS CU PAS */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Layers className="h-5 w-5 text-zinc-900" />
            <h2>3. Faza cu fază: Cum decurge un atac în viața reală</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Iată pașii exacți prin care un hacker poate fura datele de autentificare într-o rețea publică neprotejată:
          </p>

          <div className="rounded-2xl bg-white border border-zinc-200 p-5 shadow-2xs space-y-3">
            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">1</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 block">Infiltrarea în rețea</strong>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Atacatorul se conectează la aceeași rețea Wi-Fi dintr-un aeroport sau o cafenea.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">2</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 block">Interceptarea traficului (ARP Poisoning)</strong>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Porneste un utilitar de rețea care trimite pachete false, forțând tot traficul celorlalți utilizatori să treacă prin placa sa de rețea.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">3</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 block">Citirea datelor în clar</strong>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Dacă victima accesează un site necriptat (HTTP) sau dacă atacatorul reușește un downgrade SSL, datele de autentificare sunt salvate automat în fișiere text pe calculatorul hackerului.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">4</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 block">Redirecționarea nedetectabilă</strong>
                <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                  Atacatorul retransmite pachetele mai departe către serverul real pentru ca victima să nu observe nicio întrerupere a conexiunii.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MOC 4: CUM TE APERI DE ATACURILE MITM */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900" />
            <h2>4. Cum te protejezi împotriva atacurilor MITM?</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Măsurile esențiale de securitate pe care trebuie să le aplici pentru a elimina riscul interceptării:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Lock className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">1. Folosește mereu HTTPS</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Verifică existența lacătului în bara browserului. Nu introduce niciodată date sensibile sau parole pe site-uri care folosesc doar HTTP.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Shield className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">2. Activează un VPN</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                O rețea VPN criptează tot traficul de pe dispozitivul tău înainte de a părăsi placa de rețea, făcând interceptarea imposibilă pe Wi-Fi public.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Wifi className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">3. Evită Wi-Fi-ul Ne protejat</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Dezactivează conectarea automată la rețele Wi-Fi deschise și folosește datele mobile (4G/5G) când efectuezi tranzacții bancare.
              </p>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 flex items-center justify-between">
          <Link
            href="/cybersecurity/dns-http"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Lecția 2: DNS, TCP & HTTP</span>
          </Link>
          
          <Link
            href="/cybersecurity/phishing"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 transition-all shadow-md hover:scale-105"
          >
            <span>Următoarea Lecție: Phishing Attacks</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}