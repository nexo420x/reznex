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
  Terminal,
  ShieldAlert,
  Lock,
  Layers,
  Code2,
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



// ─── Pagina Lecției 4 ────────────────────────────────────────────────────────

export default function Lesson4Page() {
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
              {tr("Lecția 04", "Lesson 04")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-200 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08]">
              {tr("Criptografie și exploatare", "Cryptography and exploitation")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("8 minute de lectură", "8-minute read")}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
            {tr("MIFARE Classic și atacurile Nested/DarkSide", "MIFARE Classic and Nested/DarkSide attacks")}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1 dark:text-zinc-400">
            {tr("\"Un seif cu o încuietoare învechită: anumite defecte pot dezvălui indicii despre combinație.\"", "\"A safe with an outdated lock: certain flaws can reveal clues about the combination.\"")}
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
            {tr("Înțelegi vulnerabilitățile Crypto1 și ale autentificării MIFARE Classic.", "Understand weaknesses in Crypto1 and MIFARE Classic authentication.")}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Structura memoriei: sectoare, blocuri și cheile A/B.", "Memory layout: sectors, blocks, and Key A / Key B.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("De ce Crypto1 este considerat nesigur.", "Why Crypto1 is considered insecure.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Prezentare generală a atacului DarkSide.", "An overview of the DarkSide attack.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Prezentare generală a atacului Nested.", "An overview of the Nested attack.")}</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              {tr("Spre deosebire de tagurile simple de 125 kHz, cardurile ", "Unlike basic 125 kHz tags, ")}<span>{tr("MIFARE Classic (13,56 MHz)", "MIFARE Classic (13.56 MHz)")}</span>{tr(" au sectoare de memorie protejate prin chei.", " cards use memory sectors protected by keys.")}
            </p>
            <p>
              {tr("Totuși, designul criptografic Crypto1 are vulnerabilități cunoscute. În anumite condiții, tehnici precum ", "However, the Crypto1 cryptographic design has known weaknesses. Under certain conditions, techniques such as ")}<span>DarkSide</span>{tr(" și ", " and ")}<span>Nested</span>{tr(" pot compromite cheile. Testarea trebuie limitată la carduri și sisteme pentru care ai permisiune.", " can compromise keys. Testing should be limited to cards and systems you are authorized to assess.")}
            </p>
          </div>

          <hr className="border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Layers className="h-5 w-5 text-amber-500" />
              <span>{tr("1. Structura memoriei: cum arată un card MIFARE Classic 1K", "1. Memory layout: what’s inside a MIFARE Classic 1K card?")}</span>
            </h2>

            <p>
              {tr("Un card MIFARE Classic 1K are 1.024 de octeți de memorie, împărțiți în ", "A MIFARE Classic 1K card has 1,024 bytes of memory split into ")}<span>{tr("16 sectoare", "16 sectors")}</span>{tr(". Fiecare sector are patru blocuri de date; ultimul este blocul trailer al sectorului.", ". Each sector has four data blocks; the last is the sector trailer.")}
            </p>

            <div className="bg-zinc-900 text-white p-5 rounded-3xl space-y-3 border border-zinc-800 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-black uppercase text-amber-400">
                <Code2 className="h-4 w-4" />
                <span>{tr("Structura blocului trailer", "Sector trailer layout")}</span>
              </div>
              <p className="text-zinc-300">
                {tr("Blocul trailer conține două chei de acces de 48 de biți și biți de condiții pentru accesul la memorie:", "The sector trailer contains two 48-bit access keys and access-condition bits:")}
              </p>
              <div className="grid grid-cols-3 gap-2 font-mono text-[11px] text-center bg-black/50 p-3 rounded-xl border border-zinc-800">
                <div className="p-2 bg-amber-500/20 text-amber-300 rounded border border-amber-500/40">
                  {tr("Cheia A (6 octeți)", "Key A (6 bytes)")}
                </div>
                <div className="p-2 bg-zinc-800 text-zinc-300 rounded border border-zinc-700">
                  {tr("Biți de acces (4 octeți)", "Access bits (4 bytes)")}
                </div>
                <div className="p-2 bg-amber-500/20 text-amber-300 rounded border border-amber-500/40">
                  {tr("Cheia B (6 octeți)", "Key B (6 bytes)")}
                </div>
              </div>
            </div>

            <p>
              {tr("Pentru a accesa datele unui sector, cititorul trebuie să se autentifice cu ", "To access a sector’s data, the reader must authenticate with ")}<span>{tr("cheia A", "Key A")}</span>{tr(" sau ", " or ")}<span>{tr("cheia B", "Key B")}</span>{tr(" prin protocolul care folosește cifrul ", " through the protocol that uses the ")}<span>Crypto1</span>.
            </p>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-500" />
              <span>{tr("2. Punctul slab: Crypto1 și generatorul pseudoaleator vulnerabil", "2. The weak point: Crypto1 and a predictable pseudo-random generator")}</span>
            </h2>

            <p>
              {tr("Cifrul ", "The ")}<span>Crypto1</span>{tr(" folosește o cheie de 48 de biți și are vulnerabilități documentate, inclusiv probleme legate de generarea numerelor pseudoaleatoare și de răspunsurile protocolului.", " cipher uses a 48-bit key and has documented weaknesses, including issues with pseudo-random number generation and protocol responses.")}
            </p>

            <ul className="space-y-2 bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-2xl text-xs sm:text-sm dark:bg-zinc-900">
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>{tr("Generator pseudoaleator previzibil (PRNG):", "Predictable pseudo-random generator (PRNG):")}</strong> {tr("Unele variante ale protocolului pot dezvălui nonce-uri previzibile, ceea ce slăbește autentificarea.", "Some protocol variants can reveal predictable nonces, weakening authentication.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span><strong>{tr("Răspunsuri observabile la erori:", "Observable error responses:")}</strong> {tr("Răspunsurile protocolului pot furniza indicii despre implementare și pot contribui la unele atacuri.", "Protocol responses may reveal implementation details and contribute to certain attacks.")}</span>
              </li>
            </ul>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" />
              <span>{tr("3. DarkSide: atac asupra autentificării", "3. DarkSide: an attack on authentication")}</span>
            </h2>

            <p>
              {tr("DarkSide este o tehnică de cercetare care exploatează slăbiciuni ale anumitor implementări MIFARE Classic.", "DarkSide is a research technique that exploits weaknesses in certain MIFARE Classic implementations.")}
            </p>

            <p>
              {tr("În termeni generali, atacul analizează comportamentul de autentificare și răspunsurile cardului. Detaliile depind de versiunea cardului și de instrumentele de cercetare folosite.", "At a high level, the attack analyzes authentication behavior and card responses. The details depend on the card version and research tools used.")}
            </p>

            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 ">
                <Lightbulb className="h-4 w-4" />
                <span>{tr("DarkSide, pe scurt", "DarkSide in brief")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("Imaginează-ți o încuietoare care oferă indicii prin felul în care răspunde la încercări. Analiza acestor răspunsuri poate ajuta cercetătorii să demonstreze de ce protocolul este slab.", "Imagine a lock that gives clues through the way it responds to attempts. Analyzing those responses can help researchers demonstrate why the protocol is weak.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Unlock className="h-5 w-5 text-amber-500" />
              <span>{tr("4. Atacul Nested și autentificarea imbricată", "4. The Nested attack and nested authentication")}</span>
            </h2>

            <p>
              {tr("Unele variante ale atacului Nested presupun că cercetătorul cunoaște deja o cheie validă pentru un card de test. Nu testa carduri sau sisteme fără permisiunea proprietarului.", "Some variants of the Nested attack assume the researcher already knows a valid key for a test card. Do not test cards or systems without the owner’s permission.")}
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Contextul de test:", "Test context:")}</strong>
                  <span className="text-zinc-300">{tr("Cercetătorii analizează comportamentul autentificării în condiții controlate, pe un card de test.", "Researchers analyze authentication behavior under controlled conditions on a test card.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Autentificarea imbricată:", "Nested authentication:")}</strong>
                  <span className="text-zinc-300">{tr("Unele variante profită de predictibilitatea nonce-urilor și de tranzițiile dintre sectoare pentru a analiza protocolul.", "Some variants exploit predictable nonces and sector transitions to analyze the protocol.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Analiza vulnerabilității:", "Assess the weakness:")}</strong>
                  <span className="text-zinc-300">{tr("Cercetătorii măsoară dacă aceste slăbiciuni pot compromite securitatea cheilor în versiunea testată.", "Researchers assess whether these weaknesses could compromise key security in the version under test.")}</span>
                </div>
              </li>
            </ol>
          </section>

          {/* CASATĂ AVERTISMENT LEGAL */}
          <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-300 " />
              <span>{tr("Siguranță și autorizare", "Safety and authorization")}</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-300/90">
              {tr("Analizează doar carduri și sisteme pe care le deții sau pentru care ai permisiune explicită. Accesul neautorizat poate încălca legea și regulile proprietarului.", "Analyze only cards and systems you own or have explicit permission to test. Unauthorized access may violate the law and the owner’s rules.")}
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
                <span><strong>MIFARE Classic 1K</strong> {tr("organizează memoria în 16 sectoare, protejate prin Crypto1.", "organizes memory into 16 sectors protected by Crypto1.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span><strong>DarkSide</strong> {tr("exploatează slăbiciuni cunoscute ale autentificării și ale generatorului pseudoaleator.", "exploits known weaknesses in authentication and the pseudo-random generator.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span><strong>Nested</strong> {tr("poate exploata anumite vulnerabilități când cheia unui sector este deja cunoscută.", "can exploit certain weaknesses when a sector key is already known.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Din cauza vulnerabilităților cunoscute, MIFARE Classic nu este potrivit pentru sisteme noi care necesită securitate puternică.", "Because of its known weaknesses, MIFARE Classic is not suitable for new systems that require strong security.")}</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/clonare-interfon-125khz"
            className="text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            {tr("← Înapoi la lecția 03", "← Back to lesson 03")}
          </Link>

          <Link
            href="/rfid/flipper-zero-rfid"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>{tr("Treci la lecția 05: Flipper Zero", "Go to lesson 05: Flipper Zero")}</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
