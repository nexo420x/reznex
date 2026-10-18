"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ArrowLeft, Gauge, ShieldAlert, CheckCircle2, Sliders, Activity, Zap, Flame, Thermometer } from 'lucide-react';

export default function RegulatorPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  // Stare Calculator & Simulare
  const [tensiuneIntrare, setTensiuneIntrare] = useState<number>(12); // 12V tipic auto/adaptor
  const [tensiuneIesire, setTensiuneIesire] = useState<number>(5.0); // 5V sau 3.3V
  const [curentSarcinaMa, setCurentSarcinaMa] = useState<number>(300); // 300mA

  // Calcule Inginerie
  const curentA = curentSarcinaMa / 1000;
  const diferentaTensiune = Math.max(0, tensiuneIntrare - tensiuneIesire);
  const putereDisipataW = diferentaTensiune * curentA;
  const randament = Math.min(100, Math.round((tensiuneIesire / tensiuneIntrare) * 100));

  // Rezistență termică TO-220 fără radiator: ~65 °C/W
  const rThetaJA = 65;
  const tempAmbianta = 25;
  const crestereTemp = Math.round(putereDisipataW * rThetaJA);
  const tempJonctiune = tempAmbianta + crestereTemp;

  // Stare termică
  const isOverheating = tempJonctiune > 110;
  const needsHeatsink = tempJonctiune >= 65 && tempJonctiune <= 110;

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 w-full text-zinc-900 dark:text-zinc-100">
      
      {/* Buton Înapoi Stil Apple */}
      <div className="mb-8">
        <Link
          href="/learn"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 hover:text-black transition-all group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>{tr('Înapoi la toate lecțiile', 'Back to all lessons')}</span>
        </Link>
      </div>

      {/* Header-ul ghidului */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#facc15]/20 border border-[#facc15]/50 text-[11px] font-black text-amber-950 dark:text-amber-300 uppercase tracking-wider mb-4">
          <Gauge size={13} className="text-amber-800 dark:text-amber-300 " />
          <span>{tr('Managementul Alimentării & Putere', 'Power Management & Regulation')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('Regulatoare de Tensiune: LDO vs. Buck Step-Down', 'Voltage Regulators: Linear LDO vs. Buck Step-Down')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'Cum convertești o tensiune instabilă de baterie într-un rail stabil de 3.3V / 5V, calculul disipării termice și când este obligatoriu un convertor în comutație.',
            'Converting variable battery voltages into clean 3.3V / 5V rails, thermal dissipation calculations, and when switching regulators become mandatory.'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: PRINCIPIUL DE BAZĂ */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. De ce avem nevoie de un regulator?', '1. Why do we need voltage regulators?')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Microcontrolerele (ESP32, STM32, AVR) și senzorii de precizie necesită o tensiune de alimentare extrem de stabilă. În schimb, sursele reale de alimentare sunt fluctuante: o baterie Li-Po scade de la 4.2V la 3.0V pe parcursul descărcării, iar o rețea de bord auto de 12V poate varia violent între 10.5V și 14.8V cu vârfuri inductive de peste 30V.',
            'Microcontrollers (ESP32, STM32, AVR) and precision sensors require clean, invariant voltage rails. In contrast, real-world power sources fluctuate wildly: Li-Po cells drop from 4.2V to 3.0V as they discharge, while 12V automotive power rails range from 10.5V to 14.8V with inductive spikes.'
          )}
        </p>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-wider block">
              {tr('Regula Tensiunii de Dropout (V_drop)', 'Dropout Voltage Rule (V_drop)')}
            </span>
            <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 leading-relaxed">
              {tr(
                'Pentru ca un regulator să mențină 5.0V la ieșire, tensiunea de intrare trebuie să fie de minim (Vout + Vdropout).',
                'To regulate a stable 5.0V output, the input voltage must exceed (Vout + Vdropout).'
              )}
            </div>
          </div>
          <div className="text-xs text-zinc-600 dark:text-zinc-400 font-mono shrink-0 bg-zinc-100 px-3 py-1.5 rounded-lg border border-zinc-200 dark:bg-zinc-800 dark:border-white/10">
            L7805: Vdrop ≈ 2.0V (Vin ≥ 7.0V) • AMS1117: Vdrop ≈ 1.1V (Vin ≥ 4.4V)
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 2: CALCULATORUL TERMIC ȘI DE RANDAMENT */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <Sliders size={18} className="text-zinc-950 dark:text-white" />
          <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Calculator Termic: Disipare de Putere & Temperatură Joncțiune', 'Thermal Calculator: Power Dissipation & Junction Temp')}
          </h3>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
          {tr(
            'Un regulator liniar (LDO) funcționează ca un rezistor variabil activ: diferența de tensiune (Vin - Vout) este arsă integral sub formă de CĂLDURĂ.',
            'A linear regulator behaves like an active variable resistor: the entire voltage differential (Vin - Vout) is burned off directly as HEAT.'
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Controale */}
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Tensiune Intrare (V_in):', 'Input Voltage (V_in):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{tensiuneIntrare.toFixed(1)} V</span>
              </div>
              <input
                type="range"
                min="6"
                max="24"
                step="0.5"
                value={tensiuneIntrare}
                onChange={(e) => setTensiuneIntrare(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-zinc-400 font-mono mt-1">
                <span>7V (Min L7805)</span>
                <span>12V (Sursă DC)</span>
                <span>24V (Industrial)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Tensiune Ieșire Dorită (V_out):', 'Target Output Voltage (V_out):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{tensiuneIesire.toFixed(1)} V</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTensiuneIesire(3.3)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${tensiuneIesire === 3.3 ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                >
                  3.3V (ESP32 / Logic)
                </button>
                <button
                  type="button"
                  onClick={() => setTensiuneIesire(5.0)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${tensiuneIesire === 5.0 ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                >
                  5.0V (Standard TTL)
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Curent Cerut de Sarcină (I_load):', 'Load Current (I_load):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{curentSarcinaMa} mA</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="25"
                value={curentSarcinaMa}
                onChange={(e) => setCurentSarcinaMa(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
              <span className="text-[10px] text-zinc-400 block mt-1">
                {tr('50mA = MCU idle • 300mA = Wi-Fi Tx activ • 800mA = Ecran + Senzori', '50mA = MCU idle • 300mA = Wi-Fi Tx burst • 800mA = Screen + Sensors')}
              </span>
            </div>
          </div>

          {/* Rezultat Termic & Recomandare */}
          <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-white/10">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                  {tr('Randament Energetic (η)', 'Power Efficiency (η)')}
                </span>
                <div className="text-xl font-black text-zinc-950 dark:text-white font-mono">
                  {randament}%
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                  {tr('Putere Irosită în Căldură', 'Wasted Thermal Power')}
                </span>
                <div className="text-xl font-black text-amber-700 font-mono dark:text-amber-300 ">
                  {putereDisipataW.toFixed(2)} W
                </div>
              </div>
            </div>

            {/* Indicator Temperatură */}
            <div className={`p-4 rounded-xl border transition-all ${
              isOverheating
                ? 'bg-rose-500/10 border-rose-300 text-rose-950 dark:border-rose-400/25 dark:text-rose-300 '
                : needsHeatsink
                ? 'bg-amber-500/10 border-amber-300 text-amber-950 dark:text-amber-300 dark:border-amber-400/25 '
                : 'bg-emerald-500/10 border-emerald-300 text-emerald-950 dark:border-emerald-400/25 dark:text-emerald-300 '
            }`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Thermometer size={18} className={isOverheating ? 'text-rose-600 dark:text-rose-300 ' : needsHeatsink ? 'text-amber-600 dark:text-amber-300 ' : 'text-emerald-600 dark:text-emerald-300 '} />
                  <span className="text-xs font-black uppercase tracking-wider">
                    {tr('Temperatură Estimată Joncțiune', 'Estimated Junction Temperature')}
                  </span>
                </div>
                <span className="text-xl font-mono font-black">
                  ~{tempJonctiune} °C
                </span>
              </div>

              <p className="text-xs mt-2 leading-relaxed font-medium">
                {isOverheating ? (
                  <span className="font-bold text-rose-700 dark:text-rose-300 ">
                    {tr(
                      'PERICOL: Temperatura depășește 110°C! Regulatorul va intra în protecție termică sau se va arde. Este OBLIGATORIU să folosești un convertor în comutație Buck (Step-Down).',
                      'DANGER: Junction exceeds 110°C! Thermal shutdown or destruction will occur. A switching Buck (Step-Down) converter is MANDATORY here.'
                    )}
                  </span>
                ) : needsHeatsink ? (
                  <span>
                    {tr(
                      'ATENȚIE: Regulatorul se va încinge puternic. Necesită un radiator de aluminiu (heatsink) montat pe capsula TO-220 sau un pad termic masiv de cupru pe PCB.',
                      'CAUTION: The IC will run hot. An aluminum heatsink or wide PCB thermal copper pour is strictly required.'
                    )}
                  </span>
                ) : (
                  <span>
                    {tr(
                      'STARE OPTIMĂ: Căldura generată este moderată. Regulatorul poate funcționa fără radiator suplimentar în carcase ventilate.',
                      'SAFE: Dissipation is mild. The regulator can run safely without an external heatsink in ventilated enclosures.'
                    )}
                  </span>
                )}
              </p>
            </div>

            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {tr(
                'Calcul bazat pe capsula TO-220 în aer liber (RθJA = 65°C/W la 25°C ambient).',
                'Calculations based on free-air TO-220 package (RθJA = 65°C/W at 25°C ambient).'
              )}
            </div>

          </div>

        </div>
      </section>

      {/* SECȚIUNEA 3: LDO VS BUCK STEP-DOWN COMPARISON */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('2. Ghid de Decizie: Regulator Liniar LDO vs. Convertor Buck', '2. Decision Matrix: Linear LDO vs. Buck Step-Down')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-wider block">
              {tr('Regulator Liniar (LDO) • ex: AMS1117 / LP2985 / L7805', 'Linear Regulator (LDO) • e.g. AMS1117 / LP2985 / L7805')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">{tr('Zgomot Zero, Simplitate Extremă', 'Ultra-Low Noise, Maximum Simplicity')}</div>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li><strong>{tr('Avantaje:', 'Pros:')}</strong> {tr('Ieșire impecabilă, fără riplu de înaltă frecvență. Ideal pentru circuite audio, ADC-uri de 16/24 biți și receptoare RF.', 'Clean DC output with zero switching ripple. Perfect for audio, precision ADCs, and RF front-ends.')}</li>
              <li><strong>{tr('Dezavantaje:', 'Cons:')}</strong> {tr('Randament extrem de slab dacă Vin >> Vout (restul devine căldură pură).', 'Poor efficiency when Vin >> Vout; burns all delta as pure heat.')}</li>
              <li><strong>{tr('Când îl folosești:', 'When to use:')}</strong> {tr('Când tensiunea de intrare este apropiată de ieșire (ex: 5V -> 3.3V) sau curentul este mic (< 100mA).', 'When Vin is close to Vout (e.g. 5V -> 3.3V) or low currents (< 100mA).')}</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider block dark:text-amber-300 ">
              {tr('Convertor în Comutație (Buck Step-Down) • ex: LM2596 / MP1584 / MP2307', 'Switching Buck Step-Down • e.g. LM2596 / MP1584 / MP2307')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">{tr('Randament Maxim (85% - 95%)', 'Peak Efficiency (85% - 95%)')}</div>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li><strong>{tr('Avantaje:', 'Pros:')}</strong> {tr('Nu se încălzește aproape deloc nici la trecerea de la 24V la 5V la 2A.', 'Virtually zero heat dissipation even when stepping down 24V to 5V at 2A.')}</li>
              <li><strong>{tr('Dezavantaje:', 'Cons:')}</strong> {tr('Generează zgomot de comutație (switching ripple de 20-50mV la sute de kHz). Necesită bobină inductivă și condensatori calitativi.', 'Generates high-frequency ripple; requires inductors and low-ESR capacitors.')}</li>
              <li><strong>{tr('Când îl folosești:', 'When to use:')}</strong> {tr('Alimentare motoare, servomotoare, panouri LED, proiecte pe baterii unde autonomia este critică.', 'Motors, servos, high-current LED displays, and battery-powered applications where battery life is king.')}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 4: REGULA CONDENSATOARELOR DE DECUPLARE */}
      <section className="mb-12 p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert size={20} className="text-amber-800 dark:text-amber-300 " />
          <h3 className="text-base font-black text-amber-950 dark:text-amber-300 tracking-tight">
            {tr('Regula Critică: Fără Condensatori de Filtraj, Regulatorul Devine Oscilator!', 'Critical Rule: Without Bypass Capacitors, Regulators Become Oscillators!')}
          </h3>
        </div>

        <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed dark:text-zinc-200">
          {tr(
            'Una dintre cele mai frecvente erori ale începătorilor este conectarea unui L7805 sau AMS1117 fără condensatoare la pinii de intrare și ieșire. Bucla internă de feedback a regulatorului intră în rezonanță spontană la frecvențe mari (sute de kHz), generând vârfuri de tensiune care distrug microcontrolerul conectat.',
            'A widespread rookie mistake is operating linear regulators without bypass capacitors directly across the pins. The internal feedback loop will oscillate spontaneously at high frequencies, injecting damaging spikes into your circuit.'
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-xs">
          <div className="p-3 rounded-xl bg-white/80 border border-amber-200 dark:bg-zinc-900/80 dark:border-amber-400/25 ">
            <strong>{tr('Condensator Intrare (Cin):', 'Input Cap (Cin):')}</strong> 0.33 µF (sau 10 µF electrolitic) montat cât mai aproape de pinul VIN.
          </div>
          <div className="p-3 rounded-xl bg-white/80 border border-amber-200 dark:bg-zinc-900/80 dark:border-amber-400/25 ">
            <strong>{tr('Condensator Ieșire (Cout):', 'Output Cap (Cout):')}</strong> 0.1 µF ceramic (plus 10 µF tantal/electrolitic) lipit direct la pinul VOUT.
          </div>
        </div>
      </section>

    </main>
  );
}
