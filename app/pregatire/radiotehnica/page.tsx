"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import { 
  ArrowLeft, 
  Zap, 
  Radio, 
  Activity, 
  Layers, 
  Wifi, 
  ShieldAlert, 
  ExternalLink,
  Calculator
} from "lucide-react";

export default function RadiotechnicsPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [activeTab, setActiveTab] = useState<"electronics" | "propagation" | "modulation" | "antennas">("electronics");

  // Calculator Frecvență / Lungime de undă
  const [freqInput, setFreqInput] = useState<string>("14.5");
  const wavelengthCalc = parseFloat(freqInput) > 0 ? (300 / parseFloat(freqInput)).toFixed(2) : "0";

  // Calculator Dipol Semiundă
  const [dipoleFreq, setDipoleFreq] = useState<string>("14.15");
  const dipoleLengthCalc = parseFloat(dipoleFreq) > 0 ? (142.5 / parseFloat(dipoleFreq)).toFixed(2) : "0";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#09090b] text-slate-800 dark:text-zinc-100 dark:text-zinc-100 font-sans">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6">
        
        {/* BARA RETUR */}
        <div>
          <Link 
            href="/radio/licenta-ancom" 
            className="inline-flex items-center gap-2 text-xs font-semibold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition dark:text-purple-300 dark:hover:text-purple-300 dark:bg-purple-950/30 dark:hover:bg-purple-950/30 "
          >
            <ArrowLeft size={14} /> {t("pregatire.backToStudy", "Înapoi la Modulele de Studiu")}
          </Link>
        </div>

        {/* HEADER MODUL */}
        <section className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200 dark:text-purple-300 dark:bg-purple-950/30 dark:border-purple-400/25 ">
                {t("pregatire.moduleLabel", "Modul Teoretic • ANCOM")}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {t("pregatire.radiotechTitle", "Radiotehnică & Antene")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                {t("pregatire.radiotechDescription", "Sinteză completă a principiilor de electronică, propagarea undelor electromagnetice, tipuri de modulații, antene și linii de transmisie.")}
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/pregatire/simulare"
                className="w-full sm:w-auto bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs px-5 py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
              >
                <Radio size={16} /> {t("pregatire.radiotechPractice", "Testează Grile Teorie")}
              </Link>
            </div>
          </div>
        </section>

        {/* NAVIGARE SUB-SECTIUNI */}
        <nav className="flex overflow-x-auto p-1 bg-slate-200/70 dark:bg-white/[0.06] rounded-2xl text-xs font-bold gap-1 no-scrollbar">
          {[
            { id: "electronics", label: tr("Electronică & Legi", "Electronics & Fundamentals"), icon: Zap },
            { id: "propagation", label: tr("Propagare & Ionosferă", "Propagation & Ionosphere"), icon: Layers },
            { id: "modulation", label: tr("Modulații & Benzile HF", "Modulation & HF Bands"), icon: Activity },
            { id: "antennas", label: tr("Antene, Balun & SWR", "Antennas, Baluns & SWR"), icon: Wifi },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "bg-white dark:bg-[#18181b] text-purple-900 dark:text-purple-300 shadow-sm"
                    : "text-slate-600 dark:text-zinc-400 dark:text-zinc-400 hover:text-slate-900 dark:text-white dark:hover:text-white"
                }`}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* SUB-SECTIUNE 1: ELECTRONICA & LEGI DE BAZA */}
        {activeTab === "electronics" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Zap className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Componente & Legi de Bază în Electronică", "Components & Basic Electronics Laws")}
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                  {tr("Formulele fundamentale folosite în calculul circuitelor electrice și de radiofrecvență.", "The fundamental formulas used to calculate electrical and radio-frequency circuits.")}
                </p>
              </div>

              {/* FORMULE OHM SI PUTERE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-xl space-y-2">
  <span className="text-[10px] font-extrabold uppercase text-purple-700 bg-purple-100 px-2 py-0.5 rounded dark:text-purple-300 dark:bg-purple-950/30 ">
    {tr("Relație Fundamentală", "Fundamental Relationship")}
  </span>
  <h3 className="text-xs font-bold text-slate-900 dark:text-white">{tr("Legea lui Ohm", "Ohm’s Law")}</h3>
  <div className="bg-white p-3 rounded-lg border border-slate-200 dark:border-white/[0.08] text-center font-mono text-sm text-purple-900 font-bold dark:bg-zinc-900 dark:text-purple-300 ">
    U = I · R &nbsp;⟹&nbsp; I = U / R &nbsp;|&nbsp; R = U / I
  </div>
  <p className="text-[11px] text-slate-600 dark:text-zinc-400 leading-normal">
    <strong>U</strong> = {tr("Tensiune în Volți", "Voltage in volts")} [V] | <strong>I</strong> = {tr("Intensitate în Amperi", "Current in amps")} [A] | <strong>R</strong> = {tr("Rezistență în Ohmi", "Resistance in ohms")} [Ω].
  </p>
</div>

                <div className="bg-slate-50 dark:bg-[#18181b] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-purple-700 bg-purple-100 px-2 py-0.5 rounded dark:text-purple-300 dark:bg-purple-950/30 ">
                    {tr("Disipare / Consum", "Dissipation / Consumption")}
                  </span>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">{tr("Puterea Electrică (P)", "Electrical Power (P)")}</h3>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 dark:border-white/[0.08] text-center font-mono text-sm text-purple-900 font-bold dark:bg-zinc-900 dark:text-purple-300 ">
                    P = U · I = I² · R = U² / R
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-zinc-400 leading-normal">
                    <strong>P</strong> = {tr("Putere exprimată în Wați", "Power measured in watts")} [W].
                  </p>
                </div>
              </div>

              {/* TABEL GRUPARI COMPONENTE */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">{tr("Calculul Grupărilor de Rezistoare, Condensatoare și Bobine", "Resistor, Capacitor & Inductor Combinations")}</h3>
                <div className="overflow-x-auto border border-slate-200 dark:border-white/[0.08] rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-zinc-300 font-bold dark:bg-zinc-800">
                        <th className="p-3">{tr("Tip Componentă", "Component")}</th>
                        <th className="p-3">{tr("Conectare în Serie", "Series")}</th>
                        <th className="p-3">{tr("Conectare în Paralel", "Parallel")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-700 dark:text-zinc-300 dark:divide-white/10">
                      <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                        <td className="p-3 font-bold text-slate-900 dark:text-white">Rezistoare (R)</td>
                        <td className="p-3 font-mono">R_tot = R₁ + R₂ + ... + R_n</td>
                        <td className="p-3 font-mono">R_tot = (R₁ · R₂) / (R₁ + R₂)</td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                        <td className="p-3 font-bold text-slate-900 dark:text-white">Condensatoare (C)</td>
                        <td className="p-3 font-mono">C_tot = (C₁ · C₂) / (C₁ + C₂)</td>
                        <td className="p-3 font-mono">C_tot = C₁ + C₂ + ... + C_n</td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                        <td className="p-3 font-bold text-slate-900 dark:text-white">{tr("Bobine / Inductanțe (L)", "Inductors (L)")}</td>
                        <td className="p-3 font-mono">L_tot = L₁ + L₂ + ... + L_n</td>
                        <td className="p-3 font-mono">L_tot = (L₁ · L₂) / (L₁ + L₂)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 italic">
                  {tr("* Notă: Bobinele se calculează după formule identice cu ale rezistoarelor.", "* Note: Inductors use the same combination formulas as resistors.")}
                </p>
              </div>

              {/* COMPONENTE PASIVE SI ACTIVE */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">{tr("Componente Pasive și Active", "Passive & Active Components")}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div className="border border-slate-200 dark:border-white/[0.08] p-3.5 rounded-xl space-y-1 bg-slate-50 dark:bg-zinc-900">
                    <strong className="text-purple-700 block dark:text-purple-300 ">{tr("Rezistor (Pasiv)", "Resistor (Passive)")}</strong>
                    <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {tr("Limitează curentul electric și realizează divizoare de tensiune.", "Limits current and can be used to build voltage dividers.")}
                    </p>
                  </div>

                  <div className="border border-slate-200 dark:border-white/[0.08] p-3.5 rounded-xl space-y-1 bg-slate-50 dark:bg-zinc-900">
                    <strong className="text-purple-700 block dark:text-purple-300 ">{tr("Condensator (Pasiv)", "Capacitor (Passive)")}</strong>
                    <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {tr("Stochează energie în câmp electric. Blochează DC, lasă să treacă AC. Reactanța scade cu frecvența:", "Stores energy in an electric field. Blocks DC and passes AC. Reactance decreases as frequency rises:")} <code>X_C = 1 / (2π f C)</code>.
                    </p>
                  </div>

                  <div className="border border-slate-200 dark:border-white/[0.08] p-3.5 rounded-xl space-y-1 bg-slate-50 dark:bg-zinc-900">
                    <strong className="text-purple-700 block dark:text-purple-300 ">{tr("Bobină / Inductanță (Pasiv)", "Inductor (Passive)")}</strong>
                    <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {tr("Stochează energie în câmp magnetic. Lasă să treacă DC, opune rezistență la AC. Reactanța crește cu frecvența:", "Stores energy in a magnetic field. Passes DC and resists AC. Reactance increases as frequency rises:")} <code>X_L = 2π f L</code>.
                    </p>
                  </div>

                  <div className="border border-slate-200 dark:border-white/[0.08] p-3.5 rounded-xl space-y-1 bg-slate-50 dark:bg-zinc-900">
                    <strong className="text-emerald-700 block dark:text-emerald-300 ">{tr("Diodă (Activ)", "Diode (Active)")}</strong>
                    <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {tr("Permite trecerea curentului într-un singur sens (Anod", "Allows current to flow in one direction (anode")} &rarr; {tr("Catod). Folosită pentru redresare și detecție.", "cathode). Used for rectification and detection.")}
                    </p>
                  </div>

                  <div className="border border-slate-200 dark:border-white/[0.08] p-3.5 rounded-xl space-y-1 bg-slate-50 sm:col-span-2 md:col-span-2 dark:bg-zinc-900">
                    <strong className="text-emerald-700 block dark:text-emerald-300 ">{tr("Tranzistor - BJT / MOSFET (Activ)", "Transistor - BJT / MOSFET (Active)")}</strong>
                    <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {tr("Element cu 3 terminale utilizat pentru amplificarea semnalelor radio sau audio și ca întrerupător electronic în comutație.", "A three-terminal device used to amplify radio or audio signals and as an electronic switch.")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-SECTIUNE 2: PROPAGARE & IONOSFERA */}
        {activeTab === "propagation" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Propagarea Undelor Electromagnetice", "Electromagnetic Wave Propagation")}
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                  {tr("Viteza de propagare în aer/vid este egală cu viteza luminii:", "Waves travel through air/vacuum at the speed of light:")} c ≈ 300,000 km/s (3 · 10⁸ m/s).
                </p>
              </div>
{/* CALCULATOR INTERACTIV FRECVENȚĂ / LUNGIME DE UNDĂ */}
<div className="bg-purple-50/70 border border-purple-200 p-4 rounded-2xl space-y-3 dark:bg-purple-950/30 dark:border-purple-400/25 ">
  <div className="flex items-center gap-2 text-xs font-bold text-purple-900 dark:text-purple-300 ">
    <Calculator size={16} /> {tr("Calculator Rapid: Frecvență", "Quick Calculator: Frequency")} &rarr; {tr("Lungime de undă (λ)", "Wavelength (λ)")}
  </div>
  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
    <div className="flex items-center gap-2 bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-xl px-3 py-2 text-xs">
      <span className="font-semibold text-slate-600 dark:text-zinc-400">f (MHz):</span>
      <input
        type="number"
        step="0.1"
        value={freqInput}
        onChange={(e) => setFreqInput(e.target.value)}
        className="w-20 font-bold text-purple-900 outline-none dark:text-purple-300 "
      />
    </div>
    <div className="text-xs text-slate-700 dark:text-zinc-300 flex items-center gap-1 font-mono">
      λ (metri) ≈ 300 / {freqInput || "0"} = <strong className="text-purple-700 text-sm bg-white px-2 py-1 rounded border border-purple-200 dark:bg-zinc-900 dark:text-purple-300 dark:border-purple-400/25 ">{wavelengthCalc} m</strong>
    </div>
  </div>
</div>

              {/* BENZI SI PARTICULARITATI */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-1.5 bg-slate-50 dark:bg-zinc-900">
                  <strong className="text-purple-700 block text-xs dark:text-purple-300 ">HF (3 – 30 MHz)</strong>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Propagare prin undă spațială (reflexie ionosferică). Permite legături DX la distanțe intercontinentale.", "Skywave propagation (ionospheric reflection) enables DX contacts across continents.")}
                  </p>
                </div>

                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-1.5 bg-slate-50 dark:bg-zinc-900">
                  <strong className="text-purple-700 block text-xs dark:text-purple-300 ">VHF (30 – 300 MHz)</strong>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Propagare în linie dreaptă (Line-of-Sight). Reflexii troposferice sau fenomenul de propagare sporadică (E-sporadic).", "Line-of-sight propagation, with tropospheric reflections or sporadic-E propagation.")}
                  </p>
                </div>

                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-1.5 bg-slate-50 dark:bg-zinc-900">
                  <strong className="text-purple-700 block text-xs dark:text-purple-300 ">UHF (300 – 3000 MHz)</strong>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Vizibilitate directă, atenuare prin obstacole/vegetație. Ideală pentru repetoare locale și sateliți.", "Primarily line-of-sight; obstacles and foliage weaken the signal. Commonly used for local repeaters and satellites.")}
                  </p>
                </div>
              </div>

              {/* STRATURILE IONOSFEREI */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">{tr("Straturile Ionosferei și Skip Zone", "Ionospheric Layers & Skip Zone")}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                    <strong className="text-slate-900 dark:text-white block font-bold">Stratul D (60–90 km)</strong>
                    <p className="text-slate-600 dark:text-zinc-400 text-[11px] leading-relaxed">
                      {tr("Apare doar ziua. Absorbe puternic undele HF de frecvență joasă (sub 7–10 MHz).", "Present only during the day, it strongly absorbs lower-frequency HF signals (below 7–10 MHz).")}
                    </p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                    <strong className="text-slate-900 dark:text-white block font-bold">Stratul E (90–150 km)</strong>
                    <p className="text-slate-600 dark:text-zinc-400 text-[11px] leading-relaxed">
                      {tr("Reflectă frecvențele medii. Vara poate genera fenomenul E-Sporadic (E_s) în VHF.", "Reflects mid-range frequencies. In summer, sporadic-E (Eₛ) can extend VHF coverage.")}
                    </p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 dark:border-white/[0.08] space-y-1 dark:bg-zinc-900">
                    <strong className="text-slate-900 dark:text-white block font-bold">Stratul F (150–400 km)</strong>
                    <p className="text-slate-600 dark:text-zinc-400 text-[11px] leading-relaxed">
                      {tr("Cel mai important strat HF DX. Ziua se divide în F1 și F2 (F2 oferă cele mai înalte refractări).", "The key layer for long-distance HF. During the day it splits into F1 and F2, with F2 refracting signals the highest.")}
                    </p>
                  </div>
                </div>

                <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-500/20 p-4 rounded-xl space-y-1">
                  <h4 className="text-xs font-bold text-amber-900 dark:text-amber-300">{tr("Distanța de Salt / Zona de Tăcere (Skip Zone)", "Skip Distance / Skip Zone")}</h4>
                  <p className="text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
                    {tr("Reprezintă zona cuprinsă între limita maximă de acoperire a undei de sol și primul punct unde unda reflectată din ionosferă atinge pământul. În această zonă, stația emițătoare este imposibil de recepționat.", "The area between the ground wave’s outer range and the first point where an ionospherically refracted wave returns to Earth. A transmitting station cannot be received within this zone.")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-SECTIUNE 3: MODULATII */}
        {activeTab === "modulation" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Activity className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Tipuri de Modulații și Regula Convențională SSB", "Modulation Types & the SSB Convention")}
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                  {tr("Caracteristicile modurilor de lucru folosite în radiocomunicațiile de amator.", "Key characteristics of modes used in amateur radio.")}
                </p>
              </div>

              {/* TABEL MODULATII */}
              <div className="overflow-x-auto border border-slate-200 dark:border-white/[0.08] rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-zinc-300 font-bold dark:bg-zinc-800">
                      <th className="p-3">{tr("Mod de Emisie", "Emission Mode")}</th>
                      <th className="p-3">{tr("Denumire Completă", "Full Name")}</th>
                      <th className="p-3">{tr("Descriere & Caracteristici", "Description & Features")}</th>
                      <th className="p-3 text-center">{tr("Lățime de Bandă Tipică", "Typical Bandwidth")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700 dark:text-zinc-300 dark:divide-white/10">
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-bold text-purple-700 dark:text-purple-300 ">CW</td>
                      <td className="p-3 font-medium">Continuous Wave</td>
                      <td className="p-3 text-slate-600 dark:text-zinc-400">{tr("Telegrafie Morse transmisă prin întreruperea purtătoarei.", "Morse code sent by switching the carrier on and off.")}</td>
                      <td className="p-3 text-center font-mono font-bold">100 – 500 Hz</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-bold text-purple-700 dark:text-purple-300 ">AM</td>
                      <td className="p-3 font-medium">Amplitude Modulation</td>
                      <td className="p-3 text-slate-600 dark:text-zinc-400">{tr("Modulație în amplitudine. Conține purtătoarea și ambele benzi laterale (USB + LSB).", "Amplitude modulation. Includes the carrier and both sidebands (USB + LSB).")}</td>
                      <td className="p-3 text-center font-mono font-bold">6 – 9 kHz</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-bold text-purple-700 dark:text-purple-300 ">SSB</td>
                      <td className="p-3 font-medium">Single Sideband</td>
                      <td className="p-3 text-slate-600 dark:text-zinc-400">{tr("Modulație AM cu purtătoarea și una din benzile laterale eliminate.", "AM with the carrier and one sideband suppressed.")}</td>
                      <td className="p-3 text-center font-mono font-bold">2.4 – 3 kHz</td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-zinc-900">
                      <td className="p-3 font-bold text-purple-700 dark:text-purple-300 ">FM</td>
                      <td className="p-3 font-medium">Frequency Modulation</td>
                      <td className="p-3 text-slate-600 dark:text-zinc-400">{tr("Modulație în frecvență. Oferă rezistență ridicată la zgomote atmosferice.", "Frequency modulation. Offers strong resistance to atmospheric noise.")}</td>
                      <td className="p-3 text-center font-mono font-bold">10 – 12.5 kHz</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* REGULA SSB PE HF */}
              <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-2 bg-slate-50 dark:bg-zinc-900">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">{tr("Regula Convențională SSB pe HF", "The HF SSB Convention")}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900">
                    <strong className="text-purple-700 block mb-1 dark:text-purple-300 ">LSB (Lower Sideband)</strong>
                    <p className="text-slate-600 dark:text-zinc-400 text-[11px]">
                      {tr("Se folosește pe benzile HF inferioare frecvenței de", "Used on HF bands below")} <strong>10 MHz</strong> ({tr("de exemplu", "for example")}: 1.8 MHz, 3.5 MHz, 7 MHz).
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 dark:border-white/[0.08] dark:bg-zinc-900">
                    <strong className="text-purple-700 block mb-1 dark:text-purple-300 ">USB (Upper Sideband)</strong>
                    <p className="text-slate-600 dark:text-zinc-400 text-[11px]">
                      {tr("Se folosește pe benzile HF superioare frecvenței de", "Used on HF bands above")} <strong>10 MHz</strong> (e.g. 14 MHz, 21 MHz, 28 MHz) {tr("și în", "and on")} VHF/UHF.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-SECTIUNE 4: ANTENE, BALUN SI SWR */}
        {activeTab === "antennas" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Wifi className="text-purple-700 dark:text-purple-300 " size={18} /> {tr("Antene, Linii de Transmisie și SWR", "Antennas, Transmission Lines & SWR")}
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
                  {tr("Elementele de radiație și adaptarea impedanțelor în echipamentele radio.", "Radiating elements and impedance matching in radio equipment.")}
                </p>
              </div>

              {/* CALCULATOR DIPOL SEMIUNDĂ */}
<div className="bg-purple-50/70 border border-purple-200 p-4 rounded-2xl space-y-3 dark:bg-purple-950/30 dark:border-purple-400/25 ">
  <div className="flex items-center gap-2 text-xs font-bold text-purple-900 dark:text-purple-300 ">
    <Calculator size={16} /> {tr("Calculator Antenă Dipol Semiundă (λ/2)", "Half-Wave Dipole Calculator (λ/2)")}
  </div>
  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
    <div className="flex items-center gap-2 bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] rounded-xl px-3 py-2 text-xs">
      <span className="font-semibold text-slate-600 dark:text-zinc-400">f (MHz):</span>
      <input
        type="number"
        step="0.05"
        value={dipoleFreq}
        onChange={(e) => setDipoleFreq(e.target.value)}
        className="w-20 font-bold text-purple-900 outline-none dark:text-purple-300 "
      />
    </div>
    <div className="text-xs text-slate-700 dark:text-zinc-300 font-mono">
      {tr("Lungime totală", "Total length")} L ≈ 142.5 / {dipoleFreq || "0"} = <strong className="text-purple-700 text-sm bg-white px-2 py-1 rounded border border-purple-200 dark:bg-zinc-900 dark:text-purple-300 dark:border-purple-400/25 ">{dipoleLengthCalc} {tr("metri", "meters")}</strong>
    </div>
  </div>
</div>
              {/* TIPURI DE ANTENE DE BAZA */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-2 bg-slate-50 dark:bg-zinc-900">
                  <strong className="text-slate-900 dark:text-white block text-xs font-bold">{tr("Dipol Semiundă", "Half-Wave Dipole")} (&lambda;/2)</strong>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tr("Antenă simetrică formată din doi conductori coliniari. Impedanța la rezonanță în centru este de", "A balanced antenna made of two collinear conductors. Its center-feed impedance at resonance is about")} <strong>&approx; 73 &Omega;</strong>.
                  </p>
                </div>

                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-2 bg-slate-50 dark:bg-zinc-900">
                  <strong className="text-slate-900 dark:text-white block text-xs font-bold">{tr("Verticală Sfert de Undă", "Quarter-Wave Vertical")} (&lambda;/4)</strong>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tr("Antenă asimetrică ce necesită un plan de masă (radiale). Impedanța la bază este de", "An unbalanced antenna that needs a ground plane (radials). Its feed-point impedance is about")} <strong>&approx; 36 &Omega;</strong>.
                  </p>
                </div>

                <div className="border border-slate-200 dark:border-white/[0.08] p-4 rounded-xl space-y-2 bg-slate-50 dark:bg-zinc-900">
                  <strong className="text-slate-900 dark:text-white block text-xs font-bold">{tr("Antenă Yagi-Uda (Directivă)", "Yagi-Uda Directional Antenna")}</strong>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tr("Formată din: element radiat, reflector (+5% lungime) și directori (-5% lungime). Oferă câștig și directivitate.", "Made up of a driven element, a reflector (about 5% longer) and directors (about 5% shorter). Provides gain and directivity.")}
                  </p>
                </div>
              </div>

              {/* BALUN SI IMPEDANTA */}
              <div className="bg-slate-100 p-4 rounded-xl space-y-2 dark:bg-zinc-800">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">{tr("Impedanța Standard & Adaptorul BALUN", "Standard Impedance & the BALUN")}</h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {tr("Echipamentele radio folosesc impedanța caracteristică de", "Radio equipment typically uses a characteristic impedance of")} <strong>50 &Omega;</strong> ({tr("cablu coaxial - linie asimetrică", "coaxial cable - an unbalanced line")}). <br/>
                  <strong>Balun (balanced to unbalanced):</strong> {tr("Adaptează linia asimetrică (cablu coaxial) la o antenă simetrică (dipol), eliminând curenții de manta de pe exteriorul tesei cablului și prevenind interferențele radio (RFI).", "Matches an unbalanced line (coaxial cable) to a balanced antenna (such as a dipole), suppressing common-mode current on the outside of the cable shield and helping prevent radio-frequency interference (RFI).")}
                </p>
              </div>

              {/* RISCURI SWR MARE */}
              <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl space-y-2 dark:bg-rose-950/30 dark:border-rose-400/25 ">
                <h3 className="text-xs font-bold text-rose-900 flex items-center gap-1.5 dark:text-rose-300 ">
                  <ShieldAlert className="text-rose-600 dark:text-rose-300 " size={16} /> {tr("Raportul de Undă Staționară (SWR / RUȘ) și Riscuri", "Standing Wave Ratio (SWR) & Risks")}
                </h3>
                <p className="text-xs text-rose-950 leading-relaxed dark:text-rose-300 ">
                  {tr("Măsoară gradul de adaptare dintre transceiver/cablu și antenă. Ideal:", "Measures the match between the transceiver/cable and antenna. Ideal:")} <strong>1:1</strong> | {tr("Acceptabil:", "Acceptable:")} <strong>&le; 1.5:1</strong>.
                </p>
                <div className="bg-white p-3 rounded-lg border border-rose-200 text-xs text-slate-700 dark:text-zinc-300 space-y-1 dark:bg-zinc-900 dark:border-rose-400/25 ">
                  <strong>{tr("La SWR mare", "With a high SWR")} (&gt; 2:1 {tr("sau", "or")} &gt; 3:1):</strong>
                  <ul className="list-disc list-inside space-y-0.5 text-[11px] text-slate-600 dark:text-zinc-400">
                    <li>{tr("Energia nereflectată se întoarce spre stația de emisie.", "Reflected energy travels back toward the transmitter.")}</li>
                    <li>{tr("Etajul final de putere (PA) disipă energia sub formă de căldură excesivă.", "The power amplifier (PA) may dissipate excess energy as heat.")}</li>
                    <li>{tr("Risc direct de distrugere a tranzistoarelor finale ale transceiverului.", "The transceiver’s output transistors may be damaged.")}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold">{tr("Vrei să fixezi formulele și principiile de antene?", "Ready to put antenna formulas and concepts into practice?")}</h3>
            <p className="text-xs text-slate-400">{tr("Pornește chestionarele pentru capitolul Radiotehnică și Antene.", "Try the quizzes for the Radio Engineering & Antennas chapter.")}</p>
          </div>
          <Link
            href="/pregatire/simulare"
            className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition shrink-0 flex items-center gap-2"
          >
            {tr("Pornește Simulatorul", "Start the Simulator")} <ExternalLink size={14} />
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
