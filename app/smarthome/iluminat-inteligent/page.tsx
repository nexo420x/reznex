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
  Lightbulb,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ToggleLeft,
  Zap,
  Sliders,
  ChevronRight,
  HelpCircle,
  HelpCircle as QuestionIcon,
  ShieldAlert,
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

export default function IluminatInteligentLesson() {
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
              <Lightbulb size={12} className="text-[#facc15]" />
              {tr("Lecția 03 • Confort & ambianță", "Lesson 03 • Comfort & ambience")}
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> {tr("8 minute de citit", "8-minute read")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
            {tr("Becuri, benzi LED și întrerupătoare smart", "Smart bulbs, LED strips, and switches")}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 dark:text-zinc-400 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {tr("Evită o greșeală frecventă în iluminatul smart: să schimbi becurile fără să iei în calcul întrerupătoarele de perete.", "Avoid a common smart-lighting pitfall: replacing the bulbs without considering the wall switches.")}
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
                {tr("Un bec smart trebuie să rămână alimentat pentru a putea fi controlat din aplicație; dacă întrerupătorul taie curentul, becul devine inaccesibil.", "A smart bulb needs power to stay connected; if the wall switch cuts the power, you can’t control it from the app.")}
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
          
          {/* SECTIUNEA 1: GREȘEALA CLASICĂ A BECURILOR SMART */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Lightbulb className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("1. Opțiunea A: becuri smart (când merită?)", "1. Option A: smart bulbs (when do they make sense?)")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Becurile smart includ conectivitate în socluri precum E27, E14 sau GU10. În funcție de model, poți regla intensitatea și culoarea, de la alb cald la rece sau RGB.", "Smart bulbs add connectivity in common fittings such as E27, E14, and GU10. Depending on the model, you can adjust brightness and color, from warm or cool white to RGB.")}
            </p>

            <div className="p-5 rounded-3xl bg-rose-500/10 border border-rose-500/20 text-rose-950 space-y-2 dark:text-rose-300 ">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-900 dark:text-rose-300 ">
                <AlertTriangle size={16} /> {tr("Problema frecventă: cineva stinge întrerupătorul de perete", "The common snag: someone switches the light off at the wall")}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-rose-950/80 leading-relaxed dark:text-rose-300 ">
                {tr("Dacă un întrerupător clasic taie alimentarea becului smart, acesta se deconectează și nu mai răspunde aplicației sau automatizărilor până când este repornit.", "If a standard wall switch cuts power to a smart bulb, it disconnects and stops responding to the app or automations until power is restored.")}
              </p>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-black uppercase text-zinc-400 tracking-wider mb-2">{tr("Când merită becurile smart:", "When smart bulbs are a good fit:")}</h4>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 dark:text-emerald-300 " />
                  <span>{tr("Pentru lămpi de birou sau veioze alimentate permanent.", "For desk lamps or bedside lamps that stay powered.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 dark:text-emerald-300 " />
                  <span>{tr("Când vrei RGB sau reglarea temperaturii de culoare.", "When you want RGB colors or adjustable white color temperature.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 dark:text-emerald-300 " />
                  <span>{tr("Când locuiești cu chirie și nu poți schimba instalația sau întrerupătoarele.", "When you rent and can’t modify the wiring or wall switches.")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 2: ÎNTRERUPĂTOARELE SMART */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <ToggleLeft className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("2. Opțiunea B: întrerupătoare smart (o soluție pentru toată casa)", "2. Option B: smart switches (a whole-home approach)")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("În loc să schimbi fiecare bec dintr-un corp cu mai multe brațe, poți înlocui întrerupătorul. Becurile obișnuite vor putea fi pornite și oprite smart, dar nu vor căpăta funcții de culoare sau reglaj decât dacă le suportă.", "Instead of replacing every bulb in a multi-bulb fixture, you can replace the switch. Regular bulbs can then be switched smartly, but won’t gain color or dimming features unless they support them.")}
            </p>

            {/* BOX DESPRE FIRUL DE NUL */}
            <div className="p-5 rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white space-y-3 shadow-md border border-zinc-800 dark:border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#facc15]">
                <ShieldAlert size={16} /> {tr("Atenție la instalația electrică: cu nul sau fără nul", "Check the wiring: neutral or no neutral")}
              </div>
              <p className="text-xs sm:text-sm font-medium text-zinc-300 leading-relaxed">
                {tr("Unele doze de întrerupător nu au conductor de nul. Verifică schema și compatibilitatea dispozitivului; orice lucrare la instalația electrică trebuie făcută cu alimentarea izolată și de o persoană calificată.", "Some switch boxes don’t have a neutral conductor. Check the wiring and device compatibility; electrical work should be done with the circuit isolated and by a qualified person.")}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                  <span className="font-extrabold text-white block mb-1">{tr("Cu nul:", "With neutral:")}</span>
                  <p className="text-zinc-400">{tr("Necesită conductor de nul în doză; verifică schema produsului și instalația existentă.", "Requires a neutral conductor in the box; check the product diagram and existing wiring.")}</p>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                  <span className="font-extrabold font-white text-[#facc15] block mb-1">{tr("Fără nul:", "No neutral:")}</span>
                  <p className="text-zinc-400">{tr("Unele modele sunt concepute pentru instalații fără nul, dar pot avea cerințe și limitări specifice. Urmează documentația producătorului.", "Some models are designed for no-neutral wiring, but may have specific requirements and limitations. Follow the manufacturer’s documentation.")}</p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 3: BENZI LED */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Sliders className="text-zinc-400 stroke-[2.5]" size={22} />
              {tr("3. Benzi LED smart: decorative sau iluminat principal", "3. Smart LED strips: accent or primary lighting")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Benzile LED pot oferi lumină de accent sau iluminat funcțional, în funcție de construcție și instalare.", "LED strips can provide accent or functional lighting, depending on their design and installation.")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2 dark:bg-zinc-900">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-900 block dark:text-zinc-100">
                  {tr("Benzi LED decorative (RGB)", "Decorative LED strips (RGB)")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Potrivite pentru lumină ambientală în spatele televizorului, sub pat sau sub birou.", "Useful for ambient lighting behind a TV, under a bed, or beneath a desk.")}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2 dark:bg-zinc-900">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-900 block dark:text-zinc-100">
                  {tr("Benzi COB și alb reglabil (CCT)", "COB strips and adjustable white (CCT)")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Oferă o linie de lumină mai uniformă. Un profil adecvat poate ajuta la disiparea căldurii și la iluminarea blatului.", "They provide a more continuous line of light. A suitable profile can help dissipate heat and illuminate a worktop.")}
                </p>
              </div>
            </div>
          </div>

          {/* TABEL COMPARATIV COMPLET */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white">{tr("Ghid de alegere", "A quick buying guide")}</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/[0.08] text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">{tr("Utilizare", "Use case")}</th>
                    <th className="py-3 px-2">{tr("Soluție posibilă", "Possible option")}</th>
                    <th className="py-3 px-2">{tr("Avantaj", "Why it may fit")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700 dark:text-zinc-300 dark:divide-white/10">
                  <tr>
                    <td className="py-3 px-2 font-bold text-zinc-950 dark:text-zinc-100">{tr("Corp cu mai multe becuri", "Multi-bulb fixture")}</td>
                    <td className="py-3 px-2 font-bold text-amber-600 dark:text-amber-300 ">{tr("Întrerupător smart compatibil", "Compatible smart switch")}</td>
                    <td className="py-3 px-2">{tr("Poți controla becurile existente fără să le schimbi pe toate.", "Control existing bulbs without replacing every one.")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold text-zinc-950 dark:text-zinc-100">{tr("Lampă de birou sau veioză", "Desk or bedside lamp")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">{tr("Bec smart", "Smart bulb")}</td>
                    <td className="py-3 px-2">{tr("Oferă reglaj fără intervenții asupra cablajului.", "Adds lighting controls without changing the wiring.")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold text-zinc-950 dark:text-zinc-100">{tr("Blat de bucătărie sau scări", "Kitchen worktop or stairs")}</td>
                    <td className="py-3 px-2 font-bold text-blue-600 dark:text-blue-300 ">{tr("Bandă LED adecvată spațiului", "LED strip suited to the space")}</td>
                    <td className="py-3 px-2">{tr("Poate oferi iluminare funcțională sau ambientală.", "Can provide task or accent lighting.")}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-bold text-zinc-950 dark:text-zinc-100">{tr("Locuință nouă", "New home")}</td>
                    <td className="py-3 px-2 font-bold text-zinc-950 dark:text-zinc-100">{tr("Sistem proiectat pentru instalația existentă", "System designed for the wiring")}</td>
                    <td className="py-3 px-2">{tr("Planifică din timp compatibilitatea și comenzile ușor de folosit.", "Plan compatibility and intuitive controls from the start.")}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECȚIUNE DE ÎNTREBĂRI ȘI RĂSPUNSURI (FAQ EXPLICATIV) */}
          <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white flex items-center gap-2">
              <QuestionIcon className="text-zinc-400" size={20} />
              {tr("Întrebări frecvente", "Frequently asked questions")}
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Dacă instalez un întrerupător smart, am nevoie și de becuri smart?", "If I install a smart switch, do I also need smart bulbs?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Nu neapărat. Un întrerupător smart compatibil poate controla alimentarea unui bec obișnuit. Verifică tipul de sarcină și funcțiile suportate.", "Not necessarily. A compatible smart switch can control power to a standard bulb. Check the supported load type and features.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Pot folosi și bec smart, și întrerupător smart pe același circuit?", "Can I use both a smart bulb and a smart switch on the same circuit?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Depinde de dispozitive. Un întrerupător care taie alimentarea poate deconecta becul smart. Unele modele au un mod dedicat care păstrează alimentarea și trimite comenzi wireless; consultă documentația ambelor produse.", "It depends on the devices. A switch that cuts power can disconnect the smart bulb. Some models offer a dedicated mode that keeps the bulb powered and sends wireless commands; check both products’ documentation.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Ce se întâmplă dacă nu mai am internet?", "What happens if my internet goes down?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Comanda de la perete poate continua să funcționeze, însă controlul din aplicație și automatizările depind de dispozitive, hub și conexiunea locală. Verifică funcționarea offline înainte să te bazezi pe ea.", "The wall control may keep working, while app control and automations depend on your devices, hub, and local connection. Test offline behavior before relying on it.")}
                </p>
              </div>
            </div>
          </div>

          {/* RECOMANDARE FINALA */}
          <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-950 space-y-3 dark:text-amber-300 ">
            <h3 className="text-base font-black flex items-center gap-2">
              <Zap className="text-amber-600 shrink-0 dark:text-amber-300 " size={18} />
              {tr("Recomandarea Reznex:", "Reznex recommendation:")}
            </h3>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed">
              {tr("Ca regulă practică, ia în calcul întrerupătoare smart pentru iluminatul principal și becuri sau benzi smart pentru lumină de accent și decor. Alege în funcție de cablaj, corpuri și modul în care folosește casa toată lumea.", "As a rule of thumb, consider smart switches for main lighting and smart bulbs or strips for accent and decorative lighting. Choose based on your wiring, fixtures, and how everyone in the home will use the controls.")}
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
            href="/smarthome/wifi-zigbee"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 font-bold text-xs hover:bg-zinc-100 transition-all dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <ArrowLeft size={14} />
            <span>{tr("Lecția anterioară", "Previous lesson")}</span>
          </Link>

          <div className="text-center sm:text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">{tr("Lecția următoare", "Next lesson")}</span>
            <h4 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-100">{tr("Transformă aparatele vechi în echipamente smart", "Turn older appliances into smart devices")}</h4>
          </div>

          <Link
            href="/smarthome/prize-si-aparate-clasice"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>{tr("Continuă la lecția 04", "Continue to lesson 04")}</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
