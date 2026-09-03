"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Home,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Smartphone,
  Cpu,
  Zap,
  Lightbulb,
  ShieldCheck,
  ChevronRight,
  Flame,
  Coffee,
  Sun,
  Moon,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații Smooth ─────────────────────────────────────────────────────────

const fadeInScale: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

const staggerList: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function IntroducereSmartHomeLesson() {
  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}
    >
      {/* Background Subtle Accent */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#facc15]/10 blur-[140px] rounded-full" />
      </div>

      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        
        {/* NAVIGARE ÎNAPOI */}
        <motion.div initial="hidden" animate="visible" variants={fadeInScale} className="mb-6">
          <Link
            href="/smarthome"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors bg-white/80 border border-zinc-200/80 px-3.5 py-2 rounded-full shadow-xs"
          >
            <ArrowLeft size={14} />
            <span>Înapoi la toate ghidurile</span>
          </Link>
        </motion.div>

        {/* HERO HEADER LECȚIE */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={fadeInScale}
          className="space-y-4 mb-10"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-950 text-white px-3 py-1 rounded-full flex items-center gap-1.5">
              <Home size={12} className="text-[#facc15]" />
              Lecția 01 • Concepte De Bază
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> 5 minute de citit
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.1]">
            Ce înseamnă cu adevărat o casă inteligentă?
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed max-w-2xl">
            Să demontăm cel mai mare mit: o casă inteligentă nu înseamnă să umpli telefonul de aplicații și să apeși pe ecran ca să aprinzi becul.
          </p>
        </motion.header>

        {/* ANALOGIA DE BAZĂ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mb-12 rounded-3xl bg-amber-500/10 border border-amber-500/20 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#facc15] text-black rounded-2xl shrink-0 hidden sm:block">
              <Sparkles size={24} />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-900">
                Marea Diferență pe Scurt
              </span>
              <p className="text-sm sm:text-base font-extrabold text-zinc-900 leading-snug">
                "O casă comandată din telefon este doar o casă cu o telecomandă mai scumpă. O casă inteligentă este casa care ia decizii mici în locul tău, fără să-i ceri asta de fiecare dată."
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONȚINUT PRINCIPAL */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerList}
          className="space-y-10 text-zinc-800 text-sm sm:text-base leading-relaxed"
        >
          {/* SECTIUNEA 1 */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Smartphone className="text-zinc-400 stroke-[2.5]" size={22} />
              Nivelul 1: Telecomanda de pe ecran (Ce crede toată lumea)
            </h2>
            <p className="font-medium text-zinc-600">
              Majoritatea oamenilor cumpără o priză sau un bec smart, își instalează o aplicație și se bucură că pot opri lumina din pat. Este util? Cu siguranță. Dar este inteligent? Nu tocmai.
            </p>

            <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-red-500 uppercase tracking-wider">
                <AlertCircle size={14} /> Scenariul Clasificat "Doar Control Distant":
              </div>
              <p className="text-xs sm:text-sm font-semibold text-zinc-700">
                Te pui în pat, scoți telefonul, deblochezi ecranul, cauți aplicația, aștepți să se conecteze și apeși butonul de "OFF". În timpul ăsta, era de zece ori mai rapid să te ridici și să apeși pe întrerupătorul de pe perete.
              </p>
            </div>
          </div>

          {/* SECTIUNEA 2 - COMPARATIE VIZUALA */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Cpu className="text-zinc-400 stroke-[2.5]" size={22} />
              Nivelul 2: Automatizarea Reala (Magia din fundal)
            </h2>
            <p className="font-medium text-zinc-600">
              O casă cu adevărat inteligentă funcționează pe bază de <strong>Triggere (Declanșatori)</strong> și <strong>Acțiuni</strong>. Nu mai folosești telefonul ca telecomandă, ci îl folosești doar pentru a seta regulile jocului.
            </p>

            {/* TABEL COMPARATIV VIZUAL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* O casă obișnuită */}
              <div className="p-5 rounded-3xl bg-zinc-100 border border-zinc-200/80 space-y-3">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-500">
                  Casa Cumpărată din Magazin
                </span>
                <ul className="space-y-2 text-xs font-semibold text-zinc-700">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                    Bani cheltuiți pe becuri smart individuale.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                    5 aplicații diferite instalate pe telefon.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                    Dacă pică internetul, nu mai funcționează nimic.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                    Trebuie să le spui tu ce să facă mereu.
                  </li>
                </ul>
              </div>

              {/* Casa Automatizată */}
              <div className="p-5 rounded-3xl bg-zinc-950 text-white space-y-3 shadow-md border border-zinc-800">
                <span className="text-xs font-black uppercase tracking-wider text-[#facc15]">
                  Casa Reznex Smart
                </span>
                <ul className="space-y-2 text-xs font-semibold text-zinc-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#facc15]" />
                    Senzori discreți care lucrează în echipă.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#facc15]" />
                    O singură interfață centralizată.
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#facc15]" />
                    Execuție locală (funcționează și fără internet).
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#facc15]" />
                    Casa reacționează singură la rutina ta.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* EXEMPLE DIN VIAȚA REALĂ */}
          <div className="space-y-4 pt-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight">
              Cum arată o zi într-o casă inteligentă?
            </h2>

            <div className="space-y-3">
              {/* Dimineata */}
              <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs flex items-start gap-3">
                <div className="p-2 rounded-xl bg-amber-100 text-amber-700 shrink-0">
                  <Sun size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-zinc-950 uppercase tracking-wider">Ora 07:00 • Dimineața</h4>
                  <p className="text-xs sm:text-sm font-medium text-zinc-600 mt-1">
                    Jaluzelele se ridică lent la 30% pentru a lăsa lumina naturală să te trezească. Căldura în baie crește automat cu 2 grade, iar espressorul începe să se preîncălzească.
                  </p>
                </div>
              </div>

              {/* Plecatul de acasa */}
              <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs flex items-start gap-3">
                <div className="p-2 rounded-xl bg-blue-100 text-blue-700 shrink-0">
                  <Zap size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-zinc-950 uppercase tracking-wider">Ora 08:30 • Plecarea</h4>
                  <p className="text-xs sm:text-sm font-medium text-zinc-600 mt-1">
                    Ai închis ușa. Telefonul tău părăsește raza casei (Geofencing). Casa stinge toate luminile uitate aprinse, oprește fierul de călcat din priză și trece termostatul pe modul 'Eco'.
                  </p>
                </div>
              </div>

              {/* Seara */}
              <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs flex items-start gap-3">
                <div className="p-2 rounded-xl bg-purple-100 text-purple-700 shrink-0">
                  <Moon size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-zinc-950 uppercase tracking-wider">Ora 23:00 • Noaptea</h4>
                  <p className="text-xs sm:text-sm font-medium text-zinc-600 mt-1">
                    Te trezești să iei un pahar cu apă. Senzorul de mișcare detectează că te-ai ridicat din pat și aprinde banda LED de sub pat la o intensitate de doar 5%, suficient cât să vezi fără să te orbească.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CE AI NEVOIE PENTRU A ÎNCEPE */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white space-y-4 border border-zinc-800">
            <h3 className="text-lg font-black text-[#facc15] flex items-center gap-2">
              <ShieldCheck size={20} />
              Regula de Aur Reznex
            </h3>
            <p className="text-xs sm:text-sm font-medium text-zinc-300 leading-relaxed">
              Nu trebuie să cheltuiești mii de euro de la început. O casă inteligentă se construiește cărămidă cu cărămidă. Începe rezolvând o singură problemă enervantă din viața ta de zi cu zi (de exemplu: uși uitate deschise, căldură risipită sau lumini uitate aprinse).
            </p>
          </div>

        </motion.article>

        {/* BOTTOM NAVIGATION (NEXT LESSON) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="text-center sm:text-left">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Lecția Următoare</span>
            <h4 className="text-sm font-extrabold text-zinc-950">Wi-Fi, Zigbee sau Matter: Cum alegi?</h4>
          </div>

          <Link
            href="/smarthome/wifi-zigbee"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>Treci la Lecția 02</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}