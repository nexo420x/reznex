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
  Radio,
  Clock,
  ChevronRight,
  ChevronLeft,
  Unlock,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  Terminal,
  Smartphone,
  HardDrive,
  Activity,
  Layers,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

// ─── Animații ────────────────────────────────────────────────────────────────

const premiumScrollReveal: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

// ─── Background Logo Reznex ──────────────────────────────────────────────────



// ─── Pagina Lecției 5 ────────────────────────────────────────────────────────

export default function Lesson5Page() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-amber-500 selection:text-white relative flex flex-col justify-between`}>

      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        
        {/* NAVIGARE ÎNAPOI */}
        <div className="mb-6">
          <Link
            href="/rfid"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors bg-white/80 dark:bg-[#121215]/80 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white px-3.5 py-2 rounded-full shadow-xs"
          >
            <ChevronLeft size={14} />
            <span>{tr("Înapoi la toate lecțiile RFID", "Back to all RFID lessons")}</span>
          </Link>
        </div>

        {/* HEADER LECȚIE */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={premiumScrollReveal}
          className="space-y-4 mb-8"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-zinc-950 px-3 py-1 rounded-full shadow-xs dark:text-zinc-950">
              {tr("Lecția 05", "Lesson 05")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-200 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08]">
              {tr("Clonare și atacuri", "Cloning and attacks")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("6 minute de lectură", "6-minute read")}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
            {tr("Flipper Zero și hardware RFID portabil", "Flipper Zero and portable RFID hardware")}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1 dark:text-zinc-400">
            {tr("\"Un instrument portabil care poate analiza și emula semnale de joasă și înaltă frecvență.\"", "\"A portable tool for analyzing and emulating low- and high-frequency signals.\"")}
          </p>
        </motion.header>

        {/* BOX WHAT YOU LEARN */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white p-6 mb-10 border border-zinc-800 dark:border-white/[0.08] shadow-xl space-y-3 relative overflow-hidden"
        >
          <div className="flex items-center gap-2 text-xs font-black uppercase text-amber-400 tracking-wider">
            <Unlock className="h-4 w-4 stroke-[2.5]" />
            <span>{tr("Ce înveți din asta:", "What you’ll learn:")}</span>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-zinc-300 leading-relaxed">
            {tr("Înțelegi conceptele de citire și emulare RFID/NFC și cum sunt gestionate datele de test.", "Learn the basics of RFID/NFC reading and emulation, and how test data is handled.")}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Cele două antene RFID din Flipper (125 kHz LF și 13,56 MHz HF).", "The Flipper’s two RFID antennas (125 kHz LF and 13.56 MHz HF).")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Modul în care dispozitivul emulează răspunsul unui tag.", "How the device emulates a tag’s response.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Cum sunt stocate fișierele de test (.rfid / .nfc).", "How test files are stored (.rfid / .nfc).")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Comparație între Flipper Zero, Proxmark3 și cititoarele portabile simple.", "A comparison of Flipper Zero, Proxmark3, and basic handheld readers.")}</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              {tr("Până nu demult, analiza sau emularea semnalelor de acces necesita plăci de dezvoltare, antene externe și un laptop. Dispozitive precum ", "Until recently, analyzing or emulating access signals often meant using development boards, external antennas, and a laptop. Devices such as ")}<span>Flipper Zero</span>{tr(" au făcut aceste instrumente mai ușor de transportat.", " have made these tools more portable.")}
            </p>
            <p>
              {tr("Dispozitivul combină funcții de citire și emulare pentru mai multe tehnologii RFID, utile în testarea autorizată a sistemelor de control acces.", "The device combines reading and emulation features for several RFID technologies, useful when testing access-control systems with permission.")}
            </p>
          </div>

          <hr className="border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Layers className="h-5 w-5 text-amber-500" />
              <span>{tr("1. Hardware: două antene", "1. Hardware: two antennas")}</span>
            </h2>

            <p>
              {tr("Flipper Zero folosește două antene diferite pentru benzi RFID distincte:", "Flipper Zero uses two different antennas for separate RFID bands:")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider dark:text-amber-300 ">
                  <Radio className="h-4 w-4" />
                  <span>{tr("Antena de 125 kHz (LF RFID)", "125 kHz antenna (LF RFID)")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {tr("O bobină cu inductanță mare, amplasată în partea de jos a carcasei, pentru tehnologii compatibile de joasă frecvență.", "A high-inductance coil near the bottom of the case, for compatible low-frequency technologies.")}
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider dark:text-amber-300 ">
                  <Smartphone className="h-4 w-4" />
                  <span>{tr("Antena de 13,56 MHz (NFC / HF)", "13.56 MHz antenna (NFC / HF)")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {tr("O antenă integrată pe placa de circuit și un cip radio dedicat permit comunicarea cu anumite carduri NFC și taguri compatibile.", "An antenna integrated into the circuit board and a dedicated radio chip enable communication with some NFC cards and compatible tags.")}
                </p>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Activity className="h-5 w-5 text-amber-500" />
              <span>{tr("2. Cum funcționează emularea în timp real?", "2. How does real-time emulation work?")}</span>
            </h2>

            <p>
              {tr("Când selectezi opțiunea ", "When you select ")}<span>Emulate</span>{tr(" pe Flipper Zero, dispozitivul trece din modul de citire în modul de emulare a unui tag compatibil.", " on Flipper Zero, the device switches from reading to emulating a compatible tag.")}
            </p>

            <p>
              {tr("În apropierea unui cititor, câmpul acestuia poate alimenta antena. Microcontrolerul sincronizează răspunsul și controlează circuitul radio conform formatului emulat.", "Near a reader, its field can power the antenna. The microcontroller synchronizes the response and controls the radio circuit according to the emulated format.")}
            </p>

            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 ">
                <Lightbulb className="h-4 w-4" />
                <span>{tr("Ce este un dump de date?", "What is a data dump?")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("Un fișier de test salvat pe cardul microSD, de obicei cu extensia .rfid sau .nfc. Poate conține identificatori sau date citite, în funcție de tehnologie și de permisiunile disponibile. Tratează-l ca pe o informație sensibilă și nu îl distribui fără autorizare.", "A test file saved to the microSD card, usually with an .rfid or .nfc extension. Depending on the technology and available permissions, it may contain identifiers or readable data. Treat it as sensitive and do not share it without authorization.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Terminal className="h-5 w-5 text-amber-500" />
              <span>{tr("3. Flux de lucru: de la citire la emulare", "3. Workflow: from reading to emulation")}</span>
            </h2>

            <p>
              {tr("Într-un test autorizat, analiza unui tag poate urma acești pași generali:", "For an authorized test, tag analysis can follow these general steps:")}
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Identificarea tehnologiei:", "Identify the technology:")}</strong>
                  <span className="text-zinc-300">{tr("Dispozitivul detectează dacă tagul folosește o tehnologie compatibilă de joasă sau înaltă frecvență și afișează datele pe care le poate citi.", "The device detects whether the tag uses a compatible low- or high-frequency technology and displays the data it can read.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Evaluarea protecției (NFC):", "Assess protection (NFC):")}</strong>
                  <span className="text-zinc-300">{tr("Unele carduri vechi pot avea vulnerabilități cunoscute. Evaluează-le numai într-un mediu de testare autorizat și fără a accesa datele altor persoane.", "Some older cards may have known weaknesses. Assess them only in an authorized test environment and without accessing anyone else’s data.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Gestionarea datelor de test:", "Handle test data:")}</strong>
                  <span className="text-zinc-300">{tr("Păstrează orice fișier de captură în siguranță. Emularea se face numai pe echipamente proprii sau cu permisiune explicită.", "Keep any capture files secure. Emulate only on equipment you own or have explicit permission to test.")}</span>
                </div>
              </li>
            </ol>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <HardDrive className="h-5 w-5 text-amber-500" />
              <span>{tr("4. Flipper Zero sau Proxmark3: ce instrument ți se potrivește?", "4. Flipper Zero or Proxmark3: which tool fits the job?")}</span>
            </h2>

            <p>
              {tr("Flipper Zero este compact și ușor de folosit, dar nu înlocuiește instrumentele de laborator folosite pentru analize avansate:", "Flipper Zero is compact and easy to use, but it does not replace lab tools used for advanced analysis:")}
            </p>

            <div className="p-5 rounded-3xl bg-zinc-100 dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] space-y-3 text-xs sm:text-sm font-medium">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/[0.08] pb-2">
                <span className="font-black text-zinc-950 dark:text-white">{tr("Dispozitiv", "Device")}</span>
                <span className="font-black text-zinc-950 dark:text-white">{tr("Avantaje", "Strengths")}</span>
                <span className="font-black text-zinc-950 dark:text-white">{tr("Limitări", "Limitations")}</span>
              </div>
              
              <div className="flex items-center justify-between py-1 border-b border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]">
                <span className="font-bold text-amber-700 dark:text-amber-300 ">Flipper Zero</span>
                <span className="text-zinc-600 dark:text-zinc-400">{tr("Portabil, ecran integrat, funcții de emulare", "Portable, built-in screen, emulation features")}</span>
                <span className="text-zinc-500 dark:text-zinc-400">{tr("Capacități limitate pentru analize avansate", "Limited for advanced analysis")}</span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]">
                <span className="font-bold text-zinc-900 dark:text-zinc-100">Proxmark3 Easy/RDV4</span>
                <span className="text-zinc-600 dark:text-zinc-400">{tr("Analiză RF detaliată, capabilități avansate de testare", "Detailed RF analysis and advanced testing capabilities")}</span>
                <span className="text-zinc-500 dark:text-zinc-400">{tr("Necesită computer și configurare", "Requires a computer and setup")}</span>
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="font-bold text-zinc-700 dark:text-zinc-300">{tr("Cititoare portabile simple", "Basic handheld readers")}</span>
                <span className="text-zinc-600 dark:text-zinc-400">{tr("Cost redus și utilizare simplă", "Low cost and simple to use")}</span>
                <span className="text-zinc-500 dark:text-zinc-400">{tr("Suport limitat pentru tehnologii de 125 kHz, fără funcții de analiză", "Limited support for 125 kHz tags, with few analysis features")}</span>
              </div>
            </div>
          </section>

          {/* CASATĂ AVERTISMENT LEGAL */}
          <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-300 " />
              <span>{tr("Siguranță și autorizare", "Safety and authorization")}</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-300/90">
              {tr("Folosește aceste funcții doar pe sisteme pe care le deții sau pentru care ai permisiune explicită. Nu copia și nu emula carduri de acces ale altor persoane. Respectă regulile proprietarului și legislația aplicabilă.", "Use these features only on systems you own or have explicit permission to test. Do not copy or emulate other people’s access cards. Follow the owner’s rules and applicable law.")}
            </p>
          </div>

          {/* RECAPITULARE RAPIDĂ */}
          <div className="rounded-3xl bg-zinc-100 dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] p-6 space-y-3 mt-10">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-950 flex items-center gap-2 dark:text-zinc-100">
              <HelpCircle className="h-4 w-4 text-amber-500" />
              <span>{tr("Recapitulare rapidă (ce ai reținut):", "Quick recap (what you learned):")}</span>
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span><span>Flipper Zero</span> {tr("include antene pentru 125 kHz (LF) și 13,56 MHz (HF/NFC).", "includes antennas for 125 kHz (LF) and 13.56 MHz (HF/NFC).")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span><span>{tr("Emularea", "Emulation")}</span> {tr("permite dispozitivului să simuleze un tag compatibil în fața cititorului.", "lets the device simulate a compatible tag to a reader.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Fișierele de test pot fi păstrate pe cardul SD. Tratează datele capturate ca informații sensibile.", "Test files can be stored on the SD card. Treat captured data as sensitive information.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Flipper Zero este practic, dar nu înlocuiește instrumentele dedicate, precum Proxmark3, pentru analiza avansată.", "Flipper Zero is convenient, but it does not replace dedicated tools such as Proxmark3 for advanced analysis.")}</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/mifare-classic-vulnerabilitati"
            className="text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            {tr("← Înapoi la lecția 04", "← Back to lesson 04")}
          </Link>

          <Link
            href="/rfid/nfc-plati-telefon"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>{tr("Treci la lecția 06: Securitatea NFC la plățile cu telefonul", "Go to lesson 06: NFC security for phone payments")}</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
