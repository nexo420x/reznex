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
  Cpu,
  Clock,
  ChevronRight,
  ChevronLeft,
  Unlock,
  Zap,
  AlertTriangle,
  Lightbulb,
  Key,
  CheckCircle2,
  HelpCircle,
  Copy,
  Terminal,
  ShieldX,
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



// ─── Pagina Lecției 3 ────────────────────────────────────────────────────────

export default function Lesson3Page() {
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
              {tr("Lecția 03", "Lesson 03")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-200 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08]">
              {tr("Clonare și atacuri", "Cloning and attacks")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("7 minute de lectură", "7-minute read")}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
            {tr("Anatomia clonării: cartele de interfon (125 kHz)", "How access card cloning works (125 kHz)")}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1 dark:text-zinc-400">
            {tr("\"Ca o cheie din plastilină: cipul EM4100 își transmite identificatorul în clar oricui îl ascultă.\"", "\"Like a key made of modelling clay: the EM4100 chip broadcasts its ID in the clear to anyone listening.\"")}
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
            <span>{tr("Ce înveți în lecția asta:", "What you’ll learn:")}</span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("De ce sistemele de 125 kHz nu oferă protecție criptografică.", "Why 125 kHz systems provide no cryptographic protection.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Cum funcționează cipul EM4100 și de ce este read-only.", "How the EM4100 chip works and why it is read-only.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Cum poate un cip T5577 rescriibil să emuleze un tag compatibil.", "How a rewritable T5577 chip can emulate a compatible tag.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Cum copiază datele un dispozitiv de testare precum Flipper Zero.", "How a testing device such as Flipper Zero can copy tag data.")}</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              {tr("Poate ai văzut la un centru de copiat chei un anunț de genul: ", "You may have seen a key-cutting shop advertise something like ")}<span>{tr("Copiem cartele de interfon pe loc – 10 lei", "Access cards copied while you wait – 10 lei")}</span>{tr(". Te-ai întrebat de ce procesul este atât de rapid și de ce nu ți se cere aprobarea administratorului blocului?", ". Ever wondered why the process is so quick and why no building manager’s approval is requested?")}
            </p>
            <p>
              {tr("În această lecție explicăm cum funcționează una dintre tehnologiile de acces fără contact întâlnite în România și în alte țări: ", "This lesson explains how one widely used contactless access technology works: ")}<span>{tr("frecvența de 125 kHz", "125 kHz")}</span>.
            </p>
          </div>

          <hr className="border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <ShieldX className="h-5 w-5 text-amber-500" />
              <span>{tr("1. De ce sistemele de 125 kHz sunt ușor de copiat?", "1. Why are 125 kHz systems easy to copy?")}</span>
            </h2>

            <p>
              {tr("Multe sisteme de acces de bază folosesc cipuri din familia ", "Many basic access systems use chips from the ")}<span>EM4100 / EM4102 / TK4100</span>{tr(". Acestea au fost proiectate pentru identificare simplă și cost redus.", " family. They were designed for simple identification at low cost.")}
            </p>

            <p>
              {tr("Aceste cipuri nu autentifică cititorul și nu criptează identificatorul transmis. După ce primesc energie prin inducție, trimit identificatorul lor unic (", "These chips do not authenticate the reader or encrypt the identifier they send. Once powered by induction, they transmit their unique identifier (")}<span>UID</span>{tr(") în clar, prin radio.", ") in the clear over radio.")}
            </p>

            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-300 ">
                <Key className="h-4 w-4" />
                <span>{tr("Termen-cheie: UID (identificator unic)", "Key term: UID (unique identifier)")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("Un cod care identifică tagul. Îl poți privi ca pe un nume rostit cu voce tare: oricine îl poate auzi.", "A code that identifies the tag. Think of it like saying your name out loud: anyone nearby can hear it.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Copy className="h-5 w-5 text-amber-500" />
              <span>{tr("2. Cipul rescriibil T5577", "2. The rewritable T5577 chip")}</span>
            </h2>

            <p>
              {tr("Dacă cipul EM4100 original este ", "If the original EM4100 chip is ")}<span>read-only</span>{tr(" (programat din fabrică și nemodificabil), cum poate fi creată o cartelă nouă cu același cod?", " (factory-programmed and not rewritable), how can a new card be made with the same code?")}
            </p>

            <p>
              {tr("Unele taguri rescriibile, precum ", "Some rewritable tags, such as ")}<span>T5577</span>{tr(" sau EM4305, pot fi configurate pentru a emula anumite tipuri de taguri de 125 kHz în scopuri de testare autorizată.", " or EM4305, can be configured to emulate certain 125 kHz tag types for authorized testing.")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-zinc-500 font-black text-xs uppercase tracking-wider dark:text-zinc-400">
                  <Cpu className="h-4 w-4" />
                  <span>{tr("Cipul original: EM4100", "Original chip: EM4100")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {tr("Are un identificator programat din fabrică. Nu îl poți rescrie, dar un cititor compatibil îl poate citi de la mică distanță.", "It has a factory-programmed identifier. You cannot rewrite it, but a compatible reader can read it at close range.")}
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-amber-500/40 shadow-xs space-y-2 bg-amber-500/5 dark:bg-zinc-900">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider dark:text-amber-300 ">
                  <Zap className="h-4 w-4" />
                  <span>{tr("Tag rescriibil: T5577", "Rewritable tag: T5577")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {tr("Poate fi configurat să transmită anumite formate compatibile. Folosește astfel de taguri numai în teste autorizate și în sisteme pe care ai dreptul să le administrezi.", "It can be configured to transmit certain compatible formats. Use these tags only for authorized testing and on systems you are allowed to administer.")}
                </p>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Terminal className="h-5 w-5 text-amber-500" />
              <span>{tr("3. Cum funcționează copierea unui tag", "3. How tag copying works")}</span>
            </h2>

            <p>
              {tr("La nivel conceptual, procesul are trei etape:", "At a high level, the process has three stages:")}
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Citirea:", "Read:")}</strong>
                  <span className="text-zinc-300">{tr("Un cititor compatibil interoghează tagul, iar acesta transmite identificatorul. Un instrument de testare îl poate înregistra.", "A compatible reader queries the tag, which sends its identifier. A testing tool can record it.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Configurarea tagului rescriibil:", "Configure the rewritable tag:")}</strong>
                  <span className="text-zinc-300">{tr("Într-un test autorizat, un tag compatibil poate fi configurat pentru a emula formatul analizat.", "In an authorized test, a compatible tag can be configured to emulate the format being studied.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Programarea datelor:", "Program the data:")}</strong>
                  <span className="text-zinc-300">{tr("Datele sunt scrise pe tagul rescriibil compatibil. Un cititor de bază poate să nu distingă între taguri dacă verifică doar identificatorul.", "The data is written to the compatible rewritable tag. A basic reader may not distinguish the tags if it checks only the identifier.")}</span>
                </div>
              </li>
            </ol>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Radio className="h-5 w-5 text-amber-500" />
              <span>{tr("4. Replay și emulare live", "4. Replay and live emulation")}</span>
            </h2>

            <p>
              {tr("Deoarece multe cartele de 125 kHz transmit un identificator fix, unele instrumente de testare pot reproduce semnalul în medii controlate.", "Because many 125 kHz cards send a fixed identifier, some testing tools can reproduce the signal in a controlled environment.")}
            </p>

            <p>
              {tr("Un instrument de analiză poate înregistra identificatorul și poate simula răspunsul tagului în cadrul unui test autorizat. Acest lucru arată de ce sistemele care se bazează doar pe un identificator fix sunt vulnerabile.", "An analysis tool can record the identifier and simulate a tag’s response during an authorized test. This demonstrates why systems that rely only on a fixed identifier are vulnerable.")}
            </p>

            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 ">
                <Lightbulb className="h-4 w-4" />
                <span>{tr("De ce se mai folosesc aceste sisteme?", "Why are these systems still used?")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("Sunt ieftine și ușor de integrat în sisteme de acces simple.", "They are inexpensive and easy to integrate into basic access systems.")}
              </p>
            </div>
          </section>

          {/* CASATĂ AVERTISMENT LEGAL */}
          <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-300 " />
              <span>{tr("Siguranță și autorizare", "Safety and authorization")}</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-300/90">
              {tr("Testează aceste tehnici numai pe sisteme pe care le deții sau pentru care ai permisiune explicită. Copierea unui identificator nu îți acordă dreptul de acces; respectă regulile proprietarului și legislația aplicabilă.", "Test these techniques only on systems you own or have explicit permission to assess. Copying an identifier does not grant access rights; follow the owner’s rules and applicable law.")}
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
                <span>{tr("Unele cartele de 125 kHz transmit prin radio un UID necriptat.", "Some 125 kHz cards transmit an unencrypted UID over radio.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Cipurile EM4100 sunt programate din fabrică și nu pot fi rescrise.", "EM4100 chips are factory-programmed and cannot be rewritten.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Tagurile rescriibile compatibile pot emula unele formate simple de identificare.", "Compatible rewritable tags can emulate some simple identification formats.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Sistemele care verifică doar identificatorul nu se pot baza pe el ca dovadă sigură de identitate.", "Systems that check only the identifier cannot treat it as secure proof of identity.")}</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/cum-functioneaza-tagurile"
            className="text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            {tr("← Înapoi la lecția 02", "← Back to lesson 02")}
          </Link>

          <Link
            href="/rfid/mifare-classic-vulnerabilitati"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>{tr("Treci la lecția 04: Securitate NFC și MIFARE Classic", "Go to lesson 04: NFC and MIFARE Classic security")}</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
