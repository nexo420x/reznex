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
  Thermometer,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Wind,
  Zap,
  ChevronRight,
  HelpCircle as QuestionIcon,
  ShieldCheck,
  Wrench,
  Gauge,
  Percent,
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

export default function TermostateSiClimatizareLesson() {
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
              <Thermometer size={12} className="text-[#facc15]" />
              {tr("Eficiență și confort", "Efficiency and comfort")}
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> {tr("10 minute de citit", "10-minute read")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-900 dark:text-amber-300 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
              {tr("Nivel: Intermediar", "Intermediate level")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
            {tr("Termostate și Climatizare Inteligentă", "Smart thermostats and climate control")}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 dark:text-zinc-400 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {tr("Află cum reduci facturile la gaz și energie cu până la 30% controlând fiecare cameră separat și sincronizând încălzirea cu prezența ta acasă.", "Learn how room-by-room control and occupancy-based heating can help reduce energy bills by up to 30%.")}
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
                {tr("Nu aprinzi becurile din toată casa când stai doar în living; de ce ai încălzi toate camerele la fel când dormi doar într-una?", "You don’t turn on every light when you’re only in the living room. So why heat every room equally when you sleep in just one?")}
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
            {tr("Configurezi un sistem zonal de încălzire cu robineți termostatici inteligenți (TRV), automatizezi aparatul de aer condiționat și creezi scenarii care opresc climatizarea când deschizi geamul.", "Set up room-by-room heating with smart TRVs, automate your air conditioner, and turn off climate control when a window is open.")}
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
          
          {/* SECTIUNEA 1: ZONAREA ÎNCĂLZIRII (TRV-URI) */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Flame className="text-orange-500 stroke-[2.5]" size={22} />
              {tr("1. Control zonal: robineți termostatici inteligenți (TRV)", "1. Zone-by-zone control with smart thermostatic radiator valves (TRVs)")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Un termostat clasic de perete măsoară temperatura într-o singură zonă (de obicei pe hol sau în sufragerie). ", "A conventional wall thermostat measures the temperature in one area, usually a hallway or living room. ")}<strong>{tr("Robineții termostatici inteligenți (TRV)", "Smart thermostatic radiator valves (TRVs)")}</strong>{tr(" se montează direct pe radiatoare și transformă fiecare calorifer într-o zonă independentă.", " fit directly onto radiators, letting you control each one as its own zone.")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-orange-900 flex items-center gap-1 dark:text-orange-300 ">
                  <Gauge size={14} /> {tr("Programare pe cameră", "Room-by-room schedules")}
                </span>
                <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {tr("Dormitorul poate avea 19°C ziua și 21°C noaptea, în timp ce biroul este încălzit doar în timpul orelor de lucru (9:00 - 18:00).", "Set the bedroom to 19°C during the day and 21°C at night, while heating the office only during working hours (9 am–6 pm).")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <span className="text-xs font-black uppercase text-emerald-900 flex items-center gap-1 dark:text-emerald-300 ">
                  <Percent size={14} /> {tr("Economii reale", "Potential savings")}
                </span>
                <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {tr("Scăderea temperaturii cu doar 1°C pe timpul nopții sau când ești plecat reduce consumul de gaz/energie cu aproximativ 6%.", "Lowering the setpoint by just 1°C overnight or while you are away can reduce heating use by around 6%.")}
                </p>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 2: CLIMATIZARE ȘI AER CONDIȚIONAT */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Wind className="text-cyan-500 stroke-[2.5]" size={22} />
              {tr("2. Transformă un aparat de aer condiționat obișnuit într-unul inteligent", "2. Make a regular air conditioner smart")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Nu ai nevoie de un aparat de aer condiționat nou cu Wi-Fi pentru a-l automatiza. Poți folosi un ", "You don’t need to replace your air conditioner with a Wi-Fi model. A ")}<strong>{tr("Controler IR inteligent", "smart IR controller")}</strong>{tr(" (cum ar fi Sensibo, Broadlink sau Tuya IR) care emite semnale infraroșii similare telecomenzii clasice.", " (such as Sensibo, Broadlink, or Tuya IR) can send the same infrared signals as its remote.")}
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white space-y-3 shadow-md border border-zinc-800 dark:border-white/[0.08]">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <Zap size={16} /> {tr("Automatizări esențiale pentru AC:", "Useful air-conditioner automations:")}
              </span>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>Geofencing ({tr("Plecări/sosiri", "arrivals and departures")}):</strong> {tr("Pornirea răcirii la 23°C automat când ești la 2 km distanță de casă, pentru a găsi aer curat și răcoros.", "Automatically cool the home to 23°C when you are within 2 km, so it is comfortable when you arrive.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#facc15] shrink-0 mt-1" />
                  <span><strong>{tr("Sincronizare cu senzor de contact", "Window contact sensor")}</strong>: {tr("Oprirea automată a AC-ului dacă geamul rămâne deschis mai mult de 2 minute.", "Automatically switch off the air conditioner if a window stays open for more than two minutes.")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* COMPARAȚIE TABELĂ STRUCTURATĂ */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white">{tr("Cum alegi soluția potrivită?", "How do you choose the right setup?")}</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/[0.08] text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">{tr("Tip echipament", "Equipment")}</th>
                    <th className="py-3 px-2">{tr("Aplicație ideală", "Best for")}</th>
                    <th className="py-3 px-2">{tr("Efort de montaj", "Installation effort")}</th>
                    <th className="py-3 px-2">{tr("Nivel de economisire", "Potential savings")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700 dark:text-zinc-300 dark:divide-white/10">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">{tr("Termostat On/Off de perete", "Wall-mounted on/off thermostat")}</td>
                    <td className="py-3 px-2">{tr("Apartamente mici (1-2 camere)", "Small apartments (1–2 rooms)")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("Minim (Plug & Play)", "Minimal (plug and play)")}</td>
                    <td className="py-3 px-2">{tr("Mediu (10-15%)", "Medium (10–15%)")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">{tr("Robineți TRV Zigbee pe fiecare radiator", "Zigbee TRVs on each radiator")}</td>
                    <td className="py-3 px-2">{tr("Case sau apartamente mari cu calorifere", "Houses or larger apartments with radiators")}</td>
                    <td className="py-3 px-2 font-bold text-amber-600 dark:text-amber-300 ">{tr("Mediu (filetare pe robineți)", "Moderate (screw onto the valve)")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("Ridicat (20-30%)", "High (20–30%)")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">{tr("Controler IR (infraroșu)", "IR controller")}</td>
                    <td className="py-3 px-2">{tr("Aparate de aer condiționat fără Wi-Fi", "Air conditioners without Wi-Fi")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("Minim (fără cabluri)", "Minimal (no wiring)")}</td>
                    <td className="py-3 px-2">{tr("Mediu (15-20%)", "Medium (15–20%)")}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI */}
          <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              {tr("Întrebări frecvente și clarificări", "Frequently asked questions")}
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Robineții TRV pot opri centrala termică atunci când toate camerele sunt calde?", "Can TRVs switch off the boiler when every room is warm?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  <strong>{tr("Da, dacă sunt conectați la un hub central.", "Yes, if they are connected to a central hub.")}</strong> {tr("Când toate TRV-urile din casă își ating temperatura setată și se închid, hub-ul trimite comanda de oprire direct receptorului centralei pentru a preveni uzura pompei.", "When every TRV reaches its set temperature and closes, the hub can tell the boiler receiver to stop, helping prevent unnecessary pump wear.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Este mai ieftin să opresc complet încălzirea când plec la muncă?", "Is it cheaper to turn the heating off completely while I’m at work?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  <strong>{tr("Nu complet.", "Usually not.")}</strong> {tr("Este recomandat să reduci temperatura cu 2-3°C (ex: de la 22°C la 19°C). Reîncălzirea pereților reci de la zero consumă mai multă energie decât menținerea unei temperaturi moderate de veghe.", "Lower the setpoint by 2–3°C instead (for example, from 22°C to 19°C). Letting the home cool completely can take more energy to recover than maintaining a moderate setback temperature.")}
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white space-y-3 border border-zinc-800">
            <h3 className="text-base font-black flex items-center gap-2 text-[#facc15]">
              <ShieldCheck size={18} />
              {tr("Recomandarea Reznex:", "The Reznex take:")}
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-zinc-300">
              {tr("Climatizarea inteligentă este cea mai rapidă metodă de a-ți amortiza investiția într-o casă smart. Începe prin instalarea unui termostat inteligent central și adaugă ulterior robineți TRV în camerele mai puțin folosite.", "Smart climate control can be one of the quickest ways to make a smart-home investment pay off. Start with a central smart thermostat, then add TRVs in rooms you use less often.")}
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
            <h4 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-100">{tr("Control prin voce cu Alexa, Google și Siri", "Voice control with Alexa, Google, and Siri")}</h4>
          </div>

          <Link
            href="/smarthome/asistenti-vocali-si-rutine"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>{tr("Treci la lecția 09", "Go to lesson 09")}</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
