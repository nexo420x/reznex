"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import { useLocale } from "@/context/LocaleContext";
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
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}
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
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors bg-white/80 dark:bg-[#121215]/80 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white px-3.5 py-2 rounded-full shadow-xs"
          >
            <ArrowLeft size={14} />
            <span>{tr("Înapoi la toate ghidurile", "Back to all guides")}</span>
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
              {tr("Confort și ambianță", "Comfort and ambience")}
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> {tr("5 minute de citit", "5-minute read")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-800 border border-emerald-500/20 px-2.5 py-0.5 rounded-full dark:text-emerald-300 ">
              {tr("Nivel: Începător", "Beginner level")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
            {tr("Control prin voce cu Alexa, Google și Siri", "Voice control with Alexa, Google, and Siri")}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 dark:text-zinc-400 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {tr("Află cum să legi toate dispozitivele smart într-o singură interfață vocală și cum să configurezi rutine automate declanșate prin comenzi simple sau prin locația ta GPS.", "Bring your smart devices together under one voice assistant and create routines triggered by a phrase or your location.")}
          </p>
        </motion.header>

        {/* ANALOGIA DE BAZĂ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mb-12 rounded-3xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/20 dark:border-amber-500/20 p-6 sm:p-8 backdrop-blur-md relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#facc15] text-black rounded-2xl shrink-0 hidden sm:block">
              <Sparkles size={24} />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
                {tr("Lecția într-o singură frază", "The lesson in one sentence")}
              </span>
              <p className="text-sm sm:text-base font-extrabold text-zinc-900 leading-snug dark:text-zinc-100">
                {tr("\"O singură frază precum 'Noapte bună' stinge toate luminile și încuie ușile simultan.\"", "\"One phrase like ‘Good night’ can turn off every light and lock the doors at once.\"")}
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
            <Wrench size={16} /> {tr("Ce înveți din asta:", "What you’ll learn:")}
          </div>
          <p className="text-sm sm:text-base font-bold text-zinc-200 leading-relaxed">
            {tr("Creezi scenarii complexe bazate pe comenzi vocale sau pe locația telefonului tău (geofencing).", "Build routines triggered by voice commands or your phone’s location (geofencing).")}
          </p>
        </motion.div>

        {/* CONȚINUT PRINCIPAL DETALIAT */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerList}
          className="space-y-12 text-zinc-800 dark:text-zinc-200 text-sm sm:text-base leading-relaxed"
        >
          
          {/* SECTIUNEA 1: CEI 3 MARI ASISTENȚI */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Volume2 className="text-amber-500 stroke-[2.5]" size={22} />
              {tr("1. Alege asistentul vocal potrivit", "1. Choose the right voice assistant")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Asistenții vocali acționează ca un strat de control peste toate accesoriile inteligente. Deși îndeplinesc roluri similare, fiecare excelează în domenii diferite.", "Voice assistants give you one way to control your smart devices. They overlap, but each has its strengths.")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-1.5">
                <span className="text-xs font-black uppercase text-blue-600 flex items-center gap-1 dark:text-blue-300 ">
                  <Mic size={14} /> Amazon Alexa
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Cea mai largă compatibilitate cu gadgeturi ieftine și cel mai avansat motor de rutine de pe piață.", "Broad compatibility with affordable devices and powerful routine features.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-1.5">
                <span className="text-xs font-black uppercase text-emerald-600 flex items-center gap-1 dark:text-emerald-300 ">
                  <Smartphone size={14} /> Google Assistant
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Căutare web performantă și integrare strânsă cu telefoanele Android și Chromecast.", "Strong web search and seamless integration with Android phones and Chromecast.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-1.5">
                <span className="text-xs font-black uppercase text-purple-600 flex items-center gap-1 dark:text-purple-300 ">
                  <Layers size={14} /> Apple Siri / HomeKit
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Accent pe confidențialitate și procesare locală pe HomePod; o alegere potrivită pentru utilizatorii iOS.", "A focus on privacy and on-device processing with HomePod, making it a natural fit for iOS users.")}
                </p>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 2: SCENARII ȘI RUTINE MULTI-DISPOZITIV */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Sliders className="text-emerald-600 stroke-[2.5] dark:text-emerald-300 " size={22} />
              {tr("2. Rutine vocale: un cuvânt, mai multe acțiuni", "2. Voice routines: one phrase, many actions")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Punctul forte al asistenților nu este aprinderea unui singur bec, ci executarea unei succesiuni de comenzi printr-o singură frază cheie.", "The real strength of a voice assistant is not switching on one light, but running a whole sequence of actions from a single phrase.")}
            </p>

            <div className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/20 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                <Zap size={16} /> {tr("Exemple practice de rutine:", "Routine examples:")}
              </span>
              <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5 dark:text-amber-300 " />
                  <span><strong>"Alexa, Good Night":</strong> {tr("Stinge toate luminile, verifică dacă ușa e încuiată, coboară termostatul la 19°C și activează alarma.", "Turn off all the lights, check that the door is locked, set the thermostat to 19°C, and arm the alarm.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5 dark:text-amber-300 " />
                  <span><strong>"Hey Google, Movie Time":</strong> {tr("Setează luminile din sufragerie la 20%, închide jaluzelele și pornește televizorul.", "Dim the living room lights to 20%, close the blinds, and turn on the TV.")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 3: GEOFENCING */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <MapPin className="text-indigo-600 stroke-[2.5] dark:text-indigo-300 " size={22} />
              {tr("3. Automatizări bazate pe locație (geofencing)", "3. Location-based automations (geofencing)")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Telefonul tău devine un senzor de prezență. Folosind GPS-ul, aplicația asistentului poate detecta când intri sau ieși dintr-un perimetru stabilit în jurul casei.", "Your phone can act as a presence sensor. The assistant app uses GPS to detect when you enter or leave a boundary around your home.")}
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white space-y-3 shadow-md border border-zinc-800 dark:border-white/[0.08]">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <MapPin size={16} /> {tr("Automatizare la plecare și sosire:", "Arrive and leave automations:")}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-zinc-300 leading-relaxed">
              {tr("Când te îndepărtezi la peste 200 de metri de casă, sistemul poate stinge luminile, opri climatizarea și activa senzorii de securitate fără să rostești vreo comandă.", "When you move more than 200 metres from home, the system can turn off the lights, stop climate control, and arm security sensors without a voice command.")}
              </p>
            </div>
          </div>

          {/* TABEL COMPARATIV ASISTENȚI */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white">{tr("Comparație rapidă între platformele vocale", "Voice assistant platforms at a glance")}</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/[0.08] text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">{tr("Platformă", "Platform")}</th>
                    <th className="py-3 px-2">{tr("Punct forte", "Strength")}</th>
                    <th className="py-3 px-2">{tr("Hardware recomandat", "Suggested hardware")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700 dark:text-zinc-300 dark:divide-white/10">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">Amazon Alexa</td>
                    <td className="py-3 px-2">{tr("Compatibilitate extinsă și rutine flexibile", "Wide compatibility and flexible routines")}</td>
                    <td className="py-3 px-2 font-bold text-amber-600 dark:text-amber-300 ">Echo Dot / Echo Show</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">Google Home</td>
                    <td className="py-3 px-2">{tr("Recunoaștere vocală și căutare excelente", "Strong voice recognition and search")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">Nest Mini / Nest Hub</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">Apple HomeKit</td>
                    <td className="py-3 px-2">{tr("Securitate ridicată și execuție locală rapidă", "Strong privacy and fast local processing")}</td>
                    <td className="py-3 px-2 font-bold text-purple-600 dark:text-purple-300 ">HomePod mini / Apple TV 4K</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI */}
          <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              {tr("Întrebări frecvente", "Frequently asked questions")}
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Pot folosi dispozitive de la branduri diferite în aceeași rutină?", "Can I use devices from different brands in the same routine?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Da! Acesta este rolul principal al asistentului vocal. Poți lega o priză Sonoff, un bec Philips Hue și un termostat Netatmo într-o singură rutină declanșată vocal.", "Yes. That is one of a voice assistant’s main jobs. You can bring a Sonoff plug, Philips Hue bulb, and Netatmo thermostat into one voice-triggered routine.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Mai funcționează comenzile vocale dacă pică internetul?", "Will voice commands still work if the internet goes down?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Majoritatea asistenților vocali bazați pe cloud (Alexa și Google) au nevoie de internet pentru recunoașterea vocii. Siri de la Apple și sistemele bazate pe Home Assistant pot procesa local unele comenzi, în funcție de hardware și configurare.", "Most cloud-based voice assistants, including Alexa and Google, need an internet connection to process speech. Apple’s Siri and Home Assistant setups can handle some commands locally, depending on the hardware and configuration.")}
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white space-y-3 border border-zinc-800">
            <h3 className="text-base font-black flex items-center gap-2 text-[#facc15]">
              <Zap size={18} />
              {tr("Recomandarea Reznex:", "The Reznex take:")}
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-zinc-300">
              {tr("Nu folosi vocea doar pentru sarcini simple. Adevărata valoare a controlului vocal constă în rutinele combinate și scenariile de geofencing care funcționează complet automat fără să ridici un deget.", "Voice control is about more than simple commands. Its real value comes from combining routines with geofencing, so your home can respond automatically without you lifting a finger.")}
            </p>
          </div>

        </motion.article>

        {/* BOTTOM NAVIGATION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <Link
            href="/smarthome/termostate-si-climatizare"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 font-bold text-xs hover:bg-zinc-100 transition-all dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <ArrowLeft size={14} />
            <span>{tr("Lecția anterioară", "Previous lesson")}</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">{tr("Lecția următoare", "Next lesson")}</span>
            <h4 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-100">{tr("Creierul casei: Home Assistant vs. Apple și Google", "The smart home hub: Home Assistant vs. Apple and Google")}</h4>
          </div>

          <Link
            href="/smarthome/ecosisteme-si-hub-uri"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>{tr("Treci la lecția 10", "Go to lesson 10")}</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
