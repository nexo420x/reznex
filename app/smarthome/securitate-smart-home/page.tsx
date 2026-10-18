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
  KeyRound,
  ArrowLeft,
  Clock,
  Sparkles,
  CheckCircle2,
  Lock,
  DoorOpen,
  Camera,
  ShieldCheck,
  Zap,
  ChevronRight,
  HelpCircle as QuestionIcon,
  Wrench,
  BellRing,
  UserCheck,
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

export default function SecuritateSmartHomeLesson() {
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
              <KeyRound size={12} className="text-[#facc15]" />
              {tr("Siguranță și protecție", "Safety & security")}
            </span>
            <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
              <Clock size={13} /> {tr("7 minute de citit", "7-minute read")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-900 dark:text-amber-300 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
              {tr("Nivel: Intermediar", "Level: Intermediate")}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
            {tr("Senzori pentru uși, încuietori smart și camere", "Door sensors, smart locks, and cameras")}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-zinc-600 dark:text-zinc-400 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {tr("Monitorizează ușile și ferestrele, gestionează accesul temporar și configurează alerte adaptate locuinței tale.", "Monitor doors and windows, manage temporary access, and set up alerts that fit your home.")}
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
                {tr("Senzorii te pot avertiza despre o ușă deschisă, iar automatizările pot ajuta la gestionarea accesului.", "Sensors can alert you to an open door, while automations can help manage access.")}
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
            {tr("Cum să configurezi un mod de absență și să gestionezi accesul în locuință din aplicație.", "How to configure an away mode and manage home access from an app.")}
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
          
          {/* SECTIUNEA 1: SENZORII DE CONTACT */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <DoorOpen className="text-amber-500 stroke-[2.5]" size={22} />
              {tr("1. Senzori magnetici de contact pentru uși și ferestre", "1. Magnetic contact sensors for doors and windows")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Un senzor de contact are de obicei două părți: un magnet și un întrerupător reed. Când ușa sau fereastra se deschide, distanța dintre ele se schimbă și senzorul raportează o nouă stare.", "A contact sensor usually has two parts: a magnet and a reed switch. When a door or window opens, the distance between them changes and the sensor reports a new state.")}
            </p>

            <div className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/20 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                <BellRing size={16} /> {tr("Exemple de automatizări cu senzori de ușă:", "Door sensor automation ideas:")}
              </span>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5 dark:text-amber-300 " />
                  <span><strong>{tr("Verificare la plecare:", "Before-you-leave check:")}</strong> {tr("Primește o alertă dacă un senzor indică faptul că o fereastră a rămas deschisă.", "Get an alert if a sensor reports that a window is still open.")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-amber-600 shrink-0 mt-0.5 dark:text-amber-300 " />
                  <span><strong>{tr("Lumină la intrare:", "Entryway lighting:")}</strong> {tr("Poți aprinde lumina din hol când ușa se deschide seara.", "You can turn on the hallway light when the door opens in the evening.")}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SECTIUNEA 2: CLANȚE ȘI ÎNCUIETORI SMART */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Lock className="text-emerald-600 stroke-[2.5] dark:text-emerald-300 " size={22} />
              {tr("2. Încuietori smart și acces biometric", "2. Smart locks and biometric access")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Unele încuietori smart se montează pe cilindrul existent, iar altele îl înlocuiesc. Verifică tipul ușii și compatibilitatea înainte de cumpărare; modelele și metodele de acces diferă.", "Some smart locks fit over an existing cylinder, while others replace it. Check your door type and compatibility before buying; models and access methods vary.")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-1">
                <span className="text-xs font-black uppercase text-zinc-900 flex items-center gap-1 dark:text-zinc-100">
                  <UserCheck size={14} className="text-emerald-600 dark:text-emerald-300 " /> {tr("Amprentă sau cod PIN", "Fingerprint or PIN")}
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Unele modele oferă coduri pentru invitați. Folosește permisiuni limitate și elimină codurile când nu mai sunt necesare.", "Some models offer guest codes. Use limited permissions and remove codes when they’re no longer needed.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-1">
                <span className="text-xs font-black uppercase text-zinc-900 flex items-center gap-1 dark:text-zinc-100">
                  <Zap size={14} className="text-amber-500" /> Auto-Unlock
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Deblocarea automată poate depinde de Bluetooth și de setările aplicației. Activeaz-o doar dacă înțelegi cum verifică prezența și cum se comportă în practică.", "Auto-unlock may rely on Bluetooth and app settings. Enable it only after understanding how presence is checked and testing its behavior.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-1">
                <span className="text-xs font-black uppercase text-zinc-900 flex items-center gap-1 dark:text-zinc-100">
                  <ShieldCheck size={14} className="text-blue-600 dark:text-blue-300 " /> Auto-Lock
                </span>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Poți configura blocarea automată după închiderea ușii. Alege un interval potrivit și verifică dacă ușa se poate încuia fără să blocheze pe cineva afară.", "You can configure auto-lock after the door closes. Choose a suitable delay and make sure it won’t lock someone out unexpectedly.")}
                </p>
              </div>
            </div>
          </div>

          {/* SECTIUNEA 3: CAMERE INTELIGENTE */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white tracking-tight flex items-center gap-2">
              <Camera className="text-indigo-600 stroke-[2.5] dark:text-indigo-300 " size={22} />
              {tr("3. Camere cu detecție inteligentă", "3. Cameras with smart detection")}
            </h2>
            <p className="font-medium text-zinc-600 dark:text-zinc-400">
              {tr("Unele camere pot clasifica obiectele detectate, ceea ce poate reduce anumite alerte false, fără să le elimine complet. Verifică unde sunt procesate imaginile și cât timp sunt păstrate.", "Some cameras can classify detected objects, which may reduce some false alerts but won’t eliminate them. Check where footage is processed and how long it’s stored.")}
            </p>

            <div className="p-5 rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white space-y-3 shadow-md border border-zinc-800 dark:border-white/[0.08]">
              <span className="text-xs font-black uppercase tracking-wider text-[#facc15] flex items-center gap-2">
                <Zap size={16} /> {tr("Modul „Plecat de acasă”:", "Away mode:")}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-zinc-300 leading-relaxed">
                {tr("O automatizare bazată pe locația telefonului poate activa anumite alerte când pleci. Geofencing-ul nu este perfect: testează-l, păstrează comenzile manuale și nu folosi identificarea facială drept singura protecție la acces.", "A phone-location automation can enable selected alerts when you leave. Geofencing isn’t perfect: test it, keep manual controls, and don’t rely on facial recognition as the sole access safeguard.")}
              </p>
            </div>
          </div>

          {/* TABEL COMPARATIV COMPONENTE */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-zinc-950 dark:text-white">{tr("Dispozitive pentru securitatea locuinței", "Home security devices")}</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-white/[0.08] text-zinc-400 font-extrabold uppercase">
                    <th className="py-3 px-2">{tr("Dispozitiv", "Device")}</th>
                    <th className="py-3 px-2">{tr("Utilizare", "Purpose")}</th>
                    <th className="py-3 px-2">{tr("Exemple de producători", "Example brands")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700 dark:text-zinc-300 dark:divide-white/10">
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">{tr("Senzor magnetic de contact", "Magnetic contact sensor")}</td>
                    <td className="py-3 px-2">{tr("Detectarea deschiderii ușilor și ferestrelor", "Detecting when doors and windows open")}</td>
                    <td className="py-3 px-2 font-bold text-amber-600 dark:text-amber-300 ">Aqara, Sonoff, Tapo</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">{tr("Încuietoare smart sau yală biometrică", "Smart lock or biometric lock")}</td>
                    <td className="py-3 px-2">{tr("Gestionarea accesului și blocare automată", "Access management and auto-lock")}</td>
                    <td className="py-3 px-2 font-bold text-emerald-600 dark:text-emerald-300 ">Nuki, Yale, Aqara</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 font-black text-zinc-950 dark:text-white">{tr("Cameră Wi-Fi sau PoE", "Wi-Fi or PoE camera")}</td>
                    <td className="py-3 px-2">{tr("Video și detecție de obiecte, în funcție de model", "Video and object detection, depending on the model")}</td>
                    <td className="py-3 px-2 font-bold text-blue-600 dark:text-blue-300 ">Reolink, Eufy, Tapo</td>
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
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Ce fac dacă se descarcă bateria încuietorii smart?", "What if my smart lock battery runs out?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Avertizările și metodele de acces de rezervă diferă între modele. Verifică manualul și păstrează la îndemână metoda mecanică sau de alimentare de urgență prevăzută de producător.", "Low-battery alerts and backup access options vary by model. Check the manual and keep the manufacturer’s mechanical or emergency power option available.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                <h4 className="text-xs font-black text-zinc-950 dark:text-white">{tr("Sunt încuietorile smart sigure?", "Are smart locks secure?")}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                  {tr("Nicio încuietoare nu este sigură doar pentru că folosește criptare. Actualizează firmware-ul, folosește parole unice și autentificare puternică și verifică atât certificările, cât și rezistența mecanică a ușii și cilindrului.", "Encryption alone doesn’t make a lock secure. Keep its firmware updated, use unique credentials and strong authentication, and check both its certifications and the physical strength of the door and cylinder.")}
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
              {tr("Dispozitivele smart pot completa securitatea locuinței, dar nu înlocuiesc măsurile fizice și obiceiurile sigure. Configurează alerte, acces de rezervă și actualizări înainte să te bazezi pe automatizări.", "Smart devices can complement home security, but they don’t replace physical safeguards and good habits. Set up alerts, backup access, and updates before relying on automations.")}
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
            <h4 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-100">{tr("Termostate smart și consum mai eficient", "Smart thermostats and more efficient energy use")}</h4>
          </div>

          <Link
            href="/smarthome/termostate-si-climatizare"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-950 text-white font-black text-xs hover:bg-zinc-800 transition-all shadow-md group"
          >
            <span>{tr("Continuă la lecția 08", "Continue to lesson 08")}</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#facc15]" />
          </Link>
        </motion.div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
