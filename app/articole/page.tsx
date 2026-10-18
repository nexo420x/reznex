"use client";

/**
 * app/articles/page.tsx — PARTEA 1
 * ─────────────────────────────────────────────────────────────────────────
 * Platforma de Ghiduri și Documentație Tehnică Reznex.
 * Toate articolele sunt create exclusiv de Petru Hârjabă.
 * Arhitectură modulară bazată pe state local pentru încărcare instantanee.
 * ─────────────────────────────────────────────────────────────────────────
 */

import React, { useState } from "react";
import Navbar from "@/src/components/Navbar";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { 
  BookOpen, 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  ChevronRight,
  Layers,
  Cpu,
  ShieldAlert,
  Terminal,
  Compass,
  AlertTriangle,
  CheckCircle2,
  Zap
} from "lucide-react";

interface Articol {
  id: string;
  titlu: string;
  descriere: string;
  categorie: string;
  data: string;
  citire: string;
  autor: string;
}

const LISTA_ARTICOLE: Articol[] = [
  {
    id: "breadboard-to-pcb",
    titlu: "De la Breadboard la PCB: Reguli de aur în designul circuitelor",
    descriere: "Ghid practic exhaustiv despre transformarea unui prototip instabil de pe breadboard într-un PCB profesional. Evită traseele subțiri, zgomotul electromagnetic și erorile de fabrică.",
    categorie: "Electronică",
    data: "4 Iulie 2026",
    citire: "12 min citire",
    autor: "Petru Hârjabă"
  },
  {
    id: "choose-microcontroller",
    titlu: "Cum alegi microcontrolerul potrivit pentru proiectul tău în 2026",
    descriere: "Un ghid decizional complet de la arhitecturi pe 8 biți până la nuclee ARM moderne. Cum echilibrezi consumul de energie, pinii disponibili și perifericele hardware.",
    categorie: "Hardware & IoT",
    data: "28 Iunie 2026",
    citire: "9 min citire",
    autor: "Petru Hârjabă"
  },
  {
    id: "esp32-vs-raspberrypi",
    titlu: "ESP32 vs Raspberry Pi: Ce alegi pentru ecosistemul tău?",
    descriere: "Analiză profundă între calculatoarele pe un singur cip (SBC) și microcontrolerele embedded în contextul tehnologiilor actuale.",
    categorie: "Embedded",
    data: "15 Iunie 2026",
    citire: "10 min citire",
    autor: "Petru Hârjabă"
  }
];

