"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale } from "@/context/LocaleContext";
import {
  Cpu,
  Radio,
  ExternalLink,
  AlertTriangle,
  ArrowRight,
  Code2,
  MapPin,
  ShoppingBag,
  Wrench,
  Box,
  CheckCircle2,
  HelpCircle,
  Activity,
  Zap,
  Info
} from "lucide-react";

export default function RadioMicrocontrollersPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  // Stare pentru Proiectul Selectat
  const [activeProject, setActiveProject] = useState<"lora" | "vfo" | "cw">("lora");

  // Stare pentru Tab-urile din Detaliile Proiectului
  const [activeTab, setActiveTab] = useState<"why" | "hardware" | "pinout" | "code" | "pitfalls">("why");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#09090b] text-slate-800 dark:text-zinc-100 dark:text-zinc-100 font-sans selection:bg-purple-100 selection:text-purple-900">
      <Navbar />

      {/* AMBIENT LIGHTING GLOWS - DESIGN LUMINOS */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-purple-100 via-sky-50 to-transparent blur-[120px] pointer-events-none -z-10 rounded-full" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* 1. HERO SECTION - CLAR ȘI DIRECT PE SUBIECT */}
        <header className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold dark:bg-purple-950/30 dark:border-purple-400/25 dark:text-purple-300 ">
            <Cpu size={14} className="text-purple-600 dark:text-purple-300 " />
            <span>{tr("Proiecte radio DIY • ESP32 și Arduino", "DIY radio projects • ESP32 & Arduino")}</span>
          </div>

          <div className="space-y-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {tr("Când radioul întâlnește programarea", "Where radio meets code")}
            </h1>
            <p className="text-base text-slate-600 dark:text-zinc-400 leading-relaxed font-normal">
              {tr("Explorează proiecte educaționale cu microcontrolere ESP32 și Arduino: telemetrie radio, generare de semnal pentru laborator și decodarea codului Morse. Vei găsi mai jos explicații, componente și scheme orientative.", "Explore educational ESP32 and Arduino projects: radio telemetry, lab signal generation, and Morse code decoding. Find project overviews, parts, and reference wiring below.")}
            </p>
          </div>

          {/* DOAR LINKUL PENTRU CARCASE 3D */}
          <div className="pt-2">
            <a
              href="https://www.printables.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-800 font-medium text-xs hover:bg-purple-100 transition shadow-sm dark:bg-purple-950/30 dark:border-purple-400/25 dark:text-purple-300 dark:hover:bg-purple-950/30 "
            >
              <Box size={16} className="text-purple-600 dark:text-purple-300 " />
              <span>{tr("Descarcă modele 3D pentru carcase (.STL)", "Download 3D enclosure models (.STL)")}</span>
              <ExternalLink size={12} className="text-purple-500" />
            </a>
          </div>
        </header>

        {/* 2. SELECȚIE PROIECTE RADIO */}
        <section className="space-y-4">
          <div>
            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block dark:text-purple-300 ">{tr("Alege un proiect", "Choose a project")}</span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{tr("Ce vrei să construiești?", "What would you like to build?")}</h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">{tr("Selectează un proiect pentru a vedea componentele, conexiunile și explicațiile:", "Select a project to explore its parts, connections, and explanations:")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Proiect 1 */}
            <button
              onClick={() => {
                setActiveProject("lora");
                setActiveTab("why");
              }}
              className={`p-5 rounded-2xl border text-left transition-all space-y-3 ${
                activeProject === "lora"
                  ? "bg-purple-50/70 border-purple-300 ring-2 ring-purple-400/20 shadow-sm dark:bg-purple-950/30 dark:border-purple-400/25 "
                  : "bg-white border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] hover:bg-slate-50 dark:bg-[#18181b] dark:hover:bg-zinc-900 "
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-950/30 dark:text-purple-300 ">
                  <MapPin size={20} />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-950/30 dark:text-purple-300 ">
                  {tr("Poziție și telemetrie", "Position & telemetry")}
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tr("1. Nod de telemetrie LoRa", "1. LoRa telemetry node")}</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mt-1">
                  {tr("Transmite telemetrie de poziție prin radio, fără conexiune la internet. Recepția la distanță depinde de echipamente, teren și reglementări.", "Send position telemetry over radio without an internet connection. Range depends on equipment, terrain, and local regulations.")}
                </p>
              </div>
            </button>

            {/* Proiect 2 */}
            <button
              onClick={() => {
                setActiveProject("vfo");
                setActiveTab("why");
              }}
              className={`p-5 rounded-2xl border text-left transition-all space-y-3 ${
                activeProject === "vfo"
                  ? "bg-sky-50/70 border-sky-300 ring-2 ring-sky-400/20 shadow-sm dark:bg-sky-400/10 dark:border-sky-400/40"
                  : "bg-white border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] hover:bg-slate-50 dark:bg-[#18181b] dark:hover:bg-zinc-900 "
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                  <Radio size={20} />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 dark:bg-sky-400/10 dark:text-sky-300">
                  {tr("Generare de semnal", "Signal generation")}
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tr("2. Generator de semnal VFO", "2. VFO signal generator")}</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mt-1">
                  {tr("Un proiect de laborator pentru generarea unui semnal cu Si5351. Gama efectivă și stabilitatea depind de circuit și configurație.", "A lab project for generating signals with the Si5351. Usable range and stability depend on the circuit and setup.")}
                </p>
              </div>
            </button>

            {/* Proiect 3 */}
            <button
              onClick={() => {
                setActiveProject("cw");
                setActiveTab("why");
              }}
              className={`p-5 rounded-2xl border text-left transition-all space-y-3 ${
                activeProject === "cw"
                  ? "bg-amber-50/70 border-amber-300 ring-2 ring-amber-400/20 shadow-sm dark:bg-amber-950/30 dark:border-amber-400/25 "
                  : "bg-white border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] hover:bg-slate-50 dark:bg-[#18181b] dark:hover:bg-zinc-900 "
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300 ">
                  <Code2 size={20} />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300 ">
                  {tr("Decodare audio", "Audio decoding")}
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{tr("3. Decodor Morse (CW)", "3. Morse decoder (CW)")}</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mt-1">
                  {tr("Detectează tonuri Morse dintr-o sursă audio și afișează caracterele decodate pe ecran.", "Detect Morse tones from an audio source and display the decoded characters.")}
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* 3. STRUCTURA EXPLICATIVĂ A PROIECTULUI SELECTAT */}
        <section className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-white/[0.06] pb-4">
            <div>
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block dark:text-purple-300 ">{tr("Ghid detaliat", "Project guide")}</span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {activeProject === "lora" && tr("Nod de telemetrie LoRa (ESP32 + GPS)", "LoRa telemetry node (ESP32 + GPS)")}
                {activeProject === "vfo" && tr("Generator de semnal VFO (Si5351 + Arduino)", "VFO signal generator (Si5351 + Arduino)")}
                {activeProject === "cw" && tr("Decodor Morse (Arduino + ecran LCD)", "Morse decoder (Arduino + LCD)")}
              </h2>
            </div>

            {/* MENIU TAB-URI */}
            <div className="flex flex-wrap bg-slate-100 p-1 rounded-xl text-xs font-bold gap-1 self-start sm:self-auto dark:bg-zinc-800">
              <button
                onClick={() => setActiveTab("why")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === "why" ? "bg-white text-purple-700 shadow-sm dark:bg-zinc-900  dark:text-purple-300 " : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white"
                }`}
              >
                {tr("Cum funcționează?", "How does it work?")}
              </button>
              <button
                onClick={() => setActiveTab("hardware")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === "hardware" ? "bg-white text-purple-700 shadow-sm dark:bg-zinc-900  dark:text-purple-300 " : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white"
                }`}
              >
                {tr("Componente", "Parts")}
              </button>
              <button
                onClick={() => setActiveTab("pinout")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === "pinout" ? "bg-white text-purple-700 shadow-sm dark:bg-zinc-900  dark:text-purple-300 " : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white"
                }`}
              >
                {tr("Conexiuni", "Wiring")}
              </button>
              <button
                onClick={() => setActiveTab("code")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === "code" ? "bg-white text-purple-700 shadow-sm dark:bg-zinc-900  dark:text-purple-300 " : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white"
                }`}
              >
                {tr("Exemplu de cod", "Code example")}
              </button>
              <button
                onClick={() => setActiveTab("pitfalls")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === "pitfalls" ? "bg-white text-purple-700 shadow-sm dark:bg-zinc-900  dark:text-purple-300 " : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white"
                }`}
              >
                {tr("Siguranță și depanare", "Safety & troubleshooting")}
              </button>
            </div>
          </div>

          {/* TAB 1: LA CE TE AJUTĂ (EXPLICAT PE ÎNȚELES) */}
          {activeTab === "why" && (
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              {activeProject === "lora" && (
                <>
                  <p>
                    <strong>{tr("Ce face:", "What it does:")}</strong> {tr("Dispozitivul citește coordonatele GPS și le transmite ca telemetrie radio. Frecvența și protocolul trebuie alese în funcție de echipament și de regulile locale; nu presupune că 433 MHz este liberă pentru orice utilizare.", "The device reads GPS coordinates and sends them as radio telemetry. Choose the frequency and protocol for your hardware and local rules; do not assume 433 MHz is unrestricted for every use.")}
                  </p>
                  <p>
                    <strong>{tr("La ce folosește:", "When it helps:")}</strong> {tr("Telemetria radio poate fi utilă în zone cu acoperire mobilă slabă, dacă există un receptor compatibil în raza de acțiune. Distanța depinde de antene, relief, putere și rețeaua de recepție; afișarea pe o hartă necesită un serviciu și un protocol compatibil.", "Radio telemetry can help where mobile coverage is poor, provided a compatible receiver is within range. Range depends on antennas, terrain, power, and receiver network; map display requires a compatible service and protocol.")}
                  </p>
                </>
              )}

              {activeProject === "vfo" && (
                <>
                  <p>
                    <strong>{tr("Ce face:", "What it does:")}</strong> {tr("Un VFO (oscilator cu frecvență variabilă) furnizează semnalul de referință într-un radio. Modulul Si5351 poate genera semnale de ceas în limitele specificate de producător; stabilitatea și puritatea spectrală depind de montaj și de referința de frecvență.", "A VFO (variable-frequency oscillator) provides a tunable signal in a radio. The Si5351 can generate clock signals within its datasheet limits; stability and spectral purity depend on the circuit and reference clock.")}
                  </p>
                  <p>
                    <strong>{tr("La ce folosește:", "When it helps:")}</strong> {tr("Poți construi un instrument didactic pentru experimente cu circuite și filtre. Nu îl considera echivalentul unui generator de laborator calibrat și nu conecta ieșirea la o antenă pentru emisie fără să verifici regulile aplicabile.", "Build a learning tool for experimenting with circuits and filters. It is not a substitute for a calibrated lab generator; do not connect it to an antenna for transmission without checking the applicable rules.")}
                  </p>
                </>
              )}

              {activeProject === "cw" && (
                <>
                  <p>
                    <strong>{tr("Ce face:", "What it does:")}</strong> {tr("Arduino analizează tonurile audio Morse, estimează durata punctelor și liniilor și afișează caracterele recunoscute. Decodarea depinde de calitatea semnalului și de algoritm.", "Arduino analyzes Morse audio tones, estimates dot and dash timing, and displays the characters it recognizes. Decoding depends on signal quality and the algorithm.")}
                  </p>
                  <p>
                    <strong>{tr("La ce folosește:", "When it helps:")}</strong> {tr("Un decodor poate fi un ajutor de învățare sau accesibilitate pentru semnale CW inteligibile. Nu garantează transcrierea corectă în condiții de zgomot sau fading.", "A decoder can help with learning or reading intelligible CW signals. It cannot guarantee accurate transcription in noise or fading.")}
                  </p>
                </>
              )}
            </div>
          )}

          {/* TAB 2: LISTA DE PIESE (CE AI NEVOIE) */}
          {activeTab === "hardware" && (
            <div className="space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <ShoppingBag size={14} className="text-purple-600 dark:text-purple-300 " /> {tr("Componente necesare", "Parts you'll need")}
              </h3>

              {activeProject === "lora" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">1. {tr("Modul ESP32 + LoRa (SX1278)", "ESP32 + LoRa module (SX1278)")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Procesează datele și comunică prin radio; verifică banda, puterea și antena permise local.", "Processes data and communicates over radio; check locally permitted bands, power, and antenna requirements.")}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">2. {tr("Modul GPS (u-blox NEO-6M)", "GPS module (u-blox NEO-6M)")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Furnizează poziția estimată prin sateliți GNSS; precizia variază în funcție de recepție și mediu.", "Provides a GNSS-based position estimate; accuracy varies with reception and surroundings.")}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">3. {tr("Antenă potrivită pentru banda autorizată", "Antenna suited to the permitted band")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Folosește o antenă acordată pentru banda și modulul tău radio.", "Use an antenna tuned for your radio module and operating band.")}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">4. {tr("Acumulator 18650 și circuit de protecție", "18650 cell and protection circuit")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Alege un acumulator compatibil și un încărcător adecvat. Respectă instrucțiunile de siguranță pentru celulele Li-ion.", "Choose a compatible cell and suitable charger. Follow Li-ion battery safety instructions.")}</p>
                  </div>
                </div>
              )}

              {activeProject === "vfo" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">1. {tr("Modul Si5351", "Si5351 module")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Sintetizatorul de ceas programabil folosit în proiect.", "The programmable clock generator used in this project.")}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">2. {tr("Placă Arduino Nano / Uno", "Arduino Nano / Uno board")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Controlează sintetizatorul prin magistrala I²C.", "Controls the synthesizer over the I²C bus.")}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">3. {tr("Encoder rotativ", "Rotary encoder")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Permite ajustarea frecvenței din interfața proiectului.", "Lets you adjust the frequency from the project interface.")}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">4. {tr("Ecran OLED I²C (0,96 inchi)", "I²C OLED display (0.96 inch)")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Afișează setarea selectată; precizia depinde de calibrarea hardware.", "Shows the selected setting; accuracy depends on hardware calibration.")}</p>
                  </div>
                </div>
              )}

              {activeProject === "cw" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">1. {tr("Placă Arduino Uno sau Nano", "Arduino Uno or Nano board")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Analizează semnalul audio și estimează temporizarea tonurilor.", "Analyzes the audio signal and estimates tone timing.")}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">2. {tr("Ecran LCD 16×2 cu adaptor I²C", "16×2 LCD with I²C adapter")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Afișează caracterele decodate pe două rânduri.", "Displays decoded characters on two lines.")}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">3. {tr("Etaj de condiționare audio / filtru", "Audio conditioning stage / filter")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Adaptează nivelul audio și poate reduce zgomotul; proiectează intrarea pentru a proteja pinul microcontrolerului.", "Conditions the audio level and may reduce noise; design the input to protect the microcontroller pin.")}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">4. {tr("Cablu audio și cuplaj adecvat", "Audio cable and suitable coupling")}</span>
                    <p className="text-slate-500 dark:text-zinc-400">{tr("Conectează ieșirea audio printr-un circuit de intrare sigur, potrivit nivelurilor plăcii.", "Connect the audio output through a safe input circuit matched to the board's voltage levels.")}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DIAGRAMĂ CONEXIUNI (PINOUT CLAR) */}
          {activeTab === "pinout" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                <span className="flex items-center gap-1.5">
                  <Wrench size={16} className="text-purple-600 dark:text-purple-300 " /> {tr("Conexiuni orientative între componente:", "Reference connections between components:")}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs space-y-2">
                {activeProject === "lora" && (
                  <div className="space-y-2">
                    <div className="text-purple-400 font-bold border-b border-slate-800 pb-1">
                      {tr("ESP32 ➔ modul LoRa și GPS", "ESP32 ➔ LoRa and GPS modules")}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                      <div><span className="text-amber-400">LoRa NSS (CS)</span> ➔ ESP32 Pin GPIO 18</div>
                      <div><span className="text-amber-400">LoRa RST</span> ➔ ESP32 Pin GPIO 14</div>
                      <div><span className="text-amber-400">LoRa DIO0</span> ➔ ESP32 Pin GPIO 26</div>
                      <div><span className="text-sky-400">GPS TX</span> ➔ ESP32 Pin GPIO 34 (RX)</div>
                      <div><span className="text-sky-400">GPS RX</span> ➔ ESP32 Pin GPIO 12 (TX)</div>
                      <div><span className="text-emerald-400">{tr("Alimentare", "Power")}</span> ➔ {tr("3.3V și GND", "3.3V and GND")}</div>
                    </div>
                  </div>
                )}

                {activeProject === "vfo" && (
                  <div className="space-y-2">
                    <div className="text-sky-400 font-bold border-b border-slate-800 pb-1">
                      {tr("Arduino ➔ modul Si5351 și ecran", "Arduino ➔ Si5351 module and display")}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                      <div><span className="text-amber-400">Si5351 SDA</span> ➔ Arduino Pin A4</div>
                      <div><span className="text-amber-400">Si5351 SCL</span> ➔ Arduino Pin A5</div>
                      <div><span className="text-purple-400">Encoder Pin A</span> ➔ Arduino Pin D2</div>
                      <div><span className="text-purple-400">Encoder Pin B</span> ➔ Arduino Pin D3</div>
                      <div><span className="text-sky-400">OLED SDA/SCL</span> ➔ {tr("în paralel pe A4/A5", "in parallel on A4/A5")}</div>
                      <div><span className="text-emerald-400">{tr("Alimentare", "Power")}</span> ➔ {tr("5V și GND", "5V and GND")}</div>
                    </div>
                  </div>
                )}

                {activeProject === "cw" && (
                  <div className="space-y-2">
                    <div className="text-amber-400 font-bold border-b border-slate-800 pb-1">
                      {tr("Arduino ➔ intrare audio și ecran LCD", "Arduino ➔ audio input and LCD")}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                      <div><span className="text-amber-400">{tr("Intrare audio", "Audio input")}</span> ➔ Arduino Pin A0</div>
                      <div><span className="text-sky-400">{tr("Ecran LCD SDA", "LCD SDA")}</span> ➔ Arduino Pin A4</div>
                      <div><span className="text-sky-400">{tr("Ecran LCD SCL", "LCD SCL")}</span> ➔ Arduino Pin A5</div>
                      <div><span className="text-purple-400">{tr("Potențiometru de sensibilitate", "Sensitivity potentiometer")}</span> ➔ Arduino Pin A1</div>
                      <div><span className="text-emerald-400">{tr("Alimentare", "Power")}</span> ➔ {tr("5V și GND", "5V and GND")}</div>
                    </div>
                  </div>
                )}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 italic">
                {tr("Notă: verifică schema exactă pentru placa și modulele tale înainte de conectare. Tensiunile logice și atribuirea pinilor diferă între modele; întrerupe alimentarea înainte de recablare.", "Note: check the exact pinout for your board and modules before wiring. Logic levels and pin assignments vary by model; disconnect power before rewiring.")}
              </p>
            </div>
          )}

          {/* TAB 4: CUM FUNCȚIONEAZĂ CODUL */}
          {activeTab === "code" && (
            <div className="space-y-3 font-mono text-xs">
              <span className="text-slate-600 dark:text-zinc-400 font-sans font-bold text-xs block">
                {tr("Exemplu conceptual de procesare:", "Conceptual processing example:")}
              </span>
              <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 overflow-x-auto leading-relaxed text-[11px]">
                {activeProject === "lora" && (
                  <code>
                    <span className="text-slate-500 dark:text-zinc-400">// {tr("1. Citește coordonatele GPS", "1. Read GPS coordinates")}</span><br />
                    String gpsData = <span className="text-amber-300">getGPSLocation</span>();<br />
                    <br />
                    <span className="text-slate-500 dark:text-zinc-400">// {tr("2. Pregătește mesajul pentru protocolul ales", "2. Prepare a message for your chosen protocol")}</span><br />
                    LoRa.<span className="text-sky-300">beginPacket</span>();<br />
                    LoRa.<span className="text-amber-300">print</span>(<span className="text-emerald-300">"POSITION:"</span> + gpsData);<br />
                    LoRa.<span className="text-sky-300">endPacket</span>(); <span className="text-slate-500 dark:text-zinc-400">// {tr("Transmite numai pe o frecvență și cu parametri autorizați", "Transmit only on an authorized frequency and with permitted settings")}</span>
                  </code>
                )}

                {activeProject === "vfo" && (
                  <code>
                    <span className="text-slate-500 dark:text-zinc-400">// {tr("Actualizează setarea când rotești encoderul", "Update the setting when the encoder turns")}</span><br />
                    si5351.<span className="text-sky-300">set_freq</span>(frequency * 100ULL, SI5351_CLK0);<br />
                    display.<span className="text-amber-300">print</span>(frequency / 1000000.0); <span className="text-slate-500 dark:text-zinc-400">// {tr("Afișează MHz", "Display MHz")}</span>
                  </code>
                )}

                {activeProject === "cw" && (
                  <code>
                    <span className="text-slate-500 dark:text-zinc-400">// {tr("Măsoară durata tonului audio", "Measure the audio tone duration")}</span><br />
                    <span className="text-purple-400">if</span> (audioSignal &gt; threshold) &#123;<br />
                    &nbsp;&nbsp;duration = <span className="text-sky-300">pulseIn</span>(audioPin, HIGH);<br />
                    &nbsp;&nbsp;<span className="text-purple-400">if</span> (duration &lt; 200) <span className="text-amber-300">printToLCD</span>(<span className="text-emerald-300">"."</span>); <span className="text-slate-500 dark:text-zinc-400">// {tr("Punct", "Dot")}</span><br />
                    &nbsp;&nbsp;<span className="text-purple-400">else</span> <span className="text-amber-300">printToLCD</span>(<span className="text-emerald-300">"-"</span>); <span className="text-slate-500 dark:text-zinc-400">// {tr("Linie", "Dash")}</span><br />
                    &#125;
                  </code>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: CE SĂ NU FACI (GREȘELI CRITICE RADIO) */}
          {activeTab === "pitfalls" && (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-2 dark:bg-amber-950/30 dark:border-amber-400/25 dark:text-amber-300 ">
                <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300 ">
                  <AlertTriangle size={16} />
                  <span>{tr("Risc major: emisia fără sarcina sau antena potrivită", "Major risk: transmitting without a suitable load or antenna")}</span>
                </div>
                <p className="leading-relaxed">
                  {tr("Respectă cerințele producătorului pentru ieșirea RF. Unele etaje de emisie se pot deteriora dacă funcționează fără sarcina corectă; nu toate modulele și generatoarele au aceeași ieșire sau aceleași limite.", "Follow the manufacturer's requirements for the RF output. Some transmit stages can be damaged if operated without the correct load; modules and signal generators have different outputs and limits.")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#18181b] dark:bg-[#18181b] border border-slate-100 dark:border-white/[0.06] dark:border-white/[0.08] text-xs text-slate-600 dark:text-zinc-400 space-y-1">
                <span className="font-bold text-slate-900 dark:text-white block">{tr("Cablarea și interferențele:", "Wiring and interference:")}</span>
                <p className="leading-relaxed">
                  {tr("Păstrează conexiunile RF și de semnal conform documentației modulului. Cablarea necorespunzătoare poate introduce zgomot sau pierderi; folosește decuplarea și împământarea recomandate pentru circuit.", "Route RF and signal connections according to the module documentation. Poor wiring can add noise or loss; use the decoupling and grounding recommended for the circuit.")}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* 4. SECTIUNE MODEL 3D CARCASĂ */}
        <section className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block dark:text-purple-300 ">{tr("Carcase și protecție", "Enclosures & protection")}</span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{tr("Ai nevoie de o carcasă pentru utilizare în teren?", "Need an enclosure for field use?")}</h3>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              {tr("Poți găsi modele de carcase printabile 3D pe Printables. Verifică dimensiunile și compatibilitatea cu placa, bateria și conectorii tăi.", "Find 3D-printable enclosure designs on Printables. Check their dimensions and fit against your board, battery, and connectors.")}
            </p>
          </div>

          <a
            href="https://www.printables.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-2xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition shadow-sm shrink-0 flex items-center gap-2"
          >
            <Box size={16} className="text-purple-400" />
            <span>{tr("Descarcă modele de carcase (.STL)", "Download enclosure models (.STL)")}</span>
            <ExternalLink size={12} className="text-slate-400" />
          </a>
        </section>

        {/* 5. FOOTER COMMUNITY */}
        <section className="rounded-3xl bg-gradient-to-r from-purple-700 to-indigo-800 text-white p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2">
            <span className="text-xs font-bold text-purple-200 uppercase tracking-wider block">
              {tr("Comunitatea Reznex Hardware", "Reznex hardware community")}
            </span>
            <h3 className="text-xl sm:text-2xl font-black">{tr("Ai construit unul dintre proiecte?", "Built one of these projects?")}</h3>
            <p className="text-xs sm:text-sm text-purple-100 max-w-lg leading-relaxed font-normal">
              {tr("Trimite-ne o fotografie cu proiectul sau carcasa ta; echipa o poate selecta pentru secțiunea comunității.", "Send us a photo of your project or enclosure; the team may feature it in the community projects section.")}
            </p>
          </div>

          <Link
            href="/contact"
            className="px-6 py-3 rounded-full bg-white text-purple-900 font-bold text-xs hover:bg-purple-50 transition shadow-sm shrink-0 flex items-center gap-2 dark:bg-zinc-900 dark:text-purple-300 dark:hover:bg-purple-950/30 "
          >
            <span>{tr("Trimite proiectul", "Submit your project")}</span>
            <ArrowRight size={14} />
          </Link>
        </section>

      </main>

      <Footer />
    </div>
  );
}
