"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import { useLocale } from "@/context/LocaleContext";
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
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  return (
    <div
      className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-[#facc15] selection:text-black relative flex flex-col justify-between`}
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
              <Home size={12} className="text-[#facc15]" />
              {tr("Lecția 01 • Concepte De Bază", "Lesson 01 • Core concepts")}
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> {tr("5 minute de citit", "5-minute read")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
            {tr("Ce înseamnă cu adevărat o casă inteligentă?", "What does a smart home really mean?")}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 dark:text-zinc-400 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {tr("Să demontăm cel mai mare mit: o casă inteligentă nu înseamnă să umpli telefonul de aplicații și să apeși pe ecran ca să aprinzi becul.", "Let’s clear up the biggest misconception: a smart home isn’t about filling your phone with apps and tapping a screen to turn on a light.")}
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
                {tr("Marea Diferență pe Scurt", "The key difference")}
              </span>
              <p className="text-sm sm:text-base font-extrabold text-zinc-900 leading-snug dark:text-zinc-100">
                {tr('„O casă comandată din telefon este doar o casă cu o telecomandă mai scumpă. O casă inteligentă este casa care ia decizii mici în locul tău, fără să-i ceri asta de fiecare dată.”', '“A home controlled from your phone is just a home with a more expensive remote. A smart home makes small decisions for you without needing to be asked each time.”')}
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
          className="space-y-10 text-zinc-800 dark:text-zinc-200 text-sm sm:text-base leading-relaxed"
        >
          {/* SECTIUNEA 1 */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Smartphone className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("Nivelul 1: Telecomanda de pe ecran (Ce crede toată lumea)", "Level 1: The screen as a remote (what most people think)")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Majoritatea oamenilor cumpără o priză sau un bec smart, își instalează o aplicație și se bucură că pot opri lumina din pat. Este util? Cu siguranță. Dar este inteligent? Nu tocmai.", "Most people buy a smart plug or bulb, install an app, and enjoy turning off the light from bed. Is it useful? Absolutely. Is it smart? Not really.")}
            </p>

            <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-red-500 uppercase tracking-wider">
                <AlertCircle size={14} /> Scenariul Clasificat "Doar Control Distant":
              </div>
              <p className="text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                {tr('Te pui în pat, scoți telefonul, deblochezi ecranul, cauți aplicația, aștepți să se conecteze și apeși butonul de "OFF". În timpul ăsta, era de zece ori mai rapid să te ridici și să apeși pe întrerupătorul de pe perete.', 'You get into bed, pull out your phone, unlock it, find the app, wait for it to connect, and tap “OFF”. It would have been ten times faster to get up and use the wall switch.')}
              </p>
            </div>
          </div>

          {/* SECTIUNEA 2 - COMPARATIE VIZUALA */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Cpu className="text-zinc-400 stroke-[2.5]" size={22} />
              Nivelul 2: Automatizarea Reala (Magia din fundal)
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("O casă cu adevărat inteligentă funcționează pe bază de ", "A truly smart home runs on ")}<strong>{tr("Triggere (Declanșatori)", "triggers")}</strong>{tr(" și ", " and ")}<strong>{tr("Acțiuni", "actions")}</strong>{tr(". Nu mai folosești telefonul ca telecomandă, ci îl folosești doar pentru a seta regulile jocului.", ". You use your phone to set the rules, not as a remote for every device.")}
            </p>

            {/* TABEL COMPARATIV VIZUAL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* O casă obișnuită */}
              <div className="p-5 rounded-3xl bg-zinc-100 dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] space-y-3">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {tr("Casa Cumpărată din Magazin", "The off-the-shelf smart home")}
                </span>
                <ul className="space-y-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                    {tr("Bani cheltuiți pe becuri smart individuale.", "Money spent on individual smart bulbs.")}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                    {tr("5 aplicații diferite instalate pe telefon.", "Five different apps on your phone.")}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                    {tr("Dacă pică internetul, nu mai funcționează nimic.", "If the internet goes down, nothing works.")}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                    {tr("Trebuie să le spui tu ce să facă mereu.", "You have to tell every device what to do.")}
                  </li>
                </ul>
              </div>

              {/* Casa Automatizată */}
              <div className="p-5 rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white space-y-3 shadow-md border border-zinc-800 dark:border-white/[0.08]">
                <span className="text-xs font-black uppercase tracking-wider text-[#facc15]">
                  Casa Reznex Smart
                </span>
                <ul className="space-y-2 text-xs font-semibold text-zinc-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#facc15]" />
                    {tr("Senzori discreți care lucrează în echipă.", "Subtle sensors working together.")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#facc15]" />
                    {tr("O singură interfață centralizată.", "One central interface.")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#facc15]" />
                    {tr("Execuție locală (funcționează și fără internet).", "Local control that works without internet.")}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#facc15]" />
                    {tr("Casa reacționează singură la rutina ta.", "Your home responds to your routine on its own.")}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* EXEMPLE DIN VIAȚA REALĂ */}
          <div className="space-y-4 pt-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight">
              {tr("Cum arată o zi într-o casă inteligentă?", "What does a day in a smart home look like?")}
            </h2>

            <div className="space-y-3">
              {/* Dimineata */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs flex items-start gap-3">
                <div className="p-2 rounded-xl bg-amber-100 text-amber-700 shrink-0 dark:bg-amber-950/30 dark:text-amber-300 ">
                  <Sun size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-zinc-950 dark:text-white uppercase tracking-wider">{tr("Ora 07:00 • Dimineața", "7:00 am • Morning")}</h4>
                  <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400 mt-1">
                    {tr("Jaluzelele se ridică lent la 30% pentru a lăsa lumina naturală să te trezească. Căldura în baie crește automat cu 2 grade, iar espressorul începe să se preîncălzească.", "The blinds slowly open to 30%, letting daylight wake you. The bathroom warms up by two degrees, and the coffee machine starts heating.")}
                  </p>
                </div>
              </div>

              {/* Plecatul de acasa */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs flex items-start gap-3">
                <div className="p-2 rounded-xl bg-blue-100 text-blue-700 shrink-0 dark:bg-blue-950/30 dark:text-blue-300 ">
                  <Zap size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-zinc-950 dark:text-white uppercase tracking-wider">{tr("Ora 08:30 • Plecarea", "8:30 am • Leaving home")}</h4>
                  <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400 mt-1">
                    {tr("Ai închis ușa. Telefonul tău părăsește raza casei (Geofencing). Casa stinge toate luminile uitate aprinse, oprește fierul de călcat din priză și trece termostatul pe modul 'Eco'.", "You’ve locked the door and your phone has left the home’s geofence. The house turns off forgotten lights, cuts power to the iron, and switches the thermostat to Eco mode.")}
                  </p>
                </div>
              </div>

              {/* Seara */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs flex items-start gap-3">
                <div className="p-2 rounded-xl bg-purple-100 text-purple-700 shrink-0 dark:bg-purple-950/30 dark:text-purple-300 ">
                  <Moon size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-zinc-950 dark:text-white uppercase tracking-wider">{tr("Ora 23:00 • Noaptea", "11:00 pm • Night")}</h4>
                  <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400 mt-1">
                    {tr("Te trezești să iei un pahar cu apă. Senzorul de mișcare detectează că te-ai ridicat din pat și aprinde banda LED de sub pat la o intensitate de doar 5%, suficient cât să vezi fără să te orbească.", "You get up for a glass of water. A motion sensor notices and turns on the LED strip under your bed at just 5% brightness—enough to see without being dazzled.")}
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
              {tr("Nu trebuie să cheltuiești mii de euro de la început. O casă inteligentă se construiește cărămidă cu cărămidă. Începe rezolvând o singură problemă enervantă din viața ta de zi cu zi (de exemplu: uși uitate deschise, căldură risipită sau lumini uitate aprinse).", "You don’t need to spend thousands upfront. Build your smart home one piece at a time. Start by solving one everyday annoyance, like doors left open, wasted heating, or lights left on.")}
            </p>
          </div>

        </motion.article>

        {/* BOTTOM NAVIGATION (NEXT LESSON) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInScale}
          className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="text-center sm:text-left">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">{tr("Lecția Următoare", "Next lesson")}</span>
            <h4 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-100">{tr("Wi-Fi, Zigbee sau Matter: Cum alegi?", "Wi-Fi, Zigbee, or Matter: which should you choose?")}</h4>
          </div>

          <Link
            href="/smarthome/wifi-zigbee"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>{tr("Treci la Lecția 02", "Go to lesson 02")}</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
