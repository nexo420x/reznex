"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Inter } from "next/font/google";
import Navbar from "@/src/components/Navbar";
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

function ReznexBackgroundLogo() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
      <div 
        className="absolute inset-0 opacity-[0.015]" 
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], scale: [1, 1.04, 1] }}
        transition={{
          rotate: { duration: 140, repeat: Infinity, ease: "linear" },
          scale: { duration: 16, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-[800px] h-[800px] sm:w-[1000px] sm:h-[1000px] relative opacity-[0.015] grayscale mix-blend-multiply"
      >
        <Image src="/vercel.svg" alt="Reznex Background" fill priority className="object-contain" />
      </motion.div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#a855f7]/10 blur-[160px] rounded-full" />
    </div>
  );
}

// ─── Pagina Lecției 1 ────────────────────────────────────────────────────────

export default function Lesson1Page() {
  return (
    <div className={`${inter.variable} min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans selection:bg-[#a855f7] selection:text-white relative flex flex-col justify-between`}>
      <ReznexBackgroundLogo />
      <Navbar />

      <main className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full flex-1">
        
        {/* NAVIGARE ÎNAPOI */}
        <div className="mb-6">
          <Link
            href="/rfid"
            className="inline-flex items-center gap-2 text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors bg-white/80 border border-zinc-200/80 px-3.5 py-2 rounded-full shadow-xs"
          >
            <ChevronLeft size={14} />
            <span>Înapoi la toate lecțiile RFID</span>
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
            <span className="text-[10px] font-black uppercase tracking-wider bg-[#a855f7] text-white px-3 py-1 rounded-full shadow-xs">
              Lecția 01
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-800 px-3 py-1 rounded-full border border-zinc-200/60">
              Fundamente Radio
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              <span>5 min lectură</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-tight">
            Ce este RFID vs. NFC?
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-[#a855f7] pl-4 py-1">
            "RFID este ca un difuzor care strigă un cod, în timp ce NFC este o șoaptă secretă doar când ești lipit de receptor."
          </p>
        </motion.header>

        {/* BOX WHAT YOU LEARN */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl bg-zinc-950 text-white p-6 mb-10 border border-zinc-800 shadow-xl space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-black uppercase text-[#a855f7] tracking-wider">
            <Unlock className="h-4 w-4 stroke-[2.5]" />
            <span>Ce înveți în lecția asta:</span>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#a855f7] shrink-0 mt-0.5" />
              <span>Diferența clară dintre RFID și NFC (fără teorie de manual).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#a855f7] shrink-0 mt-0.5" />
              <span>Cele două frecvențe principale: 125 kHz (LF) și 13.56 MHz (HF).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#a855f7] shrink-0 mt-0.5" />
              <span>De ce telefonul citi unele cartele, dar le ignoră pe altele.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#a855f7] shrink-0 mt-0.5" />
              <span>De ce contează frecvența când alegi un cititor sau o unealtă hardware.</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              Ți-ai lipit vreodată cartela de interfon de telefon și te-ai întrebat de ce nu se întâmplă nimic, în timp ce cardul bancar reacționează instant? Sau de ce uneori poți deschide o barieră de la 2 metri distanță, dar la ușa de la intrare trebuie să lipești plasticul de cititor?
            </p>
          </div>

          <hr className="border-zinc-200/80" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Radio className="h-5 w-5 text-[#a855f7]" />
              <span>1. Ce este RFID? (Difuzorul din buzunar)</span>
            </h2>

            <p>
              <strong>RFID</strong> (<strong>Radio-Frequency Identification</strong>, adică identificare prin frecvență radio) este tehnologia-mamă. Conceptul e simplu: ai un cip mic conectat la o antenă (un <strong>tag</strong> sau o cartelă) și un <strong>cititor</strong> care trimite unde radio în aer.
            </p>

            <p>
              Gândește-te la RFID ca la un megafon: cititorul strigă <em>"Cine ești?"</em>, iar cartela răspunde <em>"Sunt tag-ul cu numărul 1024!"</em>.
            </p>

            <ul className="space-y-2 bg-zinc-50 border border-zinc-200/80 p-4 rounded-2xl text-xs sm:text-sm">
              <li className="flex items-start gap-2">
                <span className="font-black text-[#a855f7]">•</span>
                <span><strong>De ce contează practic:</strong> RFID este folosit peste tot unde ai nevoie de acces rapid — cartele de bloc, legitimații de muncă, etichete de antifurt din magazine sau cipuri pentru animale.</span>
              </li>
            </ul>

            {/* CASATĂ TERMEN CHEIE */}
            <div className="rounded-2xl bg-purple-50 border border-purple-200 p-4 space-y-1 text-purple-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#a855f7]">
                <Key className="h-4 w-4" />
                <span>Termen cheie: Tag RFID</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                Un ansamblu format dintr-un microcip și o antenă minusculă. Nu are baterie proprie; se trezește la viață doar când intră în câmpul magnetic creat de cititor.
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-[#a855f7]" />
              <span>2. Ce este NFC? (Șoapta secretă)</span>
            </h2>

            <p>
              <strong>NFC</strong> (<strong>Near Field Communication</strong>, comunicare în câmp apropiat) este practic un frate mai tânăr și mai deștept al RFID-ului.
            </p>

            <p>
              Dacă RFID-ul clasic doar își strigă ID-ul în gura mare, NFC-ul este proiectat pentru distanțe foarte mici (sub 4 cm) și poate purta o conversație în ambele sensuri:
            </p>

            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm font-semibold text-zinc-700">
              <li>Cititorul trimite date, iar tag-ul poate modifica sau procesa informația primită.</li>
              <li>Două dispozitive (cum ar fi două telefoane) își pot transmite fișiere sau date de acces.</li>
            </ul>

            {/* CASETA PRACTIC */}
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-1 text-emerald-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-700">
                <Lightbulb className="h-4 w-4" />
                <span>Practic</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                NFC-ul este motivul pentru care poți plăti cu telefonul prin Google Wallet sau Apple Pay. Pentru că distanța de citire e de câțiva centimetri, nimeni nu îți poate fura banii accidental trecând pe lângă tine pe stradă.
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Zap className="h-5 w-5 text-[#a855f7]" />
              <span>3. Bătălia frecvențelor: 125 kHz vs. 13.56 MHz</span>
            </h2>

            <p>
              Aici se face diferența care te scapă de bătăi de cap când încerci să copiezi sau să testezi un tag. Toate cartelele funcționează pe o anumită frecvență radio:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* CARD 125 KHz */}
              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                    125 kHz (LF)
                  </span>
                  <span className="text-[10px] font-bold text-zinc-400">Joasă Frecvență</span>
                </div>
                <h4 className="text-sm font-black text-zinc-950">Cartele de Interfon Vechi</h4>
                <ul className="text-xs font-medium space-y-2 text-zinc-600">
                  <li><strong>Unde o găsești:</strong> Interfoane de bloc (Electra, Poptech), bariere parcare.</li>
                  <li><strong>Cum funcționează:</strong> Trimite un cod fix numit <strong>UID</strong> (Unique Identifier). Nu are criptare.</li>
                  <li><strong>Compatibilitate telefon:</strong> <span className="text-red-600 font-bold">ZERO.</span> Telefoanele nu au antene de 125 kHz.</li>
                </ul>
              </div>

              {/* CARD 13.56 MHz */}
              <div className="p-5 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-[#a855f7] bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                    13.56 MHz (HF)
                  </span>
                  <span className="text-[10px] font-bold text-zinc-400">Înaltă Frecvență</span>
                </div>
                <h4 className="text-sm font-black text-zinc-950">Carduri Bancare & NFC</h4>
                <ul className="text-xs font-medium space-y-2 text-zinc-600">
                  <li><strong>Unde o găsești:</strong> Carduri bancare, transport public (STB), birouri (Mifare).</li>
                  <li><strong>Cum funcționează:</strong> Stochează date structurate, protejate prin chei criptografice.</li>
                  <li><strong>Compatibilitate telefon:</strong> <span className="text-emerald-600 font-bold">100%.</span> Cipul NFC din smartphone e pe 13.56 MHz.</li>
                </ul>
              </div>

            </div>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 flex items-center gap-2">
              <Scan className="h-5 w-5 text-[#a855f7]" />
              <span>4. Cum verifici rapid ce fel de cartelă ai în mână?</span>
            </h2>

            <p>
              Nu ai nevoie de echipamente scumpe ca să afli ce folosește blocul tău. Folosește regula celor doi pași:
            </p>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-[#a855f7] text-white font-black text-xs shrink-0">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Testul cu lanterna (sau lumina puternică):</strong>
                  <span className="text-zinc-300">Lipește cartela de lanterna telefonului. Dacă vezi o antenă circulară groasă cu puține spire pe margine, e de <strong>125 kHz</strong>. Dacă vezi o cale de cupru subțire dreptunghiulară pe toată marginea cardului, e de <strong>13.56 MHz</strong>.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-[#a855f7] text-white font-black text-xs shrink-0">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">Testul NFC cu telefonul:</strong>
                  <span className="text-zinc-300">Activează NFC-ul pe telefon și lipește cartela de spatele lui. Dacă telefonul piuie sau vibrează, ai o cartelă de <strong>13.56 MHz</strong>. Dacă nu reacționează deloc, ai un tag clasic de <strong>125 kHz</strong>.</span>
                </div>
              </li>
            </ol>

            {/* CASATĂ AVERTISMENT LEGAL */}
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-1 text-amber-950">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <span>Atenție / Legal</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-amber-900/90">
                Testarea propriilor cartele de acces sau înțelegerea semnalelor radio din locuința ta este perfect legală. Totuși, încercarea de a intercepta, clona sau folosi datele de acces ale altor persoane fără acord explicit constituie acces neautorizat la un sistem informatic (Art. 360 Cod Penal).
              </p>
            </div>
          </section>

          {/* RECAPITULARE RAPIDĂ */}
          <div className="rounded-3xl bg-zinc-100 border border-zinc-200/80 p-6 space-y-3 mt-10">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-950 flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-[#a855f7]" />
              <span>Recapitulare rapidă (Ce ai reținut):</span>
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700">
              <li className="flex items-start gap-2">
                <span className="text-[#a855f7] font-black">•</span>
                <span><strong>RFID</strong> este tehnologia generală de identificare prin undă radio, iar <strong>NFC</strong> este o ramură specializată de 13.56 MHz pentru distanțe scurte.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a855f7] font-black">•</span>
                <span><strong>125 kHz (LF)</strong> = Cartele simple de interfon, necriptate, imposibil de citit direct cu telefonul.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a855f7] font-black">•</span>
                <span><strong>13.56 MHz (HF)</strong> = Cartele moderne și carduri bancare, securizate/criptate, compatibile direct cu smartphone-ul.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a855f7] font-black">•</span>
                <span>Dacă telefonul tău nu reacționează când atingi o cartelă, înseamnă că aceasta folosește frecvența joasă (125 kHz).</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid"
            className="text-xs font-black text-zinc-500 hover:text-zinc-950 transition-colors order-2 sm:order-1"
          >
            ← Înapoi la lista de lecții
          </Link>

          <Link
            href="/rfid/cum-functioneaza-tagurile"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 hover:bg-black text-white px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>Treci la Lecția 02: Cum funcționează o cartelă fără baterie?</span>
            <ChevronRight size={16} className="text-[#a855f7]" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}