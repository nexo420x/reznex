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
  Wifi,
  ShieldCheck,
  Clock,
  Sparkles,
  ChevronRight,
  Radio,
  Cpu,
  HelpCircle,
  ShieldAlert,
  Terminal,
  Layers,
  Activity,
  AlertTriangle,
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

export default function LessonDeauthPage() {
  const [attackSimActive, setAttackSimActive] = useState(false);
  const [pmfProtected, setPmfProtected] = useState(false);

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
              Lecția 6 • Securitate Wireless
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>10 min analiză de protocol</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200/80">
              Vulnerabilități 802.11 Management Frames
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
            Atacul de Deautentificare Wi-Fi: Cum funcționează și cum te aperi
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5">Ce este un atac de Deautentificare (Deauth)?</strong>
              Atacul de deautentificare nu este un jammer de semnal radio, ci un atac de tip Denial of Service la nivel de protocol Wi-Fi. Atacatorul falsifică adresa MAC a routerului și trimite un pachet oficial de deconectare către dispozitivul tău. Deoarece cadrele vechi de management 802.11 nu sunt criptate, dispozitivul crede că comanda vine de la router și se deconectează instant.
            </div>
          </div>
        </div>

        {/* MOC 1: SIMULATOR VIZUAL INTERACTIV PROTOCOL DEAUTH */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
              <Activity className="h-5 w-5 text-zinc-900" />
              <h2>1. Simulator de Interceptare și Injectare de Cadre 802.11</h2>
            </div>
            <span className="text-xs font-bold text-zinc-400">Test de stări în rețea</span>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 sm:p-6 space-y-6 shadow-xl border border-zinc-800">
            {/* CONTROALE SIMULATOR */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setAttackSimActive(!attackSimActive)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    attackSimActive
                      ? "bg-red-600 text-white animate-pulse"
                      : "bg-zinc-800 text-zinc-300 hover:text-white"
                  }`}
                >
                  {attackSimActive ? "Injectare Pachete: ACTIVĂ" : "Simulează Injectare Frame Deauth"}
                </button>

                <button
                  onClick={() => setPmfProtected(!pmfProtected)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                    pmfProtected
                      ? "bg-emerald-500 text-zinc-950"
                      : "bg-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  {pmfProtected ? "Protecție 802.11w (PMF): ACTIVATĂ" : "Activează Scutul 802.11w (PMF)"}
                </button>
              </div>
            </div>

            {/* FLUXUL DE PACHETE */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center items-center">
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2">
                <Cpu className="h-6 w-6 text-[#facc15] mx-auto" />
                <strong className="text-xs font-black text-white block">Dispozitiv Atacator (ESP32)</strong>
                <span className="text-[10px] text-zinc-400 font-mono block">MAC Spoofed: Router BSSID</span>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-2">
                <Radio className={`h-6 w-6 mx-auto ${attackSimActive ? "text-red-500 animate-ping" : "text-zinc-600"}`} />
                <strong className="text-xs font-black text-white block">Cadru 802.11 Management</strong>
                <span className="text-[10px] text-zinc-400 font-mono block">Reason Code: 7 (Class 3 Error)</span>
              </div>

              <div className={`bg-zinc-900 border p-4 rounded-xl space-y-2 transition-all ${
                attackSimActive && !pmfProtected ? "border-red-600 bg-red-950/20" : "border-zinc-800"
              }`}>
                <Wifi className={`h-6 w-6 mx-auto ${
                  attackSimActive && !pmfProtected ? "text-red-500" : "text-emerald-400"
                }`} />
                <strong className="text-xs font-black text-white block">Telefon / Laptop Țintă</strong>
                <span className={`text-[10px] font-mono font-bold block ${
                  attackSimActive && !pmfProtected ? "text-red-400" : "text-emerald-400"
                }`}>
                  {attackSimActive && !pmfProtected ? "DECONECTAT DE LA WI-FI" : "CONECTAT (CONEXIUNE STABILĂ)"}
                </span>
              </div>
            </div>

            {/* JURNAL TEHNIC */}
            <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl font-mono text-xs">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Jurnal Trafic Rețea</div>
              {!attackSimActive && (
                <span className="text-zinc-400">Canalul 6 este curat. Se transmit pachete standard de date WPA2/WPA3.</span>
              )}
              {attackSimActive && !pmfProtected && (
                <div className="text-red-400 space-y-1">
                  <p className="font-bold">DEAUTHENTICATION DETECTED: Dispozitivul a acceptat cadrul falsificat!</p>
                  <p className="text-zinc-400 text-[11px]">Deoarece rețeaua folosește WPA2 simplu fără PMF, cadrele de deautentificare nu sunt verificate criptografic.</p>
                </div>
              )}
              {attackSimActive && pmfProtected && (
                <div className="text-emerald-400 space-y-1">
                  <p className="font-bold">ATTACK BLOCKED: Cadrul fals a fost respins de client!</p>
                  <p className="text-zinc-300 text-[11px]">Datorită standardului 802.11w (PMF), clientul a verificat semnatura criptografică și a ignorat pachetul neautorizat.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOC 2: DE CE ESTE POSIBIL ATACUL? (EXPLICAȚIA MECANISMULUI) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <HelpCircle className="h-5 w-5 text-zinc-900" />
            <h2>2. Viciul de Proiectare din Protocolul IEEE 802.11</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Spre deosebire de datele utile (Web, Video) care sunt criptate cu parola Wi-Fi, cadrele de administrare ale rețelei au fost concepute inițial să fie citite direct de orice dispozitiv:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <Layers className="h-4 w-4 text-zinc-900" />
                <span className="text-xs font-black text-zinc-950">Cadre Necriptate</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                În standardele vechi (802.11a/b/g/n), pachetele de tip Beacon, Association și Deauthentication sunt trimise în text clar (unencrypted) prin aer.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-4 space-y-2 shadow-2xs">
              <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                <Terminal className="h-4 w-4 text-zinc-900" />
                <span className="text-xs font-black text-zinc-950">Lipsa Verificării Identității</span>
              </div>
              <p className="text-xs text-zinc-600 font-semibold leading-relaxed">
                Routerul nu semnează digital aceste mesaje. Oricine poate trimite un pachet spunând "Sunt routerul X, te deconectez" și dispozitivul țintă va executa comanda fără ezitare.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: HARDWARE-UL FOLOSIT PENTRU AUDIT WIRELESS */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Cpu className="h-5 w-5 text-zinc-900" />
            <h2>3. Dispozitive Hardware Capabile de Injectare de Pachete</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Pentru a putea trimite pachete brute în aer, hardware-ul Wi-Fi trebuie să suporte Modul Monitor și Injectarea de Cadre (Packet Injection):
          </p>

          <div className="rounded-2xl bg-white border border-zinc-200 p-5 shadow-2xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-bold">
              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">MICROCONTROLER</span>
                <span className="block text-zinc-950">Microcontrollere ESP32 / ESP8266</span>
                <p className="text-[10px] text-zinc-500 font-medium">Cipuri ieftine folosite în proiecte IoT care, prin setări specifice în SDK, pot intra în mod promiscuu și pot genera pachete brute pe frecvența de 2.4 GHz.</p>
              </div>

              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">ADAPTOR USB</span>
                <span className="block text-zinc-950">Plăci Rețea USB (Atheros / Realtek)</span>
                <p className="text-[10px] text-zinc-500 font-medium">Plăci Wi-Fi speciale folosite pe sisteme de operare Linux (ex: Kali Linux) împreună cu suita Aircrack-ng pentru audit de securitate.</p>
              </div>

              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-zinc-400 block">PLATFORMĂ AUDIT</span>
                <span className="block text-zinc-950">Wi-Fi Deauther & Flipper Zero</span>
                <p className="text-[10px] text-zinc-500 font-medium">Echipamente portabile folosite de experții în securitate cibernetică pentru a testa rezistența rețelelor corporative la atacuri DoS.</p>
              </div>
            </div>
          </div>
        </div>

        {/* MOC 4: CUM TE APERI (802.11w PMF SI WPA3) */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <ShieldCheck className="h-5 w-5 text-zinc-900" />
            <h2>4. Soluția Definitivă: Protected Management Frames (802.11w)</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Metodele de protecție eficiente elimină vulnerabilitatea la nivel de protocol:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <ShieldCheck className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">Activați PMF (802.11w) pe Router</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Protecția cadrelor de administrare adaugă o semnătură criptografică fiecărui pachet de deconectare. Dacă pachetul nu este semnat cu cheia privată a routerului, dispozitivele îl ignoră complet.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                <ShieldAlert className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black text-white">Treceți la Standardul WPA3</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Standardul modern WPA3 obligă prin specificație tehnică activarea protecției PMF. O rețea configurată pe WPA3 este complet imună la atacurile clasice de deautentificare.
              </p>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200/80 text-amber-950 p-4 rounded-xl text-xs font-semibold flex items-start gap-3 shadow-2xs">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Notă de Securitate:</strong> Rularea atacurilor de deautentificare pe rețele care nu vă aparțin sau fără acordul explicit al proprietarului constituie infracțiune și se pedepsește conform legii privind accesul neautorizat la sisteme informatice.
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 flex items-center justify-between">
          <Link
            href="/cybersecurity/ddos"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Lecția 5: Atacul DDoS</span>
          </Link>

          <Link
            href="/cybersecurity/badusb"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 transition-all shadow-md hover:scale-105"
          >
            <span>Următoarea Lecție: BadUSB</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}