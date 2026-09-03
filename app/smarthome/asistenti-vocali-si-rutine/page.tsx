"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import {
  Mic,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  Volume2,
  MapPin,
  Sliders,
  Zap,
  ChevronRight,
  HelpCircle as QuestionIcon,
  Wrench,
  Smartphone,
  Layers,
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
    transition: { staggerChildren: 0.08 },
  },
};

export default function AsistentiVocaliSiRutineLesson() {
  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}
    >
      {/* Background Accent */}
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
              <Mic size={12} className="text-[#facc15]" />
              Confort & Ambianță
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> 5 minute de citit
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-800 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
              Nivel: Începător
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.1]">
            Control prin Voce cu Alexa, Google & Siri
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 leading-relaxed max-w-2xl">
            Află cum să legi toate dispozitivele smart într-o singură interfață vocală și cum să configurezi rutine automate declanșate prin comenzi simple sau prin locația ta GPS.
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
                Lecția într-o singură frază
              </span>
              <p className="text-sm sm:text-base font-extrabold text-zinc-900 leading-snug">
                "O singură frază precum 'Noapte Bună' stinge toate luminile și încuie ușile simultan."
              </p>
            </div>
          </div>
        </motion.div>

        {/* CE ÎNVEȚI DIN ASTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mb-12 rounded-3xl bg-zinc-950 text-white p-6 sm:p-8 shadow-xl border border-zinc-800"
        >
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#facc15] mb-2">
            <Wrench size={16} /> Ce înveți din asta:
          </div>
          <p className="text-sm sm:text-base font-bold text-zinc-200 leading-relaxed">
            Creezi scenarii complexe bazate pe comenzi vocale sau pe locația telefonului tău (Geofencing).
          </p>
        </motion.div>

        {/* CONȚINUT PRINCIPAL DETALIAT */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerList}
          className="space-y-12 text-zinc-800 text-sm sm:text-base leading-relaxed"
        >
          
          {/* SECTIUNEA 1: CEI 3 MARI ASISTENȚI */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Volume2 className="text-amber-500 stroke-[2.5]" size={22} />
              1. Alege Asistentul Vocal Potrivit
            </h2>
            <p className="font-medium text-zinc-600">
              Asistenții vocali acționează ca un strat de control peste toate accesoriile inteligente. Deși îndeplinesc roluri similare, fiecare excelează în domenii diferite.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-1.5">
                <span className="text-xs font-black uppercase text-blue-600 flex items-center gap-1">
                  <Mic size={14} /> Amazon Alexa
                </span>
                <p className="text-xs text-zinc-600 font-medium">
                  Cea mai largă compatibilitate cu gadgeturi ieftine și cel mai avansat motor de rutine de pe piață.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-1.5">
                <span className="text-xs font-black uppercase text-emerald-600 flex items-center gap-1">
                  <Smartphone size={14} /> Google Assistant
                </span>
                <p className="text-xs text-zinc-600 font-medium">
                  Excelente abilități de căutare web și integrare nativă impecabilă cu telefoanele Android și Chromecast.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-1.5">
                <span className="text-xs font-black uppercase text-purple-600 flex items-center gap-1">
                  <Layers size={14} /> Apple Siri / HomeKit
                </span>
                <p className="text-xs text-zinc-600 font-medium">
                  Acent puternic pe confidențialitate și procesare locală pe HomePod, fiind alegerea ideală pentru utilizatorii iOS.
                </p>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 2: SCENARII ȘI RUTINE MULTI-DISPOZITIV */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <Sliders className="text-emerald-600 stroke-[2.5]" size={22} />
              2. Rutine Vocale: Un Singur Cuvânt, Acțiuni Multiple
            </h2>
            <p className="font-medium text-zinc-600">
              Punctul forte al asistenților nu este aprinderea unui singur bec, ci executarea unei succesiuni de comenzi printr-o singură frază cheie.
            </p>

            <div className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/20 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                <Zap size={16} /> Exemple Practicie de Rutine:
              </span>
              <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-zinc-800">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <span><strong>"Alexa, Good Night":</strong> Stinge toate luminile, verifică dacă ușa e încuiată, coboară termostatul la 19°C și activează alarma.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <span><strong>"Hey Google, Movie Time":</strong> Inchide luminile din sufragerie la 20%, închide jaluzelele și pornește televizorul.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 3: GEOFENCING */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight flex items-center gap-2">
              <MapPin className="text-indigo-600 stroke-[2.5]" size={22} />
              3. Automatizări Bazate pe Locație (Geofencing)
            </h2>
            <p className="font-medium text-zinc-600">
              Telefonul tău devine un senzor de prezență. Folosind modulul GPS, aplicația asistentului știe exact când depășești un perimetru stabilit în jurul casei tale.
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 text-white space-y-3 shadow-md border border-zinc-800">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <MapPin size={16} /> Automatizare automată la plecare / sosire:
              </span>
              <p className="text-xs sm:text-sm font-semibold text-zinc-300 leading-relaxed">
                Când pleci de acasă pe o rază de peste 200 metri, sistemul stinge automat toate luminile uitate aprinse, oprește climatizarea și activează senzorii de securitate fără ca tu să rostești vreun cuvânt.
              </p>
            </div>
          </div>

          {/* TABEL COMPARATIV ASISTENȚI */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950">Comparație Rapidă Platforme Vocale</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">Platformă</th>
                    <th className="py-3 px-2">Punct Forte</th>
                    <th className="py-3 px-2">Hardware Recomandat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Amazon Alexa</td>
                    <td className="py-3 px-2">Compatibilitate extinsă & Routines flexibile</td>
                    <td className="py-3 px-2 font-bold text-amber-600">Echo Dot / Echo Show</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Google Home</td>
                    <td className="py-3 px-2">Înțelegere vocală excelentă & Căutări</td>
                    <td className="py-3 px-2 font-bold text-emerald-600">Nest Mini / Nest Hub</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950">Apple HomeKit</td>
                    <td className="py-3 px-2">Securitate ridicată & Execuție locală rapidă</td>
                    <td className="py-3 px-2 font-bold text-purple-600">HomePod mini / Apple TV 4K</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI */}
          <div className="space-y-4 pt-4 border-t border-zinc-200/80">
            <h3 className="text-lg font-black text-zinc-950 flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              Întrebări Frecvente
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Pot folosi dispozitive de la branduri diferite în aceeași rutină?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Da! Acesta este rolul principal al asistentului vocal. Poți lega o priză Sonoff, un bec Philips Hue și un termostat Netatmo într-o singură rutină declanșată vocal.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/60 space-y-1">
                <h4 className="text-xs font-black text-zinc-950">Funcționează comanda vocală dacă pica conexiunea la internet?</h4>
                <p className="text-xs text-zinc-600 font-medium">
                  Majoritatea asistenților financiari cloud (Alexa/Google) necesită internet pentru procesarea vocii. Apple Siri și ecosistemele bazate pe Home Assistant pot procesa comenzi locale limitate direct pe hardware-ul din casă.
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white space-y-3 border border-zinc-800">
            <h3 className="text-base font-black flex items-center gap-2 text-[#facc15]">
              <Zap size={18} />
              Verdictul Reznex:
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-zinc-300">
              Nu folosi vocea doar pentru sarcini simple. Adevărata valoare a controlului vocal constă în rutinele combinate și scenariile de geofencing care funcționează complet automat fără ca tu să ridici degetul.
            </p>
          </div>

        </motion.article>

        {/* BOTTOM NAVIGATION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <Link
            href="/smarthome/termostate-si-climatizare"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200/80 text-zinc-700 font-bold text-xs hover:bg-zinc-100 transition-all"
          >
            <ArrowLeft size={14} />
            <span>Lecția anterioară</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Lecția Următoare</span>
            <h4 className="text-sm font-extrabold text-zinc-950">Creierul Casei: Home Assistant vs Apple/Google</h4>
          </div>

          <Link
            href="/smarthome/ecosisteme-si-hub-uri"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>Treci la Lecția 10</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}