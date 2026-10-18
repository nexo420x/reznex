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



export default function LessonMitmPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  // Stare pentru simularea interactiva integrata
  const [mitmActive, setMitmActive] = useState(true);
  const [passwordInput, setPasswordInput] = useState("DEMO-ONLY");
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
              {tr("Lecția 3 • Atacuri cibernetice", "Lesson 3 • Cyberattacks")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("10 minute • ghid practic", "10-minute practical guide")}</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.06] px-2.5 py-0.5 rounded-full border border-zinc-200/80 dark:border-white/[0.08]">
              {tr("Interceptarea comunicațiilor", "Intercepted communications")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1]">
            {tr("Atacurile man-in-the-middle (MITM): cum pot fi interceptate datele", "Man-in-the-middle (MITM) attacks: how data can be intercepted")}
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs dark:text-zinc-100">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5 dark:text-zinc-100" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5 dark:text-zinc-100">{tr("Ce este un atac man-in-the-middle?", "What is a man-in-the-middle attack?")}</strong>
              {tr("Un atacator interceptează sau modifică comunicația dintre două părți care cred că schimbă date direct. Cât poate vedea depinde de criptare, validarea certificatelor și de aplicația folosită.", "An attacker intercepts or alters communication between two parties that believe they’re exchanging data directly. What the attacker can see depends on encryption, certificate validation, and the application.")}
            </div>
          </div>
        </div>

        {/* MOC 1: SIMULATOR VIZUAL INTERACTIV MITM */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
              <Terminal className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("1. Simulare interactivă a comunicației", "1. Interactive communication demo")}</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">{tr("Compară cele două scenarii", "Compare the two scenarios")}</span>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 sm:p-6 space-y-6 shadow-xl border border-zinc-800">
            {/* CONTROALE SIMULARE */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => { setMitmActive(!mitmActive); setPacketStatus("idle"); }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    mitmActive 
                      ? "bg-red-600 text-white"
                      : "bg-emerald-500 text-zinc-950"
                  }`}
                >
                  {mitmActive ? tr("Scenariu nesecurizat: ACTIV", "Insecure scenario: ON") : tr("Scenariu cu TLS: ACTIV", "TLS scenario: ON")}
                </button>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder={tr("Introdu doar text demonstrativ", "Enter demo text only")}
                  className="bg-zinc-900 border border-zinc-700 text-xs text-white px-3 py-1.5 rounded-lg focus:outline-none focus:border-[#facc15] w-full sm:w-48 font-mono"
                />
                <button
                  onClick={runSimulation}
                  className="bg-[#facc15] text-zinc-950 px-4 py-1.5 rounded-lg text-xs font-black hover:bg-yellow-400 transition-colors shrink-0"
                >
                  {tr("Simulează trimiterea", "Simulate sending")}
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
                <strong className="text-xs font-black text-white block">{tr("Dispozitivul tău", "Your device")}</strong>
                <span className="text-[10px] text-zinc-400 block font-mono">IP: 192.168.1.50</span>
              </div>

              {/* NODE 2: ATACATOR / PIPELINE */}
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2 relative z-10">
                {mitmActive ? (
                  <>
                    <div className="w-10 h-10 bg-red-500/20 border border-red-500/50 rounded-full flex items-center justify-center mx-auto text-red-400 animate-pulse">
                      <Eye className="h-5 w-5" />
                    </div>
                    <strong className="text-xs font-black text-red-400 block">{tr("Intermediar neautorizat (demo)", "Unauthorized intermediary (demo)")}</strong>
                    <span className="text-[10px] text-red-300/80 block font-mono">{tr("Conținut demonstrativ expus", "Demo content exposed")}</span>
                  </>
                ) : (
                  <>
                    <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                      <Lock className="h-5 w-5" />
                    </div>
                    <strong className="text-xs font-black text-emerald-400 block">{tr("Conexiune HTTPS/TLS", "HTTPS/TLS connection")}</strong>
                    <span className="text-[10px] text-emerald-300/80 block font-mono">{tr("Conținut criptat în tranzit", "Content encrypted in transit")}</span>
                  </>
                )}
              </div>

              {/* NODE 3: SERVER */}
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2 relative z-10">
                <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/30 rounded-full flex items-center justify-center mx-auto text-purple-400">
                  <Server className="h-5 w-5" />
                </div>
                <strong className="text-xs font-black text-white block">{tr("Serverul serviciului", "Service server")}</strong>
                <span className="text-[10px] text-zinc-400 block font-mono">IP: 104.22.11.4</span>
              </div>
            </div>

            {/* STATUS CONTEXTUAL PACHET */}
            <div className="bg-zinc-900/80 border border-zinc-800 p-4 rounded-xl font-mono text-xs">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1 dark:text-zinc-400">{tr("Jurnal de simulare", "Simulation log")}</div>
              {packetStatus === "idle" && (
                <span className="text-zinc-400">{tr("Apasă pe „Simulează trimiterea” pentru a vedea exemplul.", "Select “Simulate sending” to view the example.")}</span>
              )}
              {packetStatus === "sending" && (
                <span className="text-[#facc15] animate-pulse">{tr("Se simulează transferul...", "Simulating the transfer...")}</span>
              )}
              {packetStatus === "intercepted" && (
                <div className="space-y-1 text-red-400">
                  <p className="font-bold">{tr("DEMO: intermediarul poate vedea textul de test", "DEMO: an intermediary can see the test text")}</p>
                  <p className="text-zinc-300 text-[11px]">{tr("Text demonstrativ:", "Demo text:")} <code className="bg-red-950 text-red-200 px-1.5 py-0.5 rounded border border-red-800">{passwordInput}</code></p>
                </div>
              )}
              {packetStatus === "delivered" && (
                <div className="space-y-1 text-emerald-400">
                  <p className="font-bold">{tr("DEMO: TLS protejează conținutul în tranzit", "DEMO: TLS protects content in transit")}</p>
                  <p className="text-zinc-300 text-[11px]">{tr("TLS nu garantează că dispozitivul sau serverul sunt lipsite de riscuri.", "TLS does not guarantee that the device or server is risk-free.")}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOC 2: DICȚIONARUL TEHNICILOR DE ATAC MITM */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("2. Cum poate fi interceptată comunicația?", "2. How can communication be intercepted?")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Există mai multe scenarii de interceptare. Descrierile următoare sunt generale și se concentrează pe recunoaștere și prevenție.", "Interception can happen in several ways. The following high-level descriptions focus on awareness and prevention.")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">ARP Spoofing</span>
                <span className="text-[10px] font-mono text-zinc-400">{tr("Rețea locală", "Local network")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Un atacator conectat la aceeași rețea poate încerca să manipuleze rezolvarea adreselor locale pentru a devia traficul. Protecțiile sistemului și ale rețelei pot reduce riscul.", "An attacker on the same network may try to manipulate local address resolution to divert traffic. Network and system protections can reduce the risk.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">Rogue Access Point (Evil Twin)</span>
                <span className="text-[10px] font-mono text-zinc-400">{tr("Punct de acces fals", "Fake access point")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Un hotspot cu un nume înșelător poate imita o rețea publică. Conectează-te la rețeaua confirmată de personal și evită paginile de autentificare neașteptate.", "A hotspot with a misleading name may imitate a public network. Use the network confirmed by staff and be wary of unexpected sign-in pages.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">DNS Spoofing / Poisoning</span>
                <span className="text-[10px] font-mono text-zinc-400">{tr("Manipularea DNS", "DNS manipulation")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Manipularea DNS poate direcționa un domeniu către o adresă greșită. Verifică domeniul și respectă avertismentele browserului.", "DNS manipulation can point a domain to the wrong address. Check the domain and heed browser warnings.")}
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-2">
                <span className="text-xs font-black text-zinc-950 dark:text-white">SSL / TLS Stripping</span>
                <span className="text-[10px] font-mono text-zinc-400">{tr("Încercare de downgrade HTTPS → HTTP", "HTTPS-to-HTTP downgrade attempt")}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                {tr("Un atac de downgrade încearcă să slăbească protecția conexiunii. HTTPS și HSTS pot preveni anumite scenarii, dar nu ignora niciodată avertismentele browserului.", "A downgrade attack tries to weaken connection security. HTTPS and HSTS can prevent some scenarios, but never ignore browser warnings.")}
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: ANATOMIA UNUI ATAC REAL PAS CU PAS */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <Layers className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("3. Cum poate evolua un incident MITM", "3. How a MITM incident can unfold")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("La nivel general, un incident poate implica accesul la o rețea, redirecționarea comunicației și încercarea de a exploata o conexiune nesigură. Pașii tehnici de interceptare nu sunt incluși.", "At a high level, an incident may involve access to a network, diverted communication, and an attempt to exploit an insecure connection. Operational interception steps are not included.")}
          </p>

          <div className="rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] p-5 shadow-2xs space-y-3">
            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3 dark:border-white/10">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">1</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("Acces la rețea", "Network access")}</strong>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("Un actor rău intenționat poate avea acces la aceeași rețea publică sau la o infrastructură compromisă.", "A malicious actor may have access to the same public network or compromised infrastructure.")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3 dark:border-white/10">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">2</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 dark:text-white block">{tr("Redirecționarea comunicației", "Communication redirection")}</strong>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("În anumite condiții, comunicația poate fi redirecționată printr-un intermediar neautorizat.", "Under some conditions, communication may be redirected through an unauthorized intermediary.")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-b border-zinc-100 pb-3 dark:border-white/10">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">3</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 dark:text-white block">Expunerea datelor</strong>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("Datele pot fi expuse dacă serviciul folosește o conexiune nesigură sau dacă utilizatorul ignoră un avertisment de securitate.", "Data may be exposed if a service uses an insecure connection or a user ignores a security warning.")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-xs font-black shrink-0">4</span>
              <div>
                <strong className="text-xs font-black text-zinc-950 dark:text-white block">Comunicare prin intermediar</strong>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold leading-relaxed">
                  {tr("Un intermediar poate încerca să păstreze sesiunea activă pentru ca schimbul să pară normal.", "An intermediary may try to keep the session working so the exchange appears normal.")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MOC 4: CUM TE APERI DE ATACURILE MITM */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
            <h2>{tr("4. Cum reduci riscul atacurilor MITM", "4. How to reduce the risk of MITM attacks")}</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {tr("Nicio măsură nu elimină orice risc, dar aceste obiceiuri pot îmbunătăți protecția comunicațiilor:", "No single measure removes every risk, but these habits can improve communication security:")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Lock className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr("1. Verifică HTTPS", "1. Check for HTTPS")}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Folosește conexiuni HTTPS și nu ignora avertismentele certificatului. Pictograma lacătului nu dovedește că site-ul este legitim; verifică și domeniul.", "Use HTTPS and don’t ignore certificate warnings. A lock icon doesn’t prove a site is legitimate; check the domain too.")}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Shield className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr("2. Alege cu grijă un VPN", "2. Choose a VPN carefully")}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Un VPN poate proteja traficul dintre dispozitivul tău și furnizorul VPN, dar nu face interceptarea imposibilă și nu înlocuiește HTTPS. Alege un furnizor de încredere.", "A VPN can protect traffic between your device and the VPN provider, but it doesn’t make interception impossible or replace HTTPS. Choose a provider you trust.")}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <Wifi className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">{tr("3. Folosește rețele Wi-Fi cu atenție", "3. Use public Wi-Fi carefully")}</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                {tr("Dezactivează conectarea automată la rețele necunoscute. Pentru operațiuni sensibile, folosește o rețea de încredere și aplicația oficială a serviciului.", "Turn off auto-joining unknown networks. For sensitive tasks, use a trusted connection and the service’s official app.")}
              </p>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 dark:border-white/[0.08] flex items-center justify-between">
          <Link
            href="/cybersecurity/dns-http"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{tr("Lecția 2: DNS, TCP și HTTP", "Lesson 2: DNS, TCP, and HTTP")}</span>
          </Link>
          
          <Link
            href="/cybersecurity/phishing"
            className="inline-flex items-center gap-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-md hover:scale-105"
          >
            <span>{tr("Lecția următoare: phishing", "Next lesson: phishing")}</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
