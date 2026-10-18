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
  Clock,
  ChevronRight,
  ChevronLeft,
  Unlock,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  Cpu,
  Key,
  ShieldCheck,
  Lock,
  Layers,
  FileKey2,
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



// ─── Pagina Lecției 8 ────────────────────────────────────────────────────────

export default function Lesson8Page() {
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
              {tr("Lecția 08", "Lesson 08")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-200 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08]">
              {tr("Protecție practică", "Practical protection")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("6 minute de lectură", "6-minute read")}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
            {tr("MIFARE DESFire: securitate modernă", "MIFARE DESFire: modern security")}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1 dark:text-zinc-400">
            {tr("\"O cartelă cu microprocesor și criptare AES-128 este mult mai greu de copiat decât un simplu tag.\"", "\"A microprocessor-based card using AES-128 is much harder to copy than a basic tag.\"")}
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
            {tr("Înțelegi diferența dintre tagurile simple, fără criptare, și cardurile care pot folosi criptare hardware.", "Understand the difference between basic unencrypted tags and cards that can use hardware-based encryption.")}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300 pt-2 border-t border-zinc-800/80">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("De ce DESFire oferă funcții de securitate peste cele ale MIFARE Classic.", "How DESFire adds security features beyond MIFARE Classic.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Cum funcționează AES-128 și 3DES pe cip.", "How AES-128 and 3DES work on the chip.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Arhitectura cu fișiere și aplicații separate (EV1, EV2, EV3).", "The file system and separate applications (EV1, EV2, EV3).")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Autentificarea mutuală și rolul ei în limitarea copierii și a atacurilor de replay.", "Mutual authentication and how it helps resist copying and replay attacks.")}</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              {tr("Vulnerabilitățile unor tehnologii vechi, precum EM4100 la 125 kHz și MIFARE Classic la 13,56 MHz, au încurajat adoptarea unor carduri cu autentificare și criptare mai puternice.", "Known weaknesses in older technologies, such as 125 kHz EM4100 and 13.56 MHz MIFARE Classic, drove the adoption of cards with stronger authentication and encryption.")}
            </p>
            <p>
              {tr("O astfel de familie este ", "One such family is ")}<span>MIFARE DESFire</span>{tr(". Cardurile includ un microprocesor și funcții criptografice care pot fi folosite de sistemul de acces.", ". These cards include a microprocessor and cryptographic features that an access system can use.")}
            </p>
          </div>

          <hr className="border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Cpu className="h-5 w-5 text-amber-500" />
              <span>{tr("1. De la card de memorie la microprocesor", "1. From memory card to microprocessor")}</span>
            </h2>

            <p>
              {tr("Un card simplu poate expune date dacă folosește chei slabe sau configurări nesigure. Cardurile ", "A basic card may expose data if it uses weak keys or insecure configuration. ")}<span>DESFire</span>{tr(" au un microprocesor și pot folosi algoritmi criptografici standard precum ", "cards have a microprocessor and can use standard cryptographic algorithms such as ")}<span>AES-128</span>, <span>3DES</span>{tr(" și ", " and ")}<span>DES</span>.
            </p>

            <p>
              {tr("AES-128 este un standard public analizat pe scară largă. Securitatea unui sistem depinde însă și de implementare, gestionarea cheilor și configurarea cititorului.", "AES-128 is a public standard that has been extensively reviewed. A system’s security also depends on implementation, key management, and reader configuration.")}
            </p>

            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-300 ">
                <Key className="h-4 w-4" />
                <span>{tr("Ce înseamnă AES-128?", "What does AES-128 mean?")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("Advanced Encryption Standard cu cheie de 128 de biți. O cheie sigură este foarte greu de ghicit prin forță brută, dar protecția reală depinde și de folosirea corectă a algoritmului.", "Advanced Encryption Standard with a 128-bit key. A secure key is impractical to guess by brute force, but real-world protection also depends on using the algorithm correctly.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Lock className="h-5 w-5 text-amber-500" />
              <span>{tr("2. Autentificarea mutuală: ambele părți se verifică", "2. Mutual authentication: both sides verify each other")}</span>
            </h2>

            <p>
              {tr("Unele carduri vechi nu autentificau cititorul înainte de a răspunde. DESFire poate folosi ", "Some older cards did not authenticate the reader before responding. DESFire can use ")}<span>{tr("autentificare mutuală", "mutual authentication")}</span>{tr(" (challenge-response bazat pe AES).", " (AES-based challenge–response).")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-zinc-500 font-black text-xs uppercase tracking-wider dark:text-zinc-400">
                  <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-300 " />
                  <span>{tr("Pasul 1: cardul verifică cititorul", "Step 1: the card verifies the reader")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {tr("Înainte de a permite accesul la date protejate, cardul poate cere cititorului să demonstreze că deține cheia corectă. Dacă verificarea eșuează, accesul este refuzat.", "Before allowing access to protected data, the card can require the reader to prove it holds the correct key. If verification fails, access is denied.")}
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white border border-amber-500/40 shadow-xs space-y-2 bg-amber-500/5 dark:bg-zinc-900">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider dark:text-amber-300 ">
                  <FileKey2 className="h-4 w-4" />
                  <span>{tr("Pasul 2: cititorul verifică cardul", "Step 2: the reader verifies the card")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {tr("Cititorul verifică și cardul. În funcție de configurație, datele sesiunii pot fi protejate prin criptare și un cod de autentificare a mesajului (CMAC).", "The reader verifies the card too. Depending on the configuration, session data can be protected with encryption and a message authentication code (CMAC).")}
                </p>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Layers className="h-5 w-5 text-amber-500" />
              <span>{tr("3. Structură flexibilă de fișiere (EV1, EV2, EV3)", "3. Flexible file structure (EV1, EV2, EV3)")}</span>
            </h2>

            <p>
              {tr("Denumirea DESFire este asociată cu ", "The DESFire name is associated with ")}<span>Dual Interface, DES Encryption, Fast, Innovative, Reliable and Enhanced</span>{tr(". Spre deosebire de cardurile organizate în sectoare fixe, DESFire folosește o structură de aplicații și fișiere.", ". Unlike cards organized into fixed sectors, DESFire uses an application and file structure.")}
            </p>

            <p>
              {tr("Pe același card pot exista aplicații distincte, fiecare cu propriile chei și permisiuni. De exemplu:", "A single card can hold separate applications, each with its own keys and permissions. For example:")}
            </p>

            <ul className="space-y-2 bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-2xl text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 dark:bg-zinc-900">
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span>{tr("Aplicația 1: accesul în clădirea de birouri.", "Application 1: office building access.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span>{tr("Aplicația 2: abonamentul de transport public.", "Application 2: public transit pass.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-amber-500">•</span>
                <span>{tr("Aplicația 3: portofelul electronic al cantinei.", "Application 3: the company cafeteria wallet.")}</span>
              </li>
            </ul>

            <p>
              {tr("Separarea cheilor poate limita accesul fiecărui furnizor la propria aplicație, dacă sistemul este configurat corect.", "Separate keys can restrict each provider to its own application when the system is configured correctly.")}
            </p>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-500" />
              <span>{tr("4. Cât de ușor se pot copia cardurile MIFARE DESFire?", "4. How easy is it to copy MIFARE DESFire cards?")}</span>
            </h2>

            <p>
              {tr("Un UID copiat nu este, de unul singur, suficient pentru a reproduce un card configurat cu autentificare criptografică.", "Copying a UID alone is not enough to reproduce a card configured for cryptographic authentication.")}
            </p>

            <p>
              {tr("Cheile AES sunt proiectate să rămână protejate în cip și nu sunt expuse printr-o citire obișnuită. Un instrument de analiză poate totuși identifica datele publice, precum UID-ul, sau informațiile necriptate, dacă există.", "AES keys are designed to remain protected inside the chip and are not exposed by a normal read. An analysis tool may still identify public data, such as the UID, or any information left unencrypted.")}
            </p>

            <p>
              {tr("Dacă cititorul verifică autentificarea criptografică și nu doar UID-ul, un tag care reproduce numai UID-ul ar trebui respins. Rezultatul depinde de configurarea cititorului și a cardului.", "If the reader checks cryptographic authentication rather than only the UID, a tag that reproduces just the UID should be rejected. The result depends on how the reader and card are configured.")}
            </p>

            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 ">
                <Lightbulb className="h-4 w-4" />
                <span>{tr("O configurare care slăbește securitatea", "A configuration that weakens security")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("Dacă sistemul verifică doar UID-ul public și ignoră autentificarea criptografică, pierde o parte importantă din protecția oferită de DESFire. Verifică cerințele și configurarea sistemului.", "If a system checks only the public UID and skips cryptographic authentication, it loses an important part of DESFire’s protection. Check the system requirements and configuration.")}
              </p>
            </div>
          </section>

          {/* CASATĂ AVERTISMENT / LEGAL */}
          <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-300 " />
              <span>{tr("Notă pentru audit", "Audit note")}</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-300/90">
              {tr("Într-un audit autorizat, verifică dacă cititorul efectuează autentificarea criptografică necesară sau se bazează doar pe UID-ul public.", "During an authorized audit, check whether the reader performs the required cryptographic authentication or relies only on the public UID.")}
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
                <span>{tr("Cardurile ", "")}<strong>MIFARE DESFire</strong>{tr(" pot folosi un microprocesor cu funcții criptografice hardware, inclusiv ", " cards can use a microprocessor with hardware cryptographic features, including ")}<span>AES-128</span>.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Autentificarea mutuală permite cardului și cititorului să se verifice înainte de schimbul de date protejate.", "Mutual authentication lets the card and reader verify each other before exchanging protected data.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Cheile sunt proiectate să rămână protejate în cip; securitatea depinde și de implementare și configurare.", "Keys are designed to remain protected in the chip; security also depends on implementation and configuration.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Un singur card poate găzdui mai multe aplicații cu chei și permisiuni separate.", "One card can host multiple applications with separate keys and permissions.")}</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/relay-attack-automotive"
            className="text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            {tr("← Înapoi la lecția 07", "← Back to lesson 07")}
          </Link>

          <Link
            href="/rfid/ghid-protectie-rfid"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>{tr("Treci la lecția 09: Cum îți protejezi cardurile și accesul", "Go to lesson 09: Protecting your cards and access")}</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
