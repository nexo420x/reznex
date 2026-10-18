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
  Zap,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Tv,
  Coffee,
  Activity,
  ChevronRight,
  HelpCircle as QuestionIcon,
  ShieldCheck,
  Power,
  Flame,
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

export default function PrizeSiAparateClasiceLesson() {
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
              <Zap size={12} className="text-[#facc15]" />
              {tr("Lecția 04 • Confort și ambianță", "Lesson 04 • Comfort & ambience")}
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> {tr("6 minute de citit", "6-minute read")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
            {tr("Fă aparatele obișnuite mai inteligente", "Make everyday appliances smarter")}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 dark:text-zinc-400 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {tr("Nu trebuie să înlocuiești aparatele care funcționează. Află cum prizele smart pot controla unele dispozitive și ce limite de siguranță trebuie să verifici.", "You don’t need to replace appliances that still work. Learn how smart plugs can control some devices and what safety limits to check.")}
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
                {tr("O priză smart poate întrerupe sau permite alimentarea unui aparat, în limitele specificațiilor sale.", "A smart plug can switch an appliance’s power on or off, within its rated limits.")}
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
          
          {/* SECTIUNEA 1: REGULA DE AUR A APARATELOR CLASICE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Power className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("1. Verifică dacă aparatul repornește după întreruperea alimentării", "1. Check whether the appliance resumes after power is restored")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Înainte să folosești o priză smart, verifică modul în care aparatul se comportă când alimentarea este întreruptă și restabilită. Consultă manualul; nu face testul la aparate care pot deveni periculoase când pornesc automat.", "Before using a smart plug, check how the appliance behaves when power is interrupted and restored. Consult its manual; don’t test devices that could become hazardous if they start automatically.")}
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white space-y-3 shadow-md border border-zinc-800 dark:border-white/[0.08]">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <CheckCircle2 size={16} /> {tr("Verificare pentru aparate cu risc redus:", "A check for low-risk appliances:")}
              </span>
              <ol className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-300 list-decimal pl-4">
                <li>{tr("Consultă instrucțiunile producătorului privind revenirea după o pană de curent.", "Check the manufacturer’s guidance for behavior after a power outage.")}</li>
                <li>{tr("Nu întrerupe alimentarea aparatelor cu risc dacă procedura nu este sigură.", "Don’t interrupt power to hazardous appliances unless the procedure is safe.")}</li>
                <li>{tr("Dacă este sigur și permis, testează aparatul fără să îl lași nesupravegheat.", "If safe and permitted, test the appliance while staying nearby.")}</li>
              </ol>
              <div className="pt-2 border-t border-zinc-800 text-xs font-medium text-zinc-400">
                <strong className="text-white">{tr("Important:", "Important:")}</strong> {tr("Comportamentul la revenirea alimentării indică doar dacă aparatul poate reporni automat; nu confirmă compatibilitatea electrică sau siguranța prizei smart pentru acel consumator.", "Power-restoration behavior only indicates whether the appliance may restart automatically; it does not confirm electrical compatibility or that a smart plug is safe for the load.")}
              </div>
            </div>
          </div>

          {/* SECTIUNEA 2: PRIZE INTELIGENTE VS RELEE ÎNCASTRATE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Cpu className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("2. Prize adaptoare smart și relee încastrate", "2. Smart plug adapters and in-wall relays")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Există mai multe opțiuni pentru controlul smart al alimentării. Iată două dintre cele mai comune:", "There are several ways to add smart control to power circuits. Here are two common options:")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Prize On-Wall */}
              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-3">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-1.5 dark:text-zinc-100">
                  <Zap size={16} className="text-amber-500" /> {tr("Priză adaptor smart", "Smart plug adapter")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {tr("Se conectează la priza existentă și, de regulă, nu necesită modificarea cablajului. Respectă instrucțiunile și valorile nominale ale produsului.", "It plugs into an existing wall outlet and typically requires no wiring changes. Follow the product instructions and ratings.")}
                </p>
                <div className="text-[11px] font-bold text-zinc-500 bg-zinc-50 p-2.5 rounded-xl border border-zinc-100 dark:text-zinc-400 dark:bg-zinc-900 dark:border-white/10">
                 {tr("Poate fi potrivită pentru: lămpi și alte aparate compatibile cu sarcina maximă admisă.", "May suit: lamps and other appliances within its rated load.")}
                </div>
              </div>

              {/* Relee Încastrate */}
              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-3">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-1.5 dark:text-zinc-100">
                  <Cpu size={16} className="text-blue-500" /> {tr("Releu încastrat", "In-wall relay")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {tr("Un modul instalat în doză poate controla circuitul, dar instalarea implică lucrul la rețeaua electrică și trebuie făcută de o persoană calificată, conform normelor locale.", "An in-wall module can control a circuit, but installation involves mains wiring and should be performed by a qualified person under local codes.")}
                </p>
                <div className="text-[11px] font-bold text-zinc-500 bg-zinc-50 p-2.5 rounded-xl border border-zinc-100 dark:text-zinc-400 dark:bg-zinc-900 dark:border-white/10">
                {tr("Poate fi potrivit pentru: instalații proiectate pentru control încastrat.", "May suit: installations designed for built-in control.")}
                </div>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 3: MONITORIZAREA CONSUMULUI DE ENERGIE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Activity className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("3. Monitorizarea consumului de energie", "3. Energy monitoring")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Unele prize smart măsoară puterea consumată. Pe lângă monitorizare, valorile pot declanșa automatizări, dacă modelul și aplicația oferă această funcție.", "Some smart plugs measure power use. In addition to monitoring, readings can trigger automations if the model and app support that feature.")}
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <span className="text-xs font-black text-zinc-950 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Coffee size={14} className="text-amber-600 dark:text-amber-300 " /> {tr("Exemplul 1: notificare la finalul spălării", "Example 1: laundry completion alert")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
                  {tr("După terminarea programului, consumul mașinii se poate modifica. Configurează și testează un prag potrivit modelului tău; valorile nu sunt universale.", "When a cycle ends, the washer’s power draw may change. Configure and test a threshold for your model; readings aren’t universal.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <span className="text-xs font-black text-zinc-950 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Tv size={14} className="text-blue-600 dark:text-blue-300 " /> {tr("Exemplul 2: scenă pentru vizionarea unui film", "Example 2: movie-time scene")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
                  {tr("O schimbare detectată a consumului televizorului poate porni o scenă de iluminat, dacă priza și platforma acceptă această automatizare.", "A detected change in the TV’s power use can trigger a lighting scene if the plug and platform support that automation.")}
                </p>
              </div>
            </div>
          </div>

          {/* MĂSURI DE SIGURANȚĂ ȘI PUTERE MAXIMĂ */}
          <div className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-950 space-y-3 dark:text-amber-300 ">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <AlertTriangle size={18} className="text-amber-600 dark:text-amber-300 " /> {tr("Verifică sarcina maximă admisă", "Check the maximum rated load")}
            </div>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed">
              {tr("Verifică valorile nominale ale prizei și ale aparatului, inclusiv tipul sarcinii. Nu depăși limitele producătorului; aparatele cu consum mare pot necesita o priză dedicată.", "Check the ratings of both the smart plug and appliance, including the load type. Never exceed the manufacturer’s limits; high-power appliances may require a dedicated outlet.")}
            </p>
            <ul className="space-y-1 text-xs font-bold text-amber-900 dark:text-amber-300 list-disc pl-4">
              <li><strong>{tr("Priză de 10 A:", "10 A plug:")}</strong> {tr("Folosește doar pentru sarcini în limitele specificate pe produs și în condițiile indicate de producător.", "Use only for loads within the product’s stated rating and the manufacturer’s specified conditions.")}</li>
              <li><strong>{tr("Priză de 16 A:", "16 A plug:")}</strong> {tr("O valoare mai mare nu înseamnă automat că orice aparat este compatibil. Verifică puterea, curentul de pornire și categoria sarcinii.", "A higher rating doesn’t automatically make every appliance compatible. Check power, inrush current, and load type.")}</li>
            </ul>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI */}
          <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              {tr("Întrebări frecvente", "Frequently asked questions")}
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Ce face priza smart după o pană de curent?", "What does a smart plug do after a power outage?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Comportamentul depinde de model și de setările sale. Verifică dacă priza revine pornită, oprită sau la starea anterioară și ține cont de acest lucru pentru aparatele conectate.", "Behavior varies by model and settings. Check whether the plug returns on, off, or to its previous state, and consider this for connected appliances.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Câtă energie consumă o priză smart în standby?", "How much power does a smart plug use on standby?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Consumul în standby diferă între modele. Consultă specificațiile producătorului sau măsoară-l cu un instrument adecvat înainte să estimezi costul anual.", "Standby consumption varies by model. Check the manufacturer’s specifications or measure it with a suitable meter before estimating annual cost.")}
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
              {tr("O priză smart poate fi utilă pentru aparate compatibile, cu comutator mecanic și sarcină în limitele nominale. Alege monitorizarea consumului doar dacă ai nevoie de ea și verifică funcționarea după pene de curent.", "A smart plug can be useful for compatible appliances with a mechanical switch and a load within its rating. Choose energy monitoring if you need it, and check behavior after power outages.")}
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
            href="/smarthome/iluminat-inteligent"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 font-bold text-xs hover:bg-zinc-100 transition-all dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <ArrowLeft size={14} />
            <span>{tr("Lecția anterioară", "Previous lesson")}</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">{tr("Lecția următoare", "Next lesson")}</span>
            <h4 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-100">{tr("O casă care detectează când ești în cameră", "A home that knows when you’re in the room")}</h4>
          </div>

          <Link
            href="/smarthome/senzori-de-miscare"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>{tr("Continuă la lecția 05", "Continue to lesson 05")}</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