export default function ArticlesPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const en = locale === "en";
  const tr = (ro: string, english: string) => en ? english : ro;
  const [articolSelectatId, setArticolSelectatId] = useState<string | null>(null);
 const articolCurent = LISTA_ARTICOLE.find(a => a.id === articolSelectatId);
 const articleTitle = (article: Articol) => en ? ({
   "breadboard-to-pcb": "From Breadboard to PCB: Golden Rules for Circuit Design",
   "choose-microcontroller": "How to Choose the Right Microcontroller for Your Project in 2026",
   "esp32-vs-raspberrypi": "ESP32 vs. Raspberry Pi: Which One Fits Your Project?",
 }[article.id] || article.titlu) : article.titlu;
 const articleDescription = (article: Articol) => en ? ({
   "breadboard-to-pcb": "A practical guide to turning a fragile breadboard prototype into a reliable PCB. Avoid thin traces, electromagnetic noise, and manufacturing mistakes.",
   "choose-microcontroller": "A decision guide from 8-bit architectures to modern ARM cores. Balance power use, available pins, and hardware peripherals.",
   "esp32-vs-raspberrypi": "A closer look at single-board computers and embedded microcontrollers, and how to choose between them for a real project.",
 }[article.id] || article.descriere) : article.descriere;
 const articleCategory = (article: Articol) => en ? ({ "Electronică": "Electronics", "Hardware & IoT": "Hardware & IoT", "Embedded": "Embedded" }[article.categorie] || article.categorie) : article.categorie;
 const articleDate = (article: Articol) => en ? ({ "4 Iulie 2026": "July 4, 2026", "28 Iunie 2026": "June 28, 2026", "15 Iunie 2026": "June 15, 2026" }[article.data] || article.data) : article.data;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white dark:bg-[#09090b] text-gray-900 dark:text-zinc-100 selection:bg-gray-100 dark:selection:bg-zinc-800 pb-32">
        
        {/* VIZUALIZARE 1: FEED DE ARTICOLE */}
        {!articolSelectatId && (
          <div style={{ animation: "fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both" }}>
            <section className="px-6 pt-20 pb-12 text-center lg:px-8">
              <div className="mx-auto max-w-[900px]">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-50 dark:bg-[#18181b] text-gray-400 mb-4 ring-1 ring-gray-100 dark:ring-white/[0.08]">
                  <BookOpen className="h-4 w-4 text-gray-600 dark:text-zinc-300" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                  {t("articles.title", "Articole & Note Tehnice")}
                </h1>
                <p className="mx-auto mt-3 max-w-xl text-base text-gray-500 dark:text-zinc-400">
                  {tr("Ghiduri clare axate pe implementări reale, bune practici în inginerie și depanare hardware.", "Practical guides to real-world implementations, engineering best practices, and hardware troubleshooting.")}
                </p>
              </div>
            </section>

            <div className="mx-auto max-w-[760px] px-6 mt-8 space-y-6">
              {LISTA_ARTICOLE.map((articol) => (
                <article 
                  key={articol.id}
                  onClick={() => {
                    setArticolSelectatId(articol.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="group relative rounded-2xl border border-gray-100 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 transition-all hover:border-gray-200 dark:hover:border-white/[0.15] hover:shadow-[0_4px_24px_rgba(0,0,0,0.015)] dark:hover:shadow-[0_4px_24px_rgba(0,0,0,0.5)] cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs font-medium text-gray-400 dark:text-zinc-400 mb-3">
                      <span className="rounded-md bg-gray-50 dark:bg-white/[0.06] px-2 py-0.5 text-gray-600 dark:text-zinc-300 ring-1 ring-gray-100 dark:ring-white/[0.08]">
                        {articleCategory(articol)}
                      </span>
                      <span>•</span>
                      <span>{articleDate(articol)}</span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-black dark:group-hover:text-amber-400 transition-colors flex items-center justify-between gap-4">
                      {articleTitle(articol)}
                      <ChevronRight className="h-4 w-4 text-gray-300 dark:text-zinc-600 group-hover:text-gray-500 dark:group-hover:text-zinc-300 transition-all group-hover:translate-x-0.5 shrink-0" />
                    </h2>
                    <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
                      {articleDescription(articol)}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-50 dark:border-white/[0.08] flex items-center justify-between text-xs text-gray-400 dark:text-zinc-400">
                    <div className="flex items-center gap-1.5">
                      <User className="h-3 w-3" />
                      <span>{articol.autor}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      <span>{en ? articol.citire.replace("min citire", "min read") : articol.citire}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* VIZUALIZARE 2: TEXTUL COMPLET AL ARTICOLULUI */}
        {articolSelectatId && articolCurent && (
          <div 
            className="mx-auto max-w-[720px] px-6 pt-16"
            style={{ animation: "scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both" }}
          >
            <button
              onClick={() => setArticolSelectatId(null)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white transition-colors mb-10 group"
            >
              <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
              {tr("Înapoi la lista de articole", "Back to all articles")}
            </button>

            <div className="flex items-center gap-3 text-xs font-medium text-gray-400 dark:text-zinc-400 mb-4">
              <span className="rounded-md bg-gray-50 dark:bg-white/[0.06] px-2 py-0.5 text-gray-600 dark:text-zinc-300 ring-1 ring-gray-100 dark:ring-white/[0.08]">
                {articleCategory(articolCurent)}
              </span>
              <span>•</span>
              <div className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {articleDate(articolCurent)}</div>
              <span>•</span>
              <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {en ? articolCurent.citire.replace("min citire", "min read") : articolCurent.citire}</div>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl leading-tight mb-8 border-b border-gray-100 dark:border-white/[0.08] pb-6">
              {articleTitle(articolCurent)}
            </h1>

            {/* ZONA DINAMICA A ARTICOLELOR */}
            {articolCurent.id === "breadboard-to-pcb" && (
              <div className="text-sm text-gray-600 leading-relaxed space-y-6 animate-[fadeInUp_0.3s_ease-out] dark:text-zinc-400">
                <p className="text-base text-gray-700 font-medium leading-relaxed dark:text-zinc-200">
                  {en ? "Almost every successful hardware project starts on a breadboard. Jumper wires and quickly connected modules are great for validating an idea or writing the first lines of code. But a breadboard is a fragile environment." : "Aproape orice proiect hardware de succes își are originile pe o placă de testare (breadboard). Firele colorate și modulele interconectate rapid sunt ideale pentru a valida o idee sau pentru a scrie primele linii de cod. Totuși, breadboard-ul este un mediu fragil."}
                </p>
                <p>
                  {en ? <>Mechanical contacts degrade over time. Long power rails add parasitic resistance and capacitance, while external electromagnetic noise can corrupt high-speed logic signals. Moving the design to a <strong>printed circuit board (PCB)</strong> is the reliable way to build a robust device.</> : <>Contactele mecanice devin imperfecte în timp, liniile lungi de alimentare introduc rezistențe și capacități parazite, iar zgomotul electromagnetic extern poate altera semnalele logice de mare viteză. Trecerea proiectului pe un <strong>Circuit Imprimat (PCB)</strong> este singura metodă sigură de a obține un dispozitiv robust.</>}
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50 dark:text-zinc-100 dark:border-white/10">
                  <Layers className="h-4 w-4 text-blue-500 shrink-0" />
                  {tr("1. Dimensionarea corectă a traseelor (Trace Width)", "1. Size your traces correctly (trace width)")}
                </h2>
                <p>
                  {en ? <>Signal traces can be narrow (0.2–0.25 mm), while <strong>power traces (VCC/GND) must be sized to carry the expected maximum current</strong>. As a rough starting point for 1 oz copper on an outer layer, allow at least 0.5 mm of width per amp.</> : <>Traseele de semnal pot fi subțiri (0.2 mm - 0.25 mm), în timp ce <strong>traseele de alimentare (VCC/GND) trebuie proiectate special pentru a susține curentul maxim estimat</strong>. O regulă de bază pentru un cupru standard de 1 oz este de a aloca minimum 0.5 mm lățime pentru fiecare Amper curent pe straturile exterioare.</>}
                </p>

                <div className="my-4 rounded-xl border border-gray-100 bg-gray-50/50 p-4 dark:border-white/10 dark:bg-zinc-900/50">
                  <span className="text-xs font-bold text-gray-900 uppercase block mb-2 tracking-wider dark:text-zinc-100">{tr("Ghid Rapid de Referință (Cupru Standard de 1 oz/ft²):", "Quick reference (standard 1 oz/ft² copper):")}</span>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-gray-500 dark:text-zinc-400">
                      <thead>
                        <tr className="border-b border-gray-200 text-gray-700 font-semibold dark:border-white/10 dark:text-zinc-200">
                          <th className="pb-1.5">{tr("Tip Traseu", "Trace type")}</th>
                          <th className="pb-1.5">{tr("Curent Estimativ", "Estimated current")}</th>
                          <th className="pb-1.5">{tr("Lățime Recomandată", "Suggested width")}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-white/10">
                        <tr>
                          <td className="py-2 font-medium text-gray-700 dark:text-zinc-200">{tr("Semnal Digital / Analogic", "Digital / analog signal")}</td>
                          <td className="py-2">&lt; 50 mA</td>
                          <td className="py-2 font-mono">0.25 mm (10 mils)</td>
                        </tr>
                        <tr>
                          <td className="py-2 font-medium text-gray-700 dark:text-zinc-200">{tr("Alimentare Microcontroler", "Microcontroller power")}</td>
                          <td className="py-2">100 - 300 mA</td>
                          <td className="py-2 font-mono">0.50 mm (20 mils)</td>
                        </tr>
                        <tr>
                          <td className="py-2 font-medium text-gray-700 dark:text-zinc-200">{tr("Linii de Putere Moderată", "Moderate power traces")}</td>
                          <td className="py-2">{tr("Până la 1.5 A", "Up to 1.5 A")}</td>
                          <td className="py-2 font-mono">1.00 mm (40 mils)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50 dark:text-zinc-100 dark:border-white/10">
                  <Cpu className="h-4 w-4 text-emerald-500 shrink-0" />
                  {tr("2. Amplasarea critică a condensatorilor de decuplare", "2. Place decoupling capacitors where they matter")}
                </h2>
                <p>
                  {en ? <>Decoupling capacitors (typically <strong>100 nF ceramic</strong>) act as small local energy reservoirs. When the processor is busy, it draws very fast current pulses. Place the capacitor so the supply trace reaches it before it reaches the microcontroller pin.</> : <>Condensatorii de decuplare (ceramici, de <strong>100nF</strong>) funcționează ca niște mici rezervoare locale de energie. Când procesorul execută operațiuni intense, el trage curent în impulsuri extrem de rapide. Condensatorul trebuie să fie fizic prima piesă pe care traseul de alimentare o lovește înainte de a intra în pinul microcontrolerului.</>}
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50 dark:text-zinc-100 dark:border-white/10">
                  <ShieldAlert className="h-4 w-4 text-red-500 shrink-0" />
                  {tr("3. Utilizarea corectă a Planului de Masă (Ground Plane)", "3. Use a proper ground plane")}
                </h2>
                <p>
                  {en ? <>For a modern two-layer PCB, dedicate the bottom layer to a continuous <strong>ground plane (copper pour)</strong>. Connect component ground pins to it with short vias to help reduce electromagnetic interference (EMI).</> : <>Pentru PCB-urile moderne cu două straturi, regula de aur este dedicarea întregului strat inferior unui <strong>Plan de Masă continuu (Copper Pour)</strong>. Toți pinii de masă ai componentelor se vor conecta direct în acest plan printr-un element de trecere scurt (via), reducând zgomotul electromagnetic (EMI).</>}
                </p>

                <div className="border-t border-gray-100 pt-6 mt-10 flex items-center justify-between text-xs text-gray-400 dark:border-white/10">
                  <span>{tr("Autor:", "By:")} {articolCurent.autor}</span>
                  <button onClick={() => { setArticolSelectatId(null); window.scrollTo({ top: 0 }); }} className="font-semibold text-gray-900 hover:underline dark:text-zinc-100">{tr("Înapoi la feed", "Back to articles")}</button>
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                ARTICOLUL 2: CUM ALEGI MICROCONTROLERUL POTRIVIT
                ───────────────────────────────────────────────────────────── */}
            {articolCurent.id === "choose-microcontroller" && (
              <div className="text-sm text-gray-600 leading-relaxed space-y-6 animate-[fadeInUp_0.3s_ease-out] dark:text-zinc-400">
                <p className="text-base text-gray-700 font-medium leading-relaxed dark:text-zinc-200">
                  {en ? "Designing a smart hardware device starts with one fundamental choice: its brain. Eight-bit architectures once dominated, but today there are options ranging from ultra-low-power microcontrollers to chips that run real-time operating systems (RTOS)." : "Proiectarea unui dispozitiv hardware inteligent începe întotdeauna cu o decizie fundamentală: alegerea creierului. În trecut, arhitecturile pe 8 biți dominau industria, însă tehnologia actuală ne pune la dispoziție o gamă imensă de opțiuni, de la microcontrolere ultra-low-power la chip-uri care rulează sisteme de operare în timp real (RTOS)."}
                </p>
                <p>
                  {tr("O greșeală comună este alegerea unui procesor exagerat de puternic pentru sarcini simple sau, invers, utilizarea unei platforme rigide pentru o aplicație care necesită procesare de semnal sau conectivitate criptată.", "A common mistake is choosing an oversized processor for a simple task—or picking a limited platform for an application that needs signal processing or encrypted connectivity.")}
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50 dark:text-zinc-100 dark:border-white/10">
                  <Terminal className="h-4 w-4 text-purple-500 shrink-0" />
                  {tr("1. Arhitectură pe 8 biți vs. 32 de biți", "1. 8-bit vs. 32-bit architectures")}
                </h2>
                <p>
                  {en ? <>For a very simple task, like reading a temperature sensor and showing it on a text display, 8-bit microcontrollers such as classic ATmega or PIC chips remain excellent thanks to their predictable hardware and low power use. For complex math, TLS/SSL, or network stacks, a 32-bit core such as <strong>Cortex-M (ARM)</strong> or <strong>RISC-V</strong> is a better fit.</> : <>Pentru aplicații extrem de simple (citirea unui senzor de temperatură și afișarea lui pe un ecran text), microcontrolerele pe 8 biți (cum sunt clasicele microchip-uri ATmega sau PIC) rămân excelente datorită determinismului hardware și consumului redus. Totuși, dacă ai nevoie de calcule matematice complexe, protocoale ca TLS/SSL sau stive de rețea, o arhitectură pe 32 de biți pe nucleu <strong>Cortex-M (ARM)</strong> sau <strong>RISC-V</strong> devine obligatorie.</>}
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50 dark:text-zinc-100 dark:border-white/10">
                  <Compass className="h-4 w-4 text-amber-500 shrink-0" />
                  {tr("2. Periferice dedicate (Hardware Peripherals)", "2. Dedicated hardware peripherals")}
                </h2>
                <p>
                  {tr("Nu alege chip-ul doar după frecvența ceasului (MHz). Verifică perifericele interne:", "Don’t choose a chip by clock speed (MHz) alone. Check its built-in peripherals:")}
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>ADC (Analog-to-Digital Converter):</strong> {tr("Rezoluția (10-bit, 12-bit, 16-bit) determină precizia cu care poți citi senzori analogici liniari.", "Resolution (10, 12, or 16 bit) determines how accurately you can read analog sensors.")}</li>
                  <li><strong>{tr("Linii PWM speciale:", "Dedicated PWM channels:")}</strong> {tr("Critice pentru controlul motoarelor electrice sau modificarea intensității luminoase fără a bloca nucleul procesorului.", "Useful for controlling motors or dimming lights without tying up the CPU core.")}</li>
                  <li><strong>DMA (Direct Memory Access):</strong> {tr("Permite transferul datelor de la periferice (cum ar fi un modul UART sau SPI) direct în RAM fără intervenția CPU-ului, economisind cicluri de procesare masive.", "Moves data from peripherals such as UART or SPI straight into RAM without CPU involvement, freeing up processing time.")}</li>
                </ul>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50 dark:text-zinc-100 dark:border-white/10">
                  <AlertTriangle className="h-4 w-4 text-orange-500 shrink-0" />
                  {tr("3. Managementul energiei (Deep Sleep)", "3. Power management (deep sleep)")}
                </h2>
                <p>
                  {en ? <>If your device runs on a battery, standby current matters more than active current. Look for a microcontroller that can drop below <strong>1–2 µA in deep sleep</strong> and wake instantly from an external hardware interrupt.</> : <>Dacă dispozitivul tău va funcționa pe baterie, curentul consumat în modul activ contează mai puțin decât cel din modul de veghe. Caută microcontrolere capabile să scadă sub valoarea de <strong>1-2 µA în Deep Sleep</strong> și care se pot trezi instantaneu la o întrerupere hardware externă.</>}
                </p>

                <div className="border-t border-gray-100 pt-6 mt-10 flex items-center justify-between text-xs text-gray-400 dark:border-white/10">
                  <span>{tr("Autor:", "By:")} {articolCurent.autor}</span>
                  <button onClick={() => { setArticolSelectatId(null); window.scrollTo({ top: 0 }); }} className="font-semibold text-gray-900 hover:underline dark:text-zinc-100">{tr("Înapoi la feed", "Back to articles")}</button>
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                ARTICOLUL 3: ESP32 VS RASPBERRY PI
                ───────────────────────────────────────────────────────────── */}
            {articolCurent.id === "esp32-vs-raspberrypi" && (
              <div className="text-sm text-gray-600 leading-relaxed space-y-6 animate-[fadeInUp_0.3s_ease-out] dark:text-zinc-400">
                <p className="text-base text-gray-700 font-medium leading-relaxed dark:text-zinc-200">
                  {en ? "In engineering and IoT, the ESP32 and Raspberry Pi are two of the most popular platforms. But they belong to very different hardware categories, so comparing them without considering the application is a common design trap." : "În comunitatea de inginerie și IoT, ESP32 și Raspberry Pi sunt două dintre cele mai populare platforme. Cu toate acestea, ele fac parte din categorii complet diferite de hardware. Compararea lor directă fără contextul aplicației este una dintre cele mai frecvente capcane de design."}
                </p>

                <div className="my-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-gray-100 p-4 bg-gray-50/30 dark:border-white/10 dark:bg-zinc-900/30">
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 flex items-center gap-2 dark:text-zinc-100">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      {tr("ESP32: Microcontroler (MCU)", "ESP32: Microcontroller (MCU)")}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-zinc-400">
                      {tr("Rulează cod bare-metal (fără OS) sau un RTOS ușor. Ideal pentru sarcini repetitive de control hardware, citire senzori și transmisii IoT rapide prin Wi-Fi/BLE. Pornire instantanee în sub 50 ms.", "Runs bare-metal code (no OS) or a lightweight RTOS. Great for repeated hardware control, sensor reads, and fast Wi-Fi/BLE IoT links. It can boot in under 50 ms.")}
                    </p>
                  </div>
                  <div className="rounded-xl border border-gray-100 p-4 bg-gray-50/30 dark:border-white/10 dark:bg-zinc-900/30">
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 flex items-center gap-2 dark:text-zinc-100">
                      <Zap className="h-3.5 w-3.5 text-blue-500" />
                      {tr("Raspberry Pi: Computer (SBC)", "Raspberry Pi: Single-board computer (SBC)")}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-zinc-400">
                      {tr("Un calculator complet, cu procesor multi-core, memorie RAM mare și un sistem de operare Linux (Debian/Ubuntu). Dispune de ieșiri video HDMI, interfețe USB complexe și putere mare de procesare.", "A full computer with a multi-core processor, plenty of RAM, and Linux (Debian/Ubuntu). It offers HDMI video, versatile USB, and much more processing power.")}
                    </p>
                  </div>
                </div>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50 dark:text-zinc-100 dark:border-white/10">
                  {tr("1. Determinism hardware și aplicații în timp real", "1. Hardware determinism and real-time applications")}
                </h2>
                <p>
                  {en ? <>One advantage of the <strong>ESP32</strong> is predictable instruction timing. On a <strong>Raspberry Pi</strong>, Linux shares CPU time across background processes. If you need microsecond-accurate timing for a stepper motor, Linux can introduce unpredictable jitter.</> : <>Un mare avantaj al platformei <strong>ESP32</strong> este că procesorul execută instrucțiunile exact atunci când îi ceri. Pe un <strong>Raspberry Pi</strong>, sistemul de operare Linux împarte timpul procesorului între sute de procese de fundal. Dacă ai nevoie să generezi un semnal de timp cu o precizie de microsecunde pentru a controla un motor pas cu pas, Linux-ul poate introduce întârzieri imprevizibile (jitter).</>}
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50 dark:text-zinc-100 dark:border-white/10">
                  {tr("2. Consumul de energie și stocarea datelor", "2. Power use and data storage")}
                </h2>
                <p>
                  {tr("ESP32 poate rula luni de zile dintr-o baterie LiPo mică dacă utilizează corect modurile sleep. Raspberry Pi consumă în mod constant între 500mA și 2A, generând căldură și necesitând o sursă de alimentare stabilă la priză. În plus, întreruperea bruscă a curentului pe un Raspberry Pi poate corupe cardul MicroSD pe care rulează sistemul, pe când ESP32 nu suferă de această vulnerabilitate datorită memoriei sale Flash stabile.", "An ESP32 can run for months on a small LiPo battery when its sleep modes are used well. A Raspberry Pi typically draws 500 mA to 2 A, creates heat, and needs a stable mains supply. Sudden power loss can also corrupt its MicroSD card; the ESP32 stores firmware in onboard flash, so it avoids that particular risk.")}
                </p>

                <h2 className="text-base font-bold text-gray-900 pt-6 flex items-center gap-2 border-t border-gray-50 dark:text-zinc-100 dark:border-white/10">
                  {tr("Concluzia decizională", "Which one should you choose?")}
                </h2>
                <p>
                  {en ? <>Choose an <strong>ESP32</strong> for sensor nodes, compact smart-home devices, actuators, and dedicated automation. Pick a <strong>Raspberry Pi</strong> for local AI (Edge AI), webcam video processing, a local database server, or a complex display interface.</> : <>Alege <strong>ESP32</strong> pentru noduri de senzori, sisteme smart home miniaturale, actuatoare și automatizări dedicate. Mergi pe <strong>Raspberry Pi</strong> dacă ai nevoie de inteligență artificială locală (Edge AI), procesare video de la camere web, servere locale de baze de date sau interfețe grafice complexe pe monitoare de mari dimensiuni.</>}
                </p>

                <div className="border-t border-gray-100 pt-6 mt-10 flex items-center justify-between text-xs text-gray-400 dark:border-white/10">
                  <span>{tr("Autor:", "By:")} {articolCurent.autor}</span>
                  <button onClick={() => { setArticolSelectatId(null); window.scrollTo({ top: 0 }); }} className="font-semibold text-gray-900 hover:underline dark:text-zinc-100">{tr("Înapoi la feed", "Back to articles")}</button>
                </div>
              </div>
            )}

          </div>
        )}

      </main>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.99); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
}
