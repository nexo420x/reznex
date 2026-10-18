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
  Sparkles,
  AlertTriangle,
  Lightbulb,
  Key,
  ShieldAlert,
  CheckCircle2,
  HelpCircle,
  Activity,
  Layers,
  Repeat,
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



// ─── Pagina Lecției 2 ────────────────────────────────────────────────────────

export default function Lesson2Page() {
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
              {tr("Lecția 02", "Lesson 02")}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 dark:bg-[#18181b] text-zinc-800 dark:text-zinc-200 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08]">
              {tr("Fundamente radio", "Radio fundamentals")}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-black text-zinc-400 ml-auto">
              <Clock className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>{tr("6 minute de lectură", "6-minute read")}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
            {tr("Cum funcționează o cartelă fără baterie?", "How does a battery-free access card work?")}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-zinc-500 italic border-l-2 border-amber-500 pl-4 py-1 dark:text-zinc-400">
            {tr("\"O cartelă este un microsistem pasiv alimentat prin inducție magnetică: cititorul îi transmite energie prin aer.\"", "\"An access card is a passive micro-system powered by magnetic induction—the reader sends it energy through the air.\"")}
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
              <span>{tr("Cum ajunge energia de la cititor la cipul cartelei.", "How energy travels from the reader to the card’s chip.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Anatomia cartelei: antena din cupru și cipul minuscul din siliciu.", "The card’s anatomy: its copper antenna and tiny silicon chip.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("Ce este modulația de sarcină și cum răspunde cipul.", "What load modulation is and how the chip responds.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{tr("De ce se defectează cartelele dacă le îndoi sau le găurești.", "Why bending or punching a hole in a card can break it.")}</span>
            </li>
          </ul>
        </motion.div>

        {/* CONȚINUT TEXT LECȚIE */}
        <article className="space-y-8 text-sm sm:text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
          
          {/* HOOK INTRO */}
          <div className="space-y-3">
            <p>
              {tr("Ai tăiat vreodată o cartelă veche de interfon sau ai analizat-o la lumină? Poate te-ai întrebat cum reușește o bucată subțire de plastic, fără baterie sau priză, să aprindă un ecran și să deschidă ușa unui bloc. Răspunsul ține de un principiu fizic cunoscut de peste 100 de ani.", "Have you ever cut open an old access card or held one up to the light? You might wonder how a thin piece of plastic with no battery or plug can light up a reader and unlock a heavy apartment door. The answer lies in a physical principle known for more than a century.")}
            </p>
          </div>

          <hr className="border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08]" />

          {/* SECȚIUNEA 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" />
              <span>{tr("1. Energie transmisă prin aer: inducția electromagnetică", "1. Power through the air: electromagnetic induction")}</span>
            </h2>

            <p>
              {tr("Cartela este un dispozitiv pasiv, fără sursă proprie de energie. Pentru a funcționa, primește energia necesară de la cititorul montat pe perete.", "Your card is a passive device with no power source of its own. It gets the energy it needs from the reader on the wall.")}
            </p>

            <p>
              {tr("Când apropii cartela, cititorul generează un câmp magnetic alternativ. Acesta induce un curent electric foarte mic în antena de cupru din cartelă.", "When you bring the card close, the reader creates an alternating magnetic field. This induces a tiny electric current in the card’s copper antenna.")}
            </p>

            <p>
              {tr("Imaginează-ți o versiune minusculă a încărcării wireless: cititorul transferă energie către antenă, iar un condensator din cartelă o stochează pentru scurt timp, cât să pornească cipul.", "Think of it as a tiny version of wireless charging: the reader transfers energy to the antenna, and a capacitor in the card stores enough to power the chip briefly.")}
            </p>

            {/* CASATĂ TERMEN CHEIE */}
            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-300 ">
                <Key className="h-4 w-4" />
                <span>{tr("Termen-cheie: tag pasiv", "Key term: passive tag")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
                {tr("Un cip RFID fără baterie, care rămâne oprit până când intră în câmpul electromagnetic al unui cititor activ.", "A battery-free RFID chip that stays off until it enters the electromagnetic field of an active reader.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Layers className="h-5 w-5 text-amber-500" />
              <span>{tr("2. Ce se află, de fapt, în interiorul cartelei?", "2. What’s actually inside the card?")}</span>
            </h2>

            <p>
              {tr("Dacă desfaci o cartelă sau un breloc de interfon, nu vei găsi circuite complicate ori cabluri groase. Sistemul are două componente principale:", "Open up an access card or fob and you won’t find complicated circuits or thick wires. The system has two main parts:")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider dark:text-amber-300 ">
                  <Activity className="h-4 w-4" />
                  <span>{tr("1. Antena din cupru (bobina)", "1. Copper antenna (coil)")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {tr("O bobină din fir foarte subțire de cupru sau aluminiu, dispusă de-a lungul marginii cartelei. Antena captează energia câmpului radio și o transformă în curent electric.", "A coil of very thin copper or aluminium wire runs around the edge of the card. It couples with the reader’s radio field and converts its energy into electric current.")}
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-wider dark:text-amber-300 ">
                  <Cpu className="h-4 w-4" />
                  <span>{tr("2. Microcipul din siliciu", "2. Silicon microchip")}</span>
                </div>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {tr("Un cip minuscul, de obicei atașat la antenă. Acesta poate stoca identificatorul cartelei (UID) și executa operațiile prevăzute de tehnologia folosită.", "A tiny chip, usually connected to the antenna. Depending on the technology, it can store the card’s identifier (UID) and perform its supported operations.")}
                </p>
              </div>

            </div>

            {/* CASETA PRACTIC */}
            <div className="rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-500/20 p-4 space-y-1 text-amber-950 dark:text-amber-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 ">
                <Lightbulb className="h-4 w-4" />
                <span>{tr("Practic: de ce nu mai funcționează cartelele perforate?", "In practice: why can a punched card stop working?")}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold">
              {tr("Dacă perforezi o cartelă de acces pentru a o prinde la chei și nimerești antena de pe margine, poți întrerupe circuitul. Fără antena intactă, transferul de energie nu mai funcționează, iar cipul nu pornește.", "If you punch a hole in an access card to attach it to your keys and hit the antenna, you can break the circuit. Without an intact antenna, power transfer stops and the chip cannot start.")}
              </p>
            </div>
          </section>

          {/* SECȚIUNEA 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Repeat className="h-5 w-5 text-amber-500" />
              <span>{tr("3. Modulația de sarcină: cum răspunde cartela fără emițător radio?", "3. Load modulation: how does a card respond without a radio transmitter?")}</span>
            </h2>

            <p>
              {tr("Aici intervine partea ingenioasă. Cartela nu are un emițător radio puternic ca un telefon. Cum îi transmite, atunci, informațiile cititorului?", "Here’s the clever part. The card has no powerful radio transmitter like a phone. So how does it send information back to the reader?")}
            </p>

            <p>
              {tr("Prin modulația de sarcină (Load Modulation).", "Through load modulation.")}
            </p>

            <p>
              {tr("Imaginează-ți o cameră întunecată și o lanternă puternică îndreptată spre fereastră. Nu ai o altă lanternă, dar poți mișca o foaie de hârtie ca să blochezi și să lași lumina să treacă. Persoana de afară poate citi aceste variații ca pe un cod.", "Imagine a dark room with a bright flashlight shining through the window. You don’t have another flashlight, but you can move a sheet of paper to block and reveal the light. The person outside can read those changes as a code.")}
            </p>

            <p>
              {tr("Cipul face ceva asemănător: schimbă rapid sarcina electrică a circuitului. Cititorul detectează variațiile rezultate și le decodează ca date binare (biți `1` și `0`).", "The chip does something similar: it rapidly changes the electrical load of its circuit. The reader detects those changes and decodes them as binary data (bits `1` and `0`).")}
            </p>
          </section>

          {/* SECȚIUNEA 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white dark:text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-500" />
              <span>{tr("4. Cum are loc o citire (totul în câteva milisecunde)", "4. How a read works (in just a few milliseconds)")}</span>
            </h2>

            <ol className="space-y-3 bg-zinc-900 text-white p-5 rounded-3xl text-xs sm:text-sm font-medium border border-zinc-800">
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">01</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Apropierea:", "Tap:")}</strong>
                  <span className="text-zinc-300">{tr("Apropie cartela la câțiva centimetri de cititor.", "Bring the card within a few centimetres of the reader.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">02</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Alimentarea:", "Power-up:")}</strong>
                  <span className="text-zinc-300">{tr("Câmpul magnetic induce tensiune în bobină, iar cipul pornește.", "The magnetic field induces a voltage in the coil and powers up the chip.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">03</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Răspunsul:", "Response:")}</strong>
                  <span className="text-zinc-300">{tr("Cipul urmează protocolul cartelei și transmite date prin variația sarcinii electrice.", "The chip follows its card protocol and sends data by varying its electrical load.")}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-black text-xs shrink-0 dark:text-zinc-950">04</span>
                <div>
                  <strong className="text-white block font-extrabold mb-0.5">{tr("Validarea:", "Validation:")}</strong>
                  <span className="text-zinc-300">{tr("Sistemul verifică datele cartelei și, dacă accesul este permis, comandă deschiderea ușii.", "The system checks the card’s data and, if access is allowed, unlocks the door.")}</span>
                </div>
              </li>
            </ol>
          </section>

          {/* RECAPITULARE RAPIDĂ */}
          <div className="rounded-3xl bg-zinc-100 dark:bg-[#121215] border border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] p-6 space-y-3 mt-10">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-950 flex items-center gap-2 dark:text-zinc-100">
              <HelpCircle className="h-4 w-4 text-amber-500" />
              <span>{tr("Recapitulare rapidă (ce ai reținut):", "Quick recap (what you learned):")}</span>
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Cartelele pasive nu au baterie; primesc energie de la cititor prin inducție electromagnetică.", "Passive cards have no battery; they receive power from the reader through electromagnetic induction.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("O cartelă RFID are o antenă și un microcip minuscul din siliciu.", "An RFID card contains an antenna and a tiny silicon chip.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Cartela răspunde prin modulația de sarcină, variind consumul electric pentru a transmite date.", "The card responds through load modulation, varying its electrical load to send data.")}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 font-black">•</span>
                <span>{tr("Îndoirea puternică sau perforarea cartelei poate întrerupe antena și o poate face nefuncțională.", "Severe bending or punching a hole in the card can break the antenna and stop it from working.")}</span>
              </li>
            </ul>
          </div>

        </article>

        {/* BOTTOM NAVIGATION / CTA SPRE LECȚIA URMATOARE */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/rfid/introducere-rfid-nfc"
            className="text-xs font-black text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors order-2 sm:order-1 flex items-center gap-1"
          >
            {tr("← Înapoi la lecția 01", "← Back to lesson 01")}
          </Link>

          <Link
            href="/rfid/clonare-interfon-125khz"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 dark:bg-white hover:bg-black dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-6 py-3.5 rounded-full text-xs font-black shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all order-1 sm:order-2"
          >
            <span>{tr("Treci la lecția 03: Anatomia clonării (125 kHz)", "Go to lesson 03: How cloning works (125 kHz)")}</span>
            <ChevronRight size={16} className="text-amber-400" />
          </Link>
        </div>

      </main>

      <Footer />
      <DiscordModal />
    </div>
  );
}
