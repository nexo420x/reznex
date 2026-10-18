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
  ShieldAlert,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Droplets,
  Flame,
  Wind,
  Zap,
  ChevronRight,
  HelpCircle as QuestionIcon,
  ShieldCheck,
  Siren,
  Wrench,
  Check,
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

export default function SenzoriProtectieLesson() {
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
              <ShieldAlert size={12} className="text-[#facc15]" />
              {tr("Siguranță & protecție", "Safety & protection")}
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> {tr("8 minute de citit", "8-minute read")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-900 dark:text-amber-300 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
              {tr("Nivel: Intermediar", "Level: Intermediate")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
            {tr("Senzori pentru apă, gaz și fum", "Water, gas, and smoke sensors")}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 dark:text-zinc-400 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {tr("Află cum pot senzorii și automatizările să te avertizeze devreme despre scurgeri de apă sau gaz și să limiteze pagubele.", "Learn how sensors and automations can give you early warning of water or gas leaks and help limit damage.")}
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
                {tr("Un detector discret te avertizează despre o scurgere, iar o vană compatibilă poate opri alimentarea cu apă.", "A discreet sensor alerts you to a leak, and a compatible valve can shut off the water supply.")}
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
            <Wrench size={16} /> {tr("Ce înveți din această lecție:", "What you’ll learn:")}
          </div>
          <p className="text-sm sm:text-base font-bold text-zinc-200 leading-relaxed">
            {tr("Cum să planifici detecția scurgerilor de apă și gaz, alertele și, acolo unde echipamentul permite, oprirea automată a alimentării.", "How to plan for water and gas leak detection, alerts, and—where the equipment supports it—automatic shutoff.")}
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
          
          {/* SECTIUNEA 1: SENZORII ANTI-INUNDAȚIE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Droplets className="text-blue-500 stroke-[2.5]" size={22} />
              {tr("1. Senzorii de apă și robinetul cu acționare electrică", "1. Water sensors and motorized shutoff valves")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Multe detectoare de scurgeri folosesc contacte conductoare: apa care le unește poate declanșa o alertă. Designul și timpul de răspuns depind de model.", "Many leak detectors use conductive contacts: water bridging them can trigger an alert. Design and response time vary by model.")}
            </p>

            <div className="p-5 rounded-3xl bg-blue-500/10 border border-blue-500/20 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-blue-900 flex items-center gap-1.5 dark:text-blue-300 ">
                <ShieldCheck size={16} /> {tr("Oprirea alimentării: vană cu acționare electrică", "Shutting off the supply: a motorized valve")}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-blue-950 leading-relaxed dark:text-blue-300 ">
                {tr("O alertă de la distanță te ajută să reacționezi, dar nu oprește singură apa. O vană motorizată compatibilă poate închide alimentarea când primește o comandă de la sistem. Instalarea trebuie făcută conform instrucțiunilor producătorului și, dacă implică instalația de apă, de către un specialist calificat.", "A remote alert helps you respond, but it does not stop the water by itself. A compatible motorized valve can shut off the supply when it receives a command from the system. Follow the manufacturer’s instructions, and have a qualified professional handle plumbing work where required.")}
              </p>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-black uppercase text-zinc-400 tracking-wider mb-2">{tr("Unde poți amplasa senzorii de apă:", "Where to place water sensors:")}</h4>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 dark:text-emerald-300 " />
                  <span><strong>{tr("Sub mașina de spălat rufe sau vase:", "Under washing machines or dishwashers:")}</strong> {tr("Pentru a detecta scurgerile din furtunuri și racorduri.", "To catch leaks from hoses and connections.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 dark:text-emerald-300 " />
                  <span><strong>{tr("Sub chiuvetă sau lângă cadă:", "Under sinks or near the bathtub:")}</strong> {tr("Verifică zona racordurilor și a sifonului.", "Check around plumbing connections and the drain trap.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 dark:text-emerald-300 " />
                  <span><strong>{tr("Lângă boiler sau echipamente de încălzire:", "Near water heaters or heating equipment:")}</strong> {tr("Alege un loc potrivit pentru modelul senzorului și pentru eventualele scurgeri.", "Choose a spot suited to the sensor model and possible leak paths.")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 2: SENZORII DE GAZ ȘI FUM */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Flame className="text-rose-500 stroke-[2.5]" size={22} />
              {tr("2. Detectoare de gaz și fum", "2. Gas and smoke detectors")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Tipul detectorului, poziția și distanțele de montaj depind de gazul detectat, model și reglementările locale. Urmează instrucțiunile producătorului; nu te baza pe o regulă universală.", "Detector type, placement, and clearances depend on the gas being detected, the model, and local requirements. Follow the manufacturer’s instructions; there is no universal placement rule.")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2 dark:bg-zinc-900">
                <span className="text-xs font-black uppercase tracking-wider text-rose-600 flex items-center gap-1.5 dark:text-rose-300 ">
                  <Wind size={16} /> {tr("Detectoare de gaz", "Gas detectors")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {tr("Metanul tinde să se ridice, iar GPL-ul să se acumuleze mai jos. Folosește un detector certificat pentru gazul relevant și montează-l exact conform instrucțiunilor. Orice vană de gaz și instalare trebuie să respecte normele locale și să fie realizate de personal autorizat.", "Methane tends to rise, while LPG tends to collect lower down. Use a detector certified for the relevant gas and install it exactly as instructed. Gas shutoff valves and installation must meet local codes and be handled by qualified professionals.")}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2 dark:bg-zinc-900">
                <span className="text-xs font-black uppercase tracking-wider text-amber-600 flex items-center gap-1.5 dark:text-amber-300 ">
                  <Siren size={16} /> {tr("Detectoare de fum și monoxid de carbon", "Smoke and carbon monoxide alarms")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {tr("Montează alarmele certificate în locurile recomandate de producător și de normele locale. Păstrează alarmele funcționale ca dispozitive independente; automatizările smart pot adăuga notificări, dar nu trebuie să înlocuiască alarma sau planul de evacuare.", "Install certified alarms in the locations recommended by the manufacturer and local codes. Keep alarms working as standalone devices; smart automations can add notifications, but should never replace the alarm or your evacuation plan.")}
                </p>
              </div>
            </div>
          </div>

          {/* TABEL COMPARATIV COMPLET */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white">{tr("Exemplu de automatizări", "Example automations")}</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/[0.08] text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">{tr("Tip de senzor", "Sensor type")}</th>
                    <th className="py-3 px-2">{tr("Loc recomandat de producător", "Placement per manufacturer")}</th>
                    <th className="py-3 px-2">{tr("Acțiune posibilă", "Possible action")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700 dark:text-zinc-300 dark:divide-white/10">
                  <tr>
                    <td className="py-3 px-2 font-bold text-blue-600 dark:text-blue-300 ">{tr("Detector de apă", "Water leak sensor")}</td>
                    <td className="py-3 px-2">{tr("La nivelul podelei, în zone cu risc", "At floor level in areas at risk")}</td>
                    <td className="py-3 px-2">{tr("Alertă și, dacă sistemul este compatibil, comandă de închidere a apei.", "Alert and, if supported, a water shutoff command.")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold text-rose-600 dark:text-rose-300 ">{tr("Detector de gaz", "Gas detector")}</td>
                    <td className="py-3 px-2">{tr("Conform instrucțiunilor modelului", "As specified for the model")}</td>
                    <td className="py-3 px-2">{tr("Alertă; orice oprire automată necesită echipament aprobat și instalare autorizată.", "Alert; automatic shutoff requires approved equipment and qualified installation.")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold text-amber-600 dark:text-amber-300 ">{tr("Alarmă de fum / CO", "Smoke / CO alarm")}</td>
                    <td className="py-3 px-2">{tr("Conform codurilor și instrucțiunilor locale", "As required by local codes and instructions")}</td>
                    <td className="py-3 px-2">{tr("Notificări și iluminat de evacuare configurat fără a compromite alarma.", "Notifications and configured evacuation lighting without compromising the alarm.")}</td>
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
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Ce se întâmplă dacă internetul cade când apare o scurgere?", "What if the internet goes down during a leak?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Dacă hub-ul tău execută automatizările local și dispozitivele rămân alimentate și conectate, unele reguli pot funcționa fără internet. Verifică acest comportament pentru configurația ta și păstrează alertele locale funcționale.", "If your hub runs automations locally and devices remain powered and connected, some rules can work without internet. Verify this behavior for your setup and keep local alerts working.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Cât durează bateriile senzorilor?", "How long do sensor batteries last?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Durata variază în funcție de model, baterie și utilizare. Urmează programul de verificare al producătorului, testează periodic alarmele și înlocuiește bateria când dispozitivul semnalează acest lucru.", "Battery life varies by model, battery, and usage. Follow the manufacturer’s maintenance schedule, test alarms regularly, and replace the battery when the device indicates it is low.")}
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white space-y-3 border border-zinc-800">
            <h3 className="text-base font-black flex items-center gap-2 text-[#facc15]">
              <Zap size={18} />
              {tr("Recomandarea Reznex:", "Reznex recommendation:")}
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-zinc-300">
              {tr("Alege detectoare certificate, testează-le regulat și nu depinde doar de notificările telefonului. Automatizările pot ajuta la limitarea pagubelor, dar nu înlocuiesc întreținerea instalațiilor, alarmele independente sau intervenția unui specialist.", "Choose certified detectors, test them regularly, and don’t rely on phone notifications alone. Automations can help limit damage, but they don’t replace proper maintenance, standalone alarms, or professional help.")}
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
            href="/smarthome/siguranta"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 font-bold text-xs hover:bg-zinc-100 transition-all dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <ArrowLeft size={14} />
            <span>{tr("Lecția anterioară", "Previous lesson")}</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">{tr("Lecția următoare", "Next lesson")}</span>
            <h4 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-100">{tr("Senzori de ușă, clanțe smart și camere", "Door sensors, smart locks, and cameras")}</h4>
          </div>

          <Link
            href="/smarthome/securitate-smart-home"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>{tr("Continuă la lecția 07", "Continue to lesson 07")}</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
