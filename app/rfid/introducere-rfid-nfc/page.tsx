"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import { useLocale } from "@/context/LocaleContext";
import {
  Radio,
  Cpu,
  Clock,
  ChevronRight,
  ChevronLeft,
  Unlock,
  Zap,
  Sparkles,
  Lock,
  AlertTriangle,
  Lightbulb,
  Key,
  Smartphone,
  ShieldAlert,
  CheckCircle2,
  HelpCircle,
  Scan,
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



// ─── Pagina Lecției 1 ────────────────────────────────────────────────────────

export default function Lesson1Page() {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-[#9333ea] selection:text-white relative flex flex-col justify-between`}>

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
            <span className="text-[10px] font-black uppercase tracking-wider bg-[#9333ea] text-white px-3 py-1 rounded-full shadow-xs">
              {tr("Lecția 01", "Lesson 01")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-200 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08]">
              {tr("Fundamente Radio", "Radio fundamentals")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("5 min lectură", "5 min read")}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
            {tr("Ce este RFID vs. NFC?", "RFID vs. NFC: what’s the difference?")}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-[#a855f7] pl-4 py-1 dark:text-zinc-400">
            {tr('„RFID este ca un difuzor care strigă un cod, în timp ce NFC este o șoaptă secretă doar când ești lipit de receptor.”', '“RFID is like a loudspeaker broadcasting a code, while NFC is a private whisper that works only when you’re right next to the reader.”')}
          </p>
        </motion.header>

        {/* BOX WHAT YOU LEARN */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl bg-zinc-950 dark:bg-[#121215] text-white p-6 mb-10 border border-zinc-800 dark:border-white/[0.08] shadow-xl space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-black uppercase text-[#9333ea] dark:text-purple-300 tracking-wider">
            <Unlock className="h-4 w-4 stroke-[2.5]" />
            <span>{tr("Ce înveți în lecția asta:", "What you’ll learn:")}</span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#9333ea] dark:text-purple-300 shrink-0 mt-0.5" />
              <span>{tr("Diferența clară dintre RFID și NFC (fără teorie de manual).", "The difference between RFID and NFC, explained without textbook jargon.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#9333ea] dark:text-purple-300 shrink-0 mt-0.5" />
              <span>{tr("Cele două frecvențe principale: 125 kHz (LF) și 13.56 MHz (HF).", "The two main frequencies: 125 kHz (LF) and 13.56 MHz (HF).")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#9333ea] dark:text-purple-300 shrink-0 mt-0.5" />
              <span>{tr("De ce telefonul citește unele cartele, dar le ignoră pe altele.", "Why your phone can read some cards but ignores others.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#9333ea] dark:text-purple-300 shrink-0 mt-0.5" />
              <span>{tr("De ce contează frecvența când alegi un cititor sau o unealtă hardware.", "Why frequency matters when choosing a reader or hardware tool.")}</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              {tr("Ți-ai lipit vreodată cartela de interfon de telefon și te-ai întrebat de ce nu se întâmplă nimic, în timp ce cardul bancar reacționează instant? Sau de ce uneori poți deschide o barieră de la 2 metri distanță, dar la ușa de la intrare trebuie să lipești plasticul de cititor?", "Have you ever tapped your building fob against your phone and wondered why nothing happens, while a bank card is detected instantly? Or wondered why a car-park barrier opens from two metres away, but your front-door fob has to touch the reader?")}
            </p>
          </div>

          <hr className="border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Radio className="h-5 w-5 text-[#9333ea] dark:text-purple-300" />
              <span>{tr("1. Ce este RFID? (Difuzorul din buzunar)", "1. What is RFID? (The pocket loudspeaker)")}</span>
            </h2>

            <p>
              <strong>RFID</strong> (<strong>Radio-Frequency Identification</strong>, {tr("adică identificare prin frecvență radio", "or radio-frequency identification")}) {tr("este tehnologia-mamă. Conceptul e simplu: ai un cip mic conectat la o antenă (un ", "is the broader technology. The idea is simple: a small chip is connected to an antenna (a ")}<strong>tag</strong>{tr(" sau o cartelă) și un ", " or card) and a ")}<strong>{tr("cititor", "reader")}</strong>{tr(" care trimite unde radio în aer.", " that sends radio waves through the air.")}
            </p>

            <p>
              {tr("Gândește-te la RFID ca la un megafon: cititorul strigă ", "Think of RFID like a megaphone: the reader calls out ")}<em>{tr('„Cine ești?”', '“Who are you?”')}</em>{tr(", iar cartela răspunde ", ", and the card replies ")}<em>{tr('„Sunt tag-ul cu numărul 1024!”', '“I’m tag number 1024!”')}</em>.
            </p>

            <ul className="space-y-2 bg-zinc-50 border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-2xl text-xs sm:text-sm dark:bg-zinc-900">
              <li className="flex items-start gap-2">
                <span className="font-black text-[#9333ea] dark:text-purple-300">•</span>
                <span><strong>{tr("De ce contează practic:", "Why it matters:")}</strong> {tr("RFID este folosit peste tot unde ai nevoie de acces rapid — cartele de bloc, legitimații de muncă, etichete de antifurt din magazine sau cipuri pentru animale.", "RFID is used wherever quick identification matters: building fobs, staff badges, retail anti-theft tags, and pet microchips.")}</span>
              </li>
            </ul>

            {/* CASATĂ TERMEN CHEIE */}
            <div className="rounded-2xl bg-purple-50 border border-purple-200 p-4 space-y-1 text-purple-950 dark:bg-purple-950/30 dark:border-purple-400/25 dark:text-purple-300 ">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#9333ea] dark:text-purple-300">
                <Key className="h-4 w-4" />
                <span>Termen cheie: Tag RFID</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("Un ansamblu format dintr-un microcip și o antenă minusculă. Nu are baterie proprie; se trezește la viață doar când intră în câmpul magnetic creat de cititor.", "A tiny chip and antenna with no battery of its own. It becomes active when it enters the reader’s magnetic field.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-[#9333ea] dark:text-purple-300" />
              <span>{tr("2. Ce este NFC? (Șoapta secretă)", "2. What is NFC? (The private whisper)")}</span>
            </h2>

            <p>
              <strong>NFC</strong> (<strong>Near Field Communication</strong>, {tr("comunicare în câmp apropiat", "near-field communication")}) {tr("este practic un frate mai tânăr și mai deștept al RFID-ului.", "is a newer, more capable branch of RFID.")}
            </p>

            <p>
              {tr("Dacă RFID-ul clasic doar își strigă ID-ul în gura mare, NFC-ul este proiectat pentru distanțe foarte mici (sub 4 cm) și poate purta o conversație în ambele sensuri:", "Where basic RFID may simply broadcast an ID, NFC is designed for very short distances (under 4 cm) and supports two-way communication:")}
            </p>

            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              <li>{tr("Cititorul trimite date, iar tag-ul poate modifica sau procesa informația primită.", "The reader sends data, and the tag can update or process the information it receives.")}</li>
              <li>{tr("Două dispozitive (cum ar fi două telefoane) își pot transmite fișiere sau date de acces.", "Two devices, such as phones, can exchange files or access details.")}</li>
            </ul>

            {/* CASETA PRACTIC */}
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-1 text-emerald-950 dark:bg-emerald-950/30 dark:border-emerald-400/25 dark:text-emerald-300 ">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300 ">
                <Lightbulb className="h-4 w-4" />
                <span>Practic</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("NFC-ul este motivul pentru care poți plăti cu telefonul prin Google Wallet sau Apple Pay. Pentru că distanța de citire e de câțiva centimetri, nimeni nu îți poate fura banii accidental trecând pe lângă tine pe stradă.", "NFC powers phone payments through Google Wallet and Apple Pay. Its short read range helps prevent someone from accidentally reading your card just by walking past you.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-[#9333ea] dark:text-purple-300" />
              <span>{tr("3. Bătălia frecvențelor: 125 kHz vs. 13.56 MHz", "3. The frequency split: 125 kHz vs. 13.56 MHz")}</span>
            </h2>

            <p>
              {tr("Aici se face diferența care te scapă de bătăi de cap când încerci să copiezi sau să testezi un tag. Toate cartelele funcționează pe o anumită frecvență radio:", "This distinction saves a lot of guesswork when identifying or testing a tag. Every card works at a specific radio frequency:")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* CARD 125 KHz */}
              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 dark:text-amber-300 dark:bg-amber-950/30 dark:border-amber-400/25 ">
                    125 kHz (LF)
                  </span>
                  <span className="text-[10px] font-bold text-zinc-400">{tr("Joasă Frecvență", "Low frequency")}</span>
                </div>
                <h4 className="text-sm font-black text-zinc-950 dark:text-white">Cartele de Interfon Vechi</h4>
                <ul className="text-xs font-medium space-y-2 text-zinc-600 dark:text-zinc-400">
                  <li><strong>{tr("Unde o găsești:", "Where you’ll find it:")}</strong> {tr("Interfoane de bloc (Electra, Poptech), bariere parcare.", "Apartment entry systems and car-park barriers.")}</li>
                  <li><strong>{tr("Cum funcționează:", "How it works:")}</strong> {tr("Trimite un cod fix numit ", "It sends a fixed code called ")}<strong>UID</strong> (Unique Identifier). {tr("Nu are criptare.", "It isn’t encrypted.")}</li>
                  <li><strong>{tr("Compatibilitate telefon:", "Phone compatibility:")}</strong> <span className="text-red-600 font-bold dark:text-red-300 ">{tr("ZERO.", "NONE.")}</span> {tr("Telefoanele nu au antene de 125 kHz.", "Phones don’t have 125 kHz antennas.")}</li>
                </ul>
              </div>

              {/* CARD 13.56 MHz */}
              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-[#9333ea] dark:text-purple-300 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200 dark:bg-purple-950/30 dark:border-purple-400/25 ">
                    13.56 MHz (HF)
                  </span>
                  <span className="text-[10px] font-bold text-zinc-400">{tr("Înaltă Frecvență", "High frequency")}</span>
                </div>
                <h4 className="text-sm font-black text-zinc-950 dark:text-white">Carduri Bancare & NFC</h4>
                <ul className="text-xs font-medium space-y-2 text-zinc-600 dark:text-zinc-400">
                  <li><strong>{tr("Unde o găsești:", "Where you’ll find it:")}</strong> {tr("Carduri bancare, transport public (STB), birouri (Mifare).", "Bank cards, public transport passes, and office badges.")}</li>
                  <li><strong>{tr("Cum funcționează:", "How it works:")}</strong> {tr("Stochează date structurate, protejate prin chei criptografice.", "It can store structured data protected by cryptographic keys.")}</li>
                  <li><strong>{tr("Compatibilitate telefon:", "Phone compatibility:")}</strong> <span className="text-emerald-600 font-bold dark:text-emerald-300 ">100%.</span> {tr("Cipul NFC din smartphone e pe 13.56 MHz.", "The NFC chip in a smartphone operates at 13.56 MHz.")}</li>
                </ul>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Scan className="h-5 w-5 text-[#9333ea] dark:text-purple-300" />
              <span>{tr("4. Cum verifici rapid ce fel de cartelă ai în mână?", "4. How to quickly identify a card")}</span>
            </h2>

            <p>
              {tr("Nu ai nevoie de echipamente scumpe ca să afli ce folosește blocul tău. Folosește regula celor doi pași:", "You don’t need expensive equipment to identify your building’s fob. Try these two quick checks:")}
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-[#9333ea] text-white font-black text-xs shrink-0">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Testul cu lanterna (sau lumina puternică):", "The flashlight test:")}</strong>
                  <span className="text-zinc-300">{tr("Lipește cartela de lanterna telefonului. Dacă vezi o antenă circulară groasă cu puține spire pe margine, e de ", "Hold the card up to your phone’s flashlight. A thick circular coil with only a few turns usually indicates ")}<strong>125 kHz</strong>{tr(". Dacă vezi o cale de cupru subțire dreptunghiulară pe toată marginea cardului, e de ", ". A thin rectangular coil running around the card usually indicates ")}<strong>13.56 MHz</strong>.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-[#9333ea] text-white font-black text-xs shrink-0">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Testul NFC cu telefonul:", "The phone NFC test:")}</strong>
                  <span className="text-zinc-300">{tr("Activează NFC-ul pe telefon și lipește cartela de spatele lui. Dacă telefonul piuie sau vibrează, ai o cartelă de ", "Turn on NFC and tap the card against the back of your phone. If it beeps or vibrates, it’s likely a ")}<strong>13.56 MHz</strong>{tr(". Dacă nu reacționează deloc, ai un tag clasic de ", ". If nothing happens, it may be a low-frequency ")}<strong>125 kHz</strong>.</span>
                </div>
              </li>
            </ol>

            {/* CASATĂ AVERTISMENT LEGAL */}
            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-300 " />
                <span>{tr("Atenție / Legal", "Legal notice")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-300/90">
                {tr("Testarea propriilor cartele de acces sau înțelegerea semnalelor radio din locuința ta este perfect legală. Totuși, încercarea de a intercepta, clona sau folosi datele de acces ale altor persoane fără acord explicit constituie acces neautorizat la un sistem informatic (Art. 360 Cod Penal).", "Testing your own access cards and learning about radio signals in your home is lawful. Intercepting, cloning, or using someone else’s access data without permission may constitute unauthorized access under Romanian law (Criminal Code, Article 360).")}
              </p>
            </div>
          </section>

          {/* RECAPITULARE RAPIDĂ */}
          <div className="rounded-3xl bg-zinc-100 dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] p-6 space-y-3 mt-10">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-950 flex items-center gap-2 dark:text-zinc-100">
              <HelpCircle className="h-4 w-4 text-[#9333ea] dark:text-purple-300" />
              <span>{tr("Recapitulare rapidă (Ce ai reținut):", "Quick recap: what you’ve learned")}</span>
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2">
                <span className="text-[#9333ea] dark:text-purple-300 font-black">•</span>
                <span><strong>RFID</strong> {tr("este tehnologia generală de identificare prin undă radio, iar ", "is the broader radio identification technology, while ")}<strong>NFC</strong> {tr("este o ramură specializată de 13.56 MHz pentru distanțe scurte.", "is a short-range branch that uses 13.56 MHz.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9333ea] dark:text-purple-300 font-black">•</span>
                <span><strong>125 kHz (LF)</strong> = {tr("Cartele simple de interfon, necriptate, imposibil de citit direct cu telefonul.", "Basic, unencrypted building fobs that a phone cannot read directly.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9333ea] dark:text-purple-300 font-black">•</span>
                <span><strong>13.56 MHz (HF)</strong> = {tr("Cartele moderne și carduri bancare, securizate/criptate, compatibile direct cu smartphone-ul.", "Modern access cards and bank cards, often secured with encryption and readable by compatible phones.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9333ea] dark:text-purple-300 font-black">•</span>
                <span>{tr("Dacă telefonul tău nu reacționează când atingi o cartelă, înseamnă că aceasta folosește frecvența joasă (125 kHz).", "If your phone doesn’t react when you tap a card, it may use low frequency (125 kHz).")}</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid"
            className="text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors order-2 sm:order-1"
          >
            {tr("← Înapoi la lista de lecții", "← Back to the lesson list")}
          </Link>

          <Link
            href="/rfid/cum-functioneaza-tagurile"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>{tr("Treci la Lecția 02: Cum funcționează o cartelă fără baterie?", "Go to lesson 02: How does a battery-free card work?")}</span>
            <ChevronRight size={16} className="text-[#9333ea] dark:text-purple-300" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
