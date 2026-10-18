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
  Eye,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Zap,
  Activity,
  ChevronRight,
  HelpCircle as QuestionIcon,
  ShieldCheck,
  Footprints,
  UserCheck,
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
    transition: { staggerChildren: 0.08 },
  },
};

export default function SenzoriDeMiscareLesson() {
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
              <Eye size={12} className="text-[#facc15]" />
              {tr("Lecția 05 • Automatizări și senzori", "Lesson 05 • Automations & sensors")}
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> {tr("7 minute de citit", "7-minute read")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
            {tr("O casă care detectează când ești în cameră", "A home that knows when you’re in the room")}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 dark:text-zinc-400 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {tr("Află cum diferă senzorii PIR de senzorii de prezență mmWave și cum alegi tipul potrivit pentru fiecare încăpere.", "Learn how PIR motion sensors differ from mmWave presence sensors and how to choose the right type for each room.")}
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
                {tr("PIR detectează mișcarea, iar mmWave poate detecta prezența prin mișcări foarte mici — fiecare are utilizări și limite diferite.", "PIR detects movement, while mmWave can detect presence through very small motions—each has different uses and limitations.")}
              </p>
            </div>
          </div>
        </motion.div>

        {/* CONȚINUT PRINCIPAL DETALIAT */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerList}
          className="space-y-12 text-zinc-800 dark:text-zinc-200 text-sm sm:text-base leading-relaxed"
        >
          
          {/* SECTIUNEA 1: SENZORII CLASICI PIR */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Footprints className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("1. Senzorii PIR (infraroșu pasiv)", "1. PIR sensors (passive infrared)")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Senzorii PIR detectează variațiile radiației infraroșii din câmpul lor vizual, de obicei produse de obiecte calde aflate în mișcare. Sunt adesea accesibili și eficienți energetic; durata bateriei depinde de model și utilizare.", "PIR sensors detect changes in infrared radiation across their field of view, often caused by warm objects moving. They’re often affordable and energy-efficient; battery life depends on the model and usage.")}
            </p>

            <div className="p-5 rounded-3xl bg-rose-500/10 border border-rose-500/20 text-rose-950 space-y-2 dark:text-rose-300 ">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-900 dark:text-rose-300 ">
                <AlertTriangle size={16} /> {tr("Limitarea frecventă: mișcarea redusă poate să nu fie detectată", "A common limitation: small movements may go unnoticed")}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-rose-950/80 leading-relaxed dark:text-rose-300 ">
                {tr("Dacă stai nemișcat la birou sau pe canapea, unele setări PIR pot să nu detecteze mișcarea redusă. Automatizarea poate considera camera goală după intervalul configurat și poate stinge lumina.", "If you sit still at a desk or on the sofa, some PIR setups may not detect your small movements. After its configured timeout, the automation may assume the room is empty and turn off the light.")}
              </p>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-black uppercase text-zinc-400 tracking-wider mb-2">{tr("Unde pot fi potriviți senzorii PIR:", "Where PIR sensors can work well:")}</h4>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 dark:text-emerald-300 " />
                  <span><strong>{tr("Holuri și scări:", "Hallways and stairs:")}</strong> {tr("Zone de tranzit unde oamenii se mișcă de obicei.", "Pass-through areas where people are usually moving.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 dark:text-emerald-300 " />
                  <span><strong>{tr("Cămară sau dressing:", "Pantry or closet:")}</strong> {tr("Spații în care intri pentru scurt timp.", "Places you enter briefly.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 dark:text-emerald-300 " />
                  <span><strong>{tr("Sisteme de alarmă:", "Alarm systems:")}</strong> {tr("Folosește detectoare certificate și configurează-le potrivit sistemului de securitate.", "Use certified detectors and configure them for your security system.")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 2: SENZORII MMWAVE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <UserCheck className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("2. Senzorii mmWave de prezență (radar cu unde milimetrice)", "2. mmWave presence sensors (millimeter-wave radar)")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Senzorii mmWave emit unde radio și analizează reflexiile pentru a detecta mișcarea. Unele modele pot înregistra mișcări fine, dar performanța depinde de model, poziționare și mediul camerei.", "mmWave sensors emit radio waves and analyze reflections to detect movement. Some models can pick up subtle motion, but performance depends on the device, placement, and room conditions.")}
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white space-y-3 shadow-md border border-zinc-800 dark:border-white/[0.08]">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <Radio size={16} /> {tr("Funcții care pot exista la unele modele mmWave:", "Features available on some mmWave models:")}
              </span>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>{tr("Detecția prezenței:", "Presence detection:")}</strong> {tr("Poate menține automatizarea activă în timp ce detectează mișcare fină; nu este garantat în orice poziție sau încăpere.", "It may keep an automation active while it detects subtle movement; this isn’t guaranteed in every position or room.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>{tr("Zonare:", "Room zoning:")}</strong> {tr("Unele modele permit configurarea zonelor din cameră; precizia depinde de senzor și de amenajare.", "Some models let you configure room zones; accuracy depends on the sensor and layout.")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* COMPARAȚIE TABELĂ STRUCTURATĂ */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white">PIR vs. mmWave</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/[0.08] text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">{tr("Criteriu", "Feature")}</th>
                    <th className="py-3 px-2">{tr("Senzor PIR (mișcare)", "PIR sensor (motion)")}</th>
                    <th className="py-3 px-2">{tr("Senzor mmWave (prezență)", "mmWave sensor (presence)")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700 dark:text-zinc-300 dark:divide-white/10">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">{tr("Ce detectează?", "What it detects")}</td>
                    <td className="py-3 px-2">{tr("Schimbări în radiația infraroșie", "Changes in infrared radiation")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("Mișcare fină (în funcție de model)", "Subtle motion (model-dependent)")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">{tr("Alimentare", "Power")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("Adesea pe baterie", "Often battery-powered")}</td>
                    <td className="py-3 px-2 font-bold text-amber-600 dark:text-amber-300 ">{tr("Adesea USB sau adaptor", "Often USB or mains-powered")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">{tr("Răspuns", "Response")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">Instantanee (ms)</td>
                    <td className="py-3 px-2">{tr("Depinde de model și de configurare", "Depends on model and setup")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">{tr("Utilizări posibile", "Possible uses")}</td>
                    <td className="py-3 px-2">{tr("Holuri și spații de tranzit", "Hallways and pass-through areas")}</td>
                    <td className="py-3 px-2 font-bold text-blue-600 dark:text-blue-300 ">{tr("Camere unde stai mai mult timp", "Rooms where people spend more time")}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTIUNEA 3: SCENARII DE AUTOMATIZARE INTELIGENTĂ */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Zap className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("3. Combină senzorii de mișcare cu nivelul de lumină", "3. Combine motion sensing with ambient light")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Unele senzori includ un detector de lumină ambientală, măsurată în lux. Îl poți folosi pentru a aprinde luminile doar când încăperea este suficient de întunecată.", "Some sensors include an ambient light detector measured in lux. You can use it to turn lights on only when the room is dark enough.")}
            </p>

            <div className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/20 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                <Moon size={16} /> {tr("Exemplu de automatizare: lumină de noapte", "Automation example: night light")}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-amber-950/90 leading-relaxed dark:text-amber-300 ">
                <strong>{tr("Dacă:", "If:")}</strong> {tr("senzorul detectează mișcare în hol", "the sensor detects motion in the hallway")} <br />
                <strong>{tr("Și:", "And:")}</strong> {tr("lumina ambientală este sub pragul configurat", "ambient light is below your chosen threshold")} <br />
                <strong>{tr("Și:", "And:")}</strong> {tr("ora este în intervalul ales", "the time is within your chosen schedule")} <br />
                <strong>{tr("Atunci:", "Then:")}</strong> {tr("aprinde lumina la o intensitate redusă, potrivită pentru deplasarea pe timp de noapte.", "dim the light to a comfortable level for moving around at night.")}
              </p>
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
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Animalul meu de companie poate declanșa senzorul?", "Can my pet trigger the sensor?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Unele detectoare PIR oferă reglaje sau funcții pentru animale, dar eficiența depinde de model și montaj. Un senzor mmWave poate detecta și mișcarea animalelor; testează configurația în locuința ta.", "Some PIR detectors offer pet settings, but results depend on the model and placement. An mmWave sensor may also detect pets; test the setup in your home.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Poate mmWave să detecteze mișcare prin pereți?", "Can mmWave detect movement through walls?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Semnalele pot traversa unele materiale, ceea ce poate duce la detecții nedorite în camerele alăturate. Poziționarea și setările de sensibilitate diferă între modele; testează-le și maschează zonele pe care nu vrei să le monitorizezi.", "Signals can pass through some materials, which may cause unwanted detections in nearby rooms. Placement and sensitivity controls vary by model; test them and mask areas you don’t want to monitor.")}
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white space-y-3 border border-zinc-800">
            <h3 className="text-base font-black flex items-center gap-2 text-[#facc15]">
              <ShieldCheck size={18} />
              {tr("Recomandarea Reznex:", "Reznex recommendation:")}
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-zinc-300">
              {tr("Alege tipul în funcție de cameră: PIR pentru zone de tranzit și mmWave acolo unde detectarea prezenței poate fi utilă. Reglează sensibilitatea și timpul de stingere, apoi verifică automatizarea în condiții reale.", "Choose based on the room: PIR for pass-through areas and mmWave where presence detection may help. Tune sensitivity and timeout, then test the automation in everyday use.")}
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
            href="/smarthome/prize-si-aparate-clasice"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 font-bold text-xs hover:bg-zinc-100 transition-all dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <ArrowLeft size={14} />
            <span>{tr("Lecția anterioară", "Previous lesson")}</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">{tr("Lecția următoare", "Next lesson")}</span>
            <h4 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-100">{tr("Senzori pentru apă, gaz și fum", "Water, gas, and smoke sensors")}</h4>
          </div>

          <Link
            href="/smarthome/siguranta"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>{tr("Continuă la lecția 06", "Continue to lesson 06")}</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
