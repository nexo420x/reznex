"use client";

import React from "react";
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
  Router,
  Cpu,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Zap,
  ArrowRight,
  Wifi,
  Key,
  Layers,
  Activity,
  Server,
  Lock,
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

export default function LessonWifiPage() {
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
            <span className="text-[10px] font-black uppercase tracking-widest bg-zinc-950 text-white px-3 py-1 rounded-full">
              Lecția 1 • Rețele
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>6 min citire schematică</span>
            </div>
            <span className="text-[10px] font-extrabold text-zinc-600 bg-zinc-100 px-2.5 py-0.5 rounded-full border border-zinc-200/80">
              Ghid Complet & Explicații Tehnice
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
            Cum funcționează Wi-Fi-ul?
          </h1>

          {/* CONCEPTUL CENTRAL */}
          <div className="rounded-2xl bg-[#facc15]/20 border border-[#facc15]/60 p-4 text-xs sm:text-sm font-semibold text-zinc-950 flex items-start gap-3 shadow-2xs">
            <Sparkles className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5" />
            <div>
              <strong className="font-black text-zinc-950 block mb-0.5">Ce este de fapt un router?</strong>
              Routerul este un calculator specializat care funcționează ca un dispecer radio. El traduce semnalele electrice din cablul de internet în unde electromagnetice invizibile și coordonează traficul de date pentru toate dispozitivele conectate.
            </div>
          </div>
        </div>

        {/* MOC 1: FRECVENȚELE RADIO ȘI CANALELE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Radio className="h-5 w-5 text-zinc-900" />
            <h2>1. Frecvențele Radio: Mediul de Transport</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Semnalul Wi-Fi este o undă radio de înaltă frecvență care transportă date binare prin aer. Frecvențele folosite sunt reglementate strict la nivel mondial pentru a evita interferențele cu comunicațiile militare sau aviatice.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white border border-zinc-200 p-5 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-zinc-950 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-950" />
                  Banda 2.4 GHz
                </span>
                <span className="text-[10px] font-mono font-bold text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-md">11 Canale</span>
              </div>
              <p className="text-xs font-semibold text-zinc-600 leading-relaxed">
                Utilizează unde radio lungi care pot pătrunde ușor prin ziduri de beton și obstacole solide. Oferă o rază mare de acoperire, dar este predispusă la aglomerare din cauza altor aparate de uz casnic precum cuptoarele cu microunde.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 p-5 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-zinc-950 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#facc15]" />
                  Banda 5 GHz
                </span>
                <span className="text-[10px] font-mono font-bold text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-md">Viteză Mare</span>
              </div>
              <p className="text-xs font-semibold text-zinc-600 leading-relaxed">
                Utilizează unde radio scurte capabile să transmită un volum uriaș de date la latență minimă. Este ideală pentru streaming și jocuri online, însă undele sunt atenuate masiv la trecerea prin primul perete.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 2: DICCIONARUL DE IDENTIFICATORI HARDWARE SI SOFTWARE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Layers className="h-5 w-5 text-zinc-900" />
            <h2>2. Arhitectura de Identificare (SSID, MAC, IP, DHCP)</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Comunicația într-o rețea fără fir necesită reguli clare de adresare. Fără acești patru piloni, pachetele de date trimise către telefonul tău ar ajunge din greșeală pe televizor sau pe laptopul vecinului.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">SSID</span>
                <span className="text-[10px] font-mono text-zinc-400">Service Set Identifier</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Numele public al rețelei transmise de router în aer. Este eticheta pe care o selectezi pe ecranul dispozitivului când introduci parola.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">Adresa MAC</span>
                <span className="text-[10px] font-mono text-zinc-400">Media Access Control</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Amprenta fizică unică a plăcii de rețea, înscrisă direct pe cip din fabrică. Formatul ei este compus din șase perechi de caractere hexazecimale.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">Adresa IP Privat</span>
                <span className="text-[10px] font-mono text-zinc-400">Internet Protocol</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Coordonata logică temporară atribuită dispozitivului tău în interiorul rețelei locale, utilizată pentru a direcționa datele la destinația corectă.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-2">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-[#facc15]">Protocolul DHCP</span>
                <span className="text-[10px] font-mono text-zinc-400">Dynamic Host Config</span>
              </div>
              <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
                Serviciul automat din router care alocă adrese IP dinamice fiecărui dispozitiv nou conectat, eliminând configurările manuale de rețea.
              </p>
            </div>
          </div>
        </div>

        {/* MOC 3: ANATOMIA UNUI PACHET DE DATE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Activity className="h-5 w-5 text-zinc-900" />
            <h2>3. Traseul unui Pachet de Date (De la Click la Server)</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Orice informație trimisă prin Wi-Fi este fragmentată în bucăți mici numite pachete de date. Fiecare pachet conține informația propriu-zisă alături de un antet cu date de navigare.
          </p>

          <div className="rounded-2xl bg-white border border-zinc-200 p-5 shadow-2xs space-y-4">
            
            {/* SCHEMA PAS CU PAS */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-xs font-bold">
              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl">
                <span className="text-[10px] font-black text-zinc-400 block mb-1">PASUL 1</span>
                <span>Generare Cerere</span>
              </div>
              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl">
                <span className="text-[10px] font-black text-zinc-400 block mb-1">PASUL 2</span>
                <span>Modulație Radio</span>
              </div>
              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl">
                <span className="text-[10px] font-black text-zinc-400 block mb-1">PASUL 3</span>
                <span>Decodare Router</span>
              </div>
              <div className="bg-zinc-50 border border-zinc-200/80 p-3 rounded-xl">
                <span className="text-[10px] font-black text-zinc-400 block mb-1">PASUL 4</span>
                <span>Tranzit Fibră</span>
              </div>
            </div>

            <div className="bg-zinc-950 text-white p-4 rounded-xl font-mono text-[11px] space-y-1.5 border border-zinc-800">
              <div className="text-[#facc15] font-black uppercase text-[9px] tracking-wider mb-1">ANATOMIA PACHETULUI DE DATE (HEADER + PAYLOAD):</div>
              <div>[ MAC Sursă: AA:BB:CC:11:22:33 ] ➔ [ MAC Destinație: Router ]</div>
              <div>[ IP Sursă: 192.168.1.105 ] ➔ [ IP Destinație Server Web: 142.250.180.206 ]</div>
              <div className="text-zinc-400 text-[10px] pt-1 border-t border-zinc-800">Payload: Conținut Criptat SSL/TLS (HTTPS)</div>
            </div>
          </div>
        </div>

        {/* MOC 4: HARDWARE-UL ESP32 ȘI ATACURILE RADIO */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-950 font-black text-lg">
            <Cpu className="h-5 w-5 text-zinc-900" />
            <h2>4. Vulnerabilitatea Undelor Radio și Modulul ESP32</h2>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-600 leading-relaxed">
            Deoarece undele radio se propaga liber prin aer, orice dispozitiv dotat cu o antenă potrivită poate intercepta traficul radio din jur. Microcontrollerul ESP32 este un cip accesibil folosit des în teste de securitate pentru analiza cadrelor de rețea.
          </p>

          <div className="rounded-2xl bg-zinc-950 text-white p-5 space-y-4 shadow-md border border-zinc-800">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-[#facc15]" />
                <span className="text-xs font-black uppercase tracking-wider text-white">Cum funcționează atacul de deconectare (Deauth Attack)</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 px-2 py-1 rounded">Hardware ESP32</span>
            </div>

            <p className="text-xs text-zinc-300 font-semibold leading-relaxed">
              Standardul Wi-Fi include cadre speciale de administrare necriptate care permit routerului să deconecteze un dispozitiv când semnalul este slab. Un cip ESP32 poate fi programat să genereze pachete radio contrafăcute care imită adresa MAC a routerului tău, determinând dispozitivele din casă să se deconecteze instantaneu fără ca atacatorul să cunoască parola rețelei.
            </p>
          </div>
        </div>

        {/* MOC 5: GHID COMPACT DE SECURIZARE */}
        <div className="rounded-2xl bg-white border border-zinc-200 p-6 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-black text-zinc-950 uppercase tracking-wider">
            <Lock className="h-4 w-4 text-zinc-950" />
            Măsuri Esențiale de Protecție a Rețelei
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1">
              <strong className="text-xs font-black text-zinc-950 block">Standardul WPA3</strong>
              <p className="text-[11px] font-semibold text-zinc-600">
                Folosește cel mai nou protocol de criptare a datelor radio pentru a preveni interceptarea parolelor.
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1">
              <strong className="text-xs font-black text-zinc-950 block">Dezactivare WPS</strong>
              <p className="text-[11px] font-semibold text-zinc-600">
                Oprește funcția Wi-Fi Protected Setup pentru a elimina vulnerabilitățile la atacurile de tip brute-force.
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-200/80 p-3.5 rounded-xl space-y-1">
              <strong className="text-xs font-black text-zinc-950 block">Izolare Guest</strong>
              <p className="text-[11px] font-semibold text-zinc-600">
                Creează o rețea separată pentru vizitatori sau aparate smart pentru a-ți proteja dispozitivele principale.
              </p>
            </div>
          </div>
        </div>

        {/* BARA DE NAVIGARE LECȚIE URMĂTOARE */}
        <div className="pt-6 border-t border-zinc-200/80 flex items-center justify-between">
          <span className="text-xs font-extrabold text-zinc-400">Lecția 1 din 9</span>
          
          <Link
            href="/cybersecurity/dns-http"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white px-5 py-3 rounded-full text-xs font-black hover:bg-zinc-800 transition-all shadow-md hover:scale-105"
          >
            <span>Următoarea Lecție: DNS & HTTP</span>
            <ChevronRight className="h-4 w-4 text-[#facc15]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}