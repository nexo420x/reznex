"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslations } from "@/context/LocaleContext";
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
  const [activeTab, setActiveTab] = useState<"electronics" | "propagation" | "modulation" | "antennas">("electronics");

  // Calculator Frecvență / Lungime de undă
  const [freqInput, setFreqInput] = useState<string>("14.5");
  const wavelengthCalc = parseFloat(freqInput) > 0 ? (300 / parseFloat(freqInput)).toFixed(2) : "0";

  // Calculator Dipol Semiundă
  const [dipoleFreq, setDipoleFreq] = useState<string>("14.15");
  const dipoleLengthCalc = parseFloat(dipoleFreq) > 0 ? (142.5 / parseFloat(dipoleFreq)).toFixed(2) : "0";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-10 space-y-6">
        
        {/* BARA RETUR */}
        <div>
          <Link 
            href="/radio/licenta-ancom" 
            className="inline-flex items-center gap-2 text-xs font-semibold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition"
          >
            <ArrowLeft size={14} /> {t("pregatire.backToStudy", "Înapoi la Modulele de Studiu")}
          </Link>
        </div>

        {/* HEADER MODUL */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
                {t("pregatire.moduleLabel", "Modul Teoretic • ANCOM")}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {t("pregatire.radiotechTitle", "Radiotehnică & Antene")}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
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
        <nav className="flex overflow-x-auto p-1 bg-slate-200/70 rounded-2xl text-xs font-bold gap-1 no-scrollbar">
          {[
            { id: "electronics", label: "Electronică & Legi", icon: Zap },
            { id: "propagation", label: "Propagare & Ionosferă", icon: Layers },
            { id: "modulation", label: "Modulații & Benzile HF", icon: Activity },
            { id: "antennas", label: "Antene, Balun & SWR", icon: Wifi },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "bg-white text-purple-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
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
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="text-purple-700" size={18} /> Componente & Legi de Bază în Electronică
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Formulele fundamentale folosite în calculul circuitelor electrice și de radiofrecvență.
                </p>
              </div>

              {/* FORMULE OHM SI PUTERE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
  <span className="text-[10px] font-extrabold uppercase text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
    Relație Fundamentală
  </span>
  <h3 className="text-xs font-bold text-slate-900">Legea lui Ohm</h3>
  <div className="bg-white p-3 rounded-lg border border-slate-200 text-center font-mono text-sm text-purple-900 font-bold">
    U = I · R &nbsp;⟹&nbsp; I = U / R &nbsp;|&nbsp; R = U / I
  </div>
  <p className="text-[11px] text-slate-600 leading-normal">
    <strong>U</strong> = Tensiune în Volți [V] | <strong>I</strong> = Intensitate în Amperi [A] | <strong>R</strong> = Rezistență în Ohmi [Ω].
  </p>
</div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-extrabold uppercase text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                    Disipare / Consum
                  </span>
                  <h3 className="text-xs font-bold text-slate-900">Puterea Electrică (P)</h3>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-center font-mono text-sm text-purple-900 font-bold">
                    P = U · I = I² · R = U² / R
                  </div>
                  <p className="text-[11px] text-slate-600 leading-normal">
                    <strong>P</strong> = Putere exprimată în Wați [W].
                  </p>
                </div>
              </div>

              {/* TABEL GRUPARI COMPONENTE */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Calculul Grupărilor de Rezistoare, Condensatoare și Bobine</h3>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
                        <th className="p-3">Tip Componentă</th>
                        <th className="p-3">Conectare în Serie</th>
                        <th className="p-3">Conectare în Paralel</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-700">
                      <tr className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900">Rezistoare (R)</td>
                        <td className="p-3 font-mono">R_tot = R₁ + R₂ + ... + R_n</td>
                        <td className="p-3 font-mono">R_tot = (R₁ · R₂) / (R₁ + R₂)</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900">Condensatoare (C)</td>
                        <td className="p-3 font-mono">C_tot = (C₁ · C₂) / (C₁ + C₂)</td>
                        <td className="p-3 font-mono">C_tot = C₁ + C₂ + ... + C_n</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900">Bobine / Inductanțe (L)</td>
                        <td className="p-3 font-mono">L_tot = L₁ + L₂ + ... + L_n</td>
                        <td className="p-3 font-mono">L_tot = (L₁ · L₂) / (L₁ + L₂)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-slate-500 italic">
                  * Notă: Bobinele se calculează după formule identice cu ale rezistoarelor.
                </p>
              </div>

              {/* COMPONENTE PASIVE SI ACTIVE */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Componente Pasive și Active</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1 bg-slate-50">
                    <strong className="text-purple-700 block">Rezistor (Pasiv)</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Limitează curentul electric și realizează divizoare de tensiune.
                    </p>
                  </div>

                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1 bg-slate-50">
                    <strong className="text-purple-700 block">Condensator (Pasiv)</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Stochează energie în câmp electric. Blochează DC, lasă să treacă AC. Reactanța scade cu frecvența: <code>X_C = 1 / (2π f C)</code>.
                    </p>
                  </div>

                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1 bg-slate-50">
                    <strong className="text-purple-700 block">Bobină / Inductanță (Pasiv)</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Stochează energie în câmp magnetic. Lasă să treacă DC, opune rezistență la AC. Reactanța crește cu frecvența: <code>X_L = 2π f L</code>.
                    </p>
                  </div>

                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1 bg-slate-50">
                    <strong className="text-emerald-700 block">Diodă (Activ)</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Permite trecerea curentului într-un singur sens (Anod &rarr; Catod). Folosită pentru redresare și detecție.
                    </p>
                  </div>

                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1 bg-slate-50 sm:col-span-2 md:col-span-2">
                    <strong className="text-emerald-700 block">Tranzistor - BJT / MOSFET (Activ)</strong>
                    <p className="text-slate-600 leading-relaxed">
                      Element cu 3 terminale utilizat pentru amplificarea semnalelor radio sau audio și ca întrerupător electronic în comutație.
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
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="text-purple-700" size={18} /> Propagarea Undelor Electromagnetice
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Viteza de propagare în aer/vid este egală cu viteza luminii: c ≈ 300.000 km/s (3 · 10⁸ m/s).
                </p>
              </div>
{/* CALCULATOR INTERACTIV FRECVENȚĂ / LUNGIME DE UNDĂ */}
<div className="bg-purple-50/70 border border-purple-200 p-4 rounded-2xl space-y-3">
  <div className="flex items-center gap-2 text-xs font-bold text-purple-900">
    <Calculator size={16} /> Calculator Rapid: Frecvență &rarr; Lungime de undă (λ)
  </div>
  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
    <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs">
      <span className="font-semibold text-slate-600">f (MHz):</span>
      <input
        type="number"
        step="0.1"
        value={freqInput}
        onChange={(e) => setFreqInput(e.target.value)}
        className="w-20 font-bold text-purple-900 outline-none"
      />
    </div>
    <div className="text-xs text-slate-700 flex items-center gap-1 font-mono">
      λ (metri) ≈ 300 / {freqInput || "0"} = <strong className="text-purple-700 text-sm bg-white px-2 py-1 rounded border border-purple-200">{wavelengthCalc} m</strong>
    </div>
  </div>
</div>

              {/* BENZI SI PARTICULARITATI */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-slate-200 p-4 rounded-xl space-y-1.5 bg-slate-50">
                  <strong className="text-purple-700 block text-xs">HF (3 – 30 MHz)</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Propagare prin undă spațială (reflexie ionosferică). Permite legături DX la distanțe intercontinentale.
                  </p>
                </div>

                <div className="border border-slate-200 p-4 rounded-xl space-y-1.5 bg-slate-50">
                  <strong className="text-purple-700 block text-xs">VHF (30 – 300 MHz)</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Propagare în linie dreaptă (Line-of-Sight). Reflexii troposferice sau fenomenul de propagare sporadică (E-sporadic).
                  </p>
                </div>

                <div className="border border-slate-200 p-4 rounded-xl space-y-1.5 bg-slate-50">
                  <strong className="text-purple-700 block text-xs">UHF (300 – 3000 MHz)</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Vizibilitate directă, atenuare prin obstacole/vegetație. Ideală pentru repetoare locale și sateliți.
                  </p>
                </div>
              </div>

              {/* STRATURILE IONOSFEREI */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Straturile Ionosferei și Skip Zone</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                    <strong className="text-slate-900 block font-bold">Stratul D (60–90 km)</strong>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      Apare doar ziua. Absorbe puternic undele HF de frecvență joasă (sub 7–10 MHz).
                    </p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                    <strong className="text-slate-900 block font-bold">Stratul E (90–150 km)</strong>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      Reflectă frecvențele medii. Vara poate genera fenomenul E-Sporadic (E_s) în VHF.
                    </p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                    <strong className="text-slate-900 block font-bold">Stratul F (150–400 km)</strong>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      Cel mai important strat HF DX. Ziua se divide în F1 și F2 (F2 oferă cele mai înalte refractări).
                    </p>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl space-y-1">
                  <h4 className="text-xs font-bold text-amber-900">Distanța de Salt / Zona de Tăcere (Skip Zone)</h4>
                  <p className="text-xs text-amber-950 leading-relaxed">
                    Reprezintă zona cuprinsă între limita maximă de acoperire a undei de sol și primul punct unde unda reflectată din ionosferă atinge pământul. În această zonă, stația emițătoare este imposibil de recepționat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-SECTIUNE 3: MODULATII */}
        {activeTab === "modulation" && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="text-purple-700" size={18} /> Tipuri de Modulații și Regula Convențională SSB
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Caracteristicile modurilor de lucru folosite în radiocomunicațiile de amator.
                </p>
              </div>

              {/* TABEL MODULATII */}
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
                      <th className="p-3">Mod de Emisie</th>
                      <th className="p-3">Denumire Complete</th>
                      <th className="p-3">Descriere & Caracteristici</th>
                      <th className="p-3 text-center">Lățime de Bandă Tipică</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-purple-700">CW</td>
                      <td className="p-3 font-medium">Continuous Wave</td>
                      <td className="p-3 text-slate-600">Telegrafie Morse transmisă prin întreruperea purtătoarei.</td>
                      <td className="p-3 text-center font-mono font-bold">100 – 500 Hz</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-purple-700">AM</td>
                      <td className="p-3 font-medium">Amplitude Modulation</td>
                      <td className="p-3 text-slate-600">Modulație în amplitudine. Conține purtătoarea și ambele benzi laterale (USB + LSB).</td>
                      <td className="p-3 text-center font-mono font-bold">6 – 9 kHz</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-purple-700">SSB</td>
                      <td className="p-3 font-medium">Single Sideband</td>
                      <td className="p-3 text-slate-600">Modulație AM cu purtătoarea și una din benzile laterale eliminate.</td>
                      <td className="p-3 text-center font-mono font-bold">2.4 – 3 kHz</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-purple-700">FM</td>
                      <td className="p-3 font-medium">Frequency Modulation</td>
                      <td className="p-3 text-slate-600">Modulație în frecvență. Oferă rezistență ridicată la zgomote atmosferice.</td>
                      <td className="p-3 text-center font-mono font-bold">10 – 12.5 kHz</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* REGULA SSB PE HF */}
              <div className="border border-slate-200 p-4 rounded-xl space-y-2 bg-slate-50">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Regula Convențională SSB pe HF</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <strong className="text-purple-700 block mb-1">LSB (Lower Sideband)</strong>
                    <p className="text-slate-600 text-[11px]">
                      Se folosește pe benzile HF inferioare frecvenței de <strong>10 MHz</strong> (ex: 1.8 MHz, 3.5 MHz, 7 MHz).
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <strong className="text-purple-700 block mb-1">USB (Upper Sideband)</strong>
                    <p className="text-slate-600 text-[11px]">
                      Se folosește pe benzile HF superioare frecvenței de <strong>10 MHz</strong> (ex: 14 MHz, 21 MHz, 28 MHz) și în VHF/UHF.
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
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Wifi className="text-purple-700" size={18} /> Antene, Linii de Transmisie și SWR
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Elementele de radiație și adaptarea impedanțelor în echipamentele radio.
                </p>
              </div>

              {/* CALCULATOR DIPOL SEMIUNDĂ */}
<div className="bg-purple-50/70 border border-purple-200 p-4 rounded-2xl space-y-3">
  <div className="flex items-center gap-2 text-xs font-bold text-purple-900">
    <Calculator size={16} /> Calculator Antenă Dipol Semiundă (λ/2)
  </div>
  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
    <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs">
      <span className="font-semibold text-slate-600">f (MHz):</span>
      <input
        type="number"
        step="0.05"
        value={dipoleFreq}
        onChange={(e) => setDipoleFreq(e.target.value)}
        className="w-20 font-bold text-purple-900 outline-none"
      />
    </div>
    <div className="text-xs text-slate-700 font-mono">
      Lungime totală L ≈ 142.5 / {dipoleFreq || "0"} = <strong className="text-purple-700 text-sm bg-white px-2 py-1 rounded border border-purple-200">{dipoleLengthCalc} metri</strong>
    </div>
  </div>
</div>
              {/* TIPURI DE ANTENE DE BAZA */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border border-slate-200 p-4 rounded-xl space-y-2 bg-slate-50">
                  <strong className="text-slate-900 block text-xs font-bold">Dipol Semiundă (&lambda;/2)</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Antenă simetrică formată din doi conductori coliniari. Impedanța la rezonanță în centru este de <strong>&approx; 73 &Omega;</strong>.
                  </p>
                </div>

                <div className="border border-slate-200 p-4 rounded-xl space-y-2 bg-slate-50">
                  <strong className="text-slate-900 block text-xs font-bold">Verticală Sfert de Undă (&lambda;/4)</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Antenă asimetrică ce necesită un plan de masă (radiale). Impedanța la bază este de <strong>&approx; 36 &Omega;</strong>.
                  </p>
                </div>

                <div className="border border-slate-200 p-4 rounded-xl space-y-2 bg-slate-50">
                  <strong className="text-slate-900 block text-xs font-bold">Antenă Yagi-Uda (Directivă)</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Formată din: element radiat, reflector (+5% lungime) și directori (-5% lungime). Oferă câștig și directivitate.
                  </p>
                </div>
              </div>

              {/* BALUN SI IMPEDANTA */}
              <div className="bg-slate-100 p-4 rounded-xl space-y-2">
                <h3 className="text-xs font-bold text-slate-900">Impedanța Standard & Adaptorul BALUN</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Echipamentele radio folosesc impedanța caracteristică de <strong>50 &Omega;</strong> (cablu coaxial - linie asimetrică). <br/>
                  <strong>Balun-ul (BALanced to UNbalanced):</strong> Adaptează linia asimetrică (cablu coaxial) la o antenă simetrică (dipol), eliminând curenții de manta de pe exteriorul tesei cablului și prevenind interferențele radio (RFI).
                </p>
              </div>

              {/* RISCURI SWR MARE */}
              <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl space-y-2">
                <h3 className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
                  <ShieldAlert className="text-rose-600" size={16} /> Raportul de Undă Staționară (SWR / RUȘ) și Riscuri
                </h3>
                <p className="text-xs text-rose-950 leading-relaxed">
                  Măsoară gradul de adaptare dintre transceiver/cablu și antenă. Ideal: <strong>1:1</strong> | Acceptabil: <strong>&le; 1.5:1</strong>.
                </p>
                <div className="bg-white p-3 rounded-lg border border-rose-200 text-xs text-slate-700 space-y-1">
                  <strong>La SWR mare (&gt; 2:1 sau &gt; 3:1):</strong>
                  <ul className="list-disc list-inside space-y-0.5 text-[11px] text-slate-600">
                    <li>Energia nereflectată se întoarce spre stația de emisie.</li>
                    <li>Etajul final de putere (PA) disipă energia sub formă de căldură excesivă.</li>
                    <li>Risc direct de distrugere a tranzistoarelor finale ale transceiverului.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold">Vrei să fixezi formulele și principiile de antene?</h3>
            <p className="text-xs text-slate-400">Pornește chestionarele pentru capitolul Radiotehnică și Antene.</p>
          </div>
          <Link
            href="/pregatire/simulare"
            className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition shrink-0 flex items-center gap-2"
          >
            Porneste Simulatorul <ExternalLink size={14} />
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}