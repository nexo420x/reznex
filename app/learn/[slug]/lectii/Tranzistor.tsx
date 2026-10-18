"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ArrowLeft, Cpu, ShieldAlert, CheckCircle2, Sliders, Activity, Zap, Flame, Sparkles } from 'lucide-react';

export default function TranzistorPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  // Simulator Stare
  const [bazaActiva, setBazaActiva] = useState(false);

  // Calculator Rezistență Bază în Saturație
  // Ib = (Ic / beta) * overdrive
  // Rb = (Vgpio - Vbe) / Ib
  const [vGpio, setVGpio] = useState<number>(3.3); // 3.3V ESP32 / 5V Arduino
  const [iLoadMa, setILoadMa] = useState<number>(150); // 150mA sarcină (ex: releu mic, motor)
  const [betaGain, setBetaGain] = useState<number>(100); // hFE tipic 2N2222 / BC547
  const [overdrive, setOverdrive] = useState<number>(3); // factor de supraconducție pentru saturație fermă (2x - 5x)

  // Calcule
  const vBe = 0.7; // Căderea joncțiunii Bază-Emitor Siliciu
  const ibRequiredMa = (iLoadMa / betaGain) * overdrive;
  const rbCalculated = Math.max(10, Math.round(((vGpio - vBe) / (ibRequiredMa / 1000))));

  // Rezistențe standard din seria E24
  const standardE24 = [100, 150, 220, 330, 470, 680, 1000, 1500, 2200, 3300, 4700, 10000];
  const recommendedR = standardE24.reduce((prev, curr) => 
    Math.abs(curr - rbCalculated) < Math.abs(prev - rbCalculated) ? curr : prev
  );

  // Putere disipată în Rb
  const powerDissipatedMw = Math.round(Math.pow(vGpio - vBe, 2) / (rbCalculated || 1) * 1000);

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
          <Cpu size={13} className="text-amber-800 dark:text-amber-300 " />
          <span>{tr('Semiconductori & Comutație', 'Semiconductors & Switching')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('Tranzistorul – Comutatorul Electronic de Putere', 'The Transistor: Electronic Power Switch')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'Cum controlezi curenți mari de la o ieșire digitală de 3.3V, calculul rezistenței de bază pentru saturație fermă și diferența BJT vs MOSFET.',
            'How to switch heavy loads from a 3.3V logic pin, base resistor saturation calculations, and BJT vs MOSFET fundamentals.'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: EXPLICATIA FIZICĂ & ANALOGIA ROBINETULUI */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. Ce este un tranzistor? (Analogia robinetului amplificator)', '1. What is a transistor? (The valve analogy)')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Dacă dioda este doar o supapă pasivă cu sens unic, tranzistorul bipolar NPN funcționează precum un ',
            'While a diode is a passive check-valve, an NPN bipolar transistor operates like an '
          )}
          <strong>{tr('robinet hidraulic acționat electronic', 'electrically driven flow valve')}</strong>.
          {tr(
            ' Printr-o mișcare minusculă aplicată manetei (un curent de doar câțiva miliamperi injectat în Bază), permiți unui torent masiv de apă (amperi întregi) să curgă neobstrucționat între Colector și Emitor.',
            ' By applying a minute current into the Base terminal, you allow a large current to pass freely from Collector to Emitter.'
          )}
        </p>

        {/* Pinout card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block mb-1">
              {tr('Pin 1 • Colector (C)', 'Pin 1 • Collector (C)')}
            </span>
            <div className="text-sm font-black text-zinc-900 dark:text-zinc-100 mb-1">{tr('Intrarea de sarcină', 'Load input rail')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr('Conectat la polul negativ al sarcinii tale (motor, releu, bandă LED alimentată la 12V sau 24V).', 'Connected to the negative terminal of your load (motor, relay, 12V/24V LED strip).')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 shadow-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block mb-1 dark:text-amber-300 ">
              {tr('Pin 2 • Bază (B)', 'Pin 2 • Base (B)')}
            </span>
            <div className="text-sm font-black text-amber-950 dark:text-amber-300 mb-1">{tr('Semnalul de control', 'Logic control gate')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr('Pinul logic de la microcontroler (3.3V / 5V) conectat OBLIGATORIU printr-o rezistență de limitare Rb.', 'Logic output pin from MCU, connected MANDATORILY through a current-limiting resistor Rb.')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block mb-1">
              {tr('Pin 3 • Emitor (E)', 'Pin 3 • Emitter (E)')}
            </span>
            <div className="text-sm font-black text-zinc-900 dark:text-zinc-100 mb-1">{tr('Masa de referință (GND)', 'Ground reference')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr('Legat direct la masa comună (GND) a circuitului în configurația clasică de comutație Low-Side.', 'Tied directly to common circuit GND in a classic Low-Side switching configuration.')}
            </p>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 2: SIMULATORUL INTERACTIV AL CIRCUITULUI */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Activity size={18} className="text-zinc-950 dark:text-white" />
              <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
                {tr('Simulator Interactiv: Comutație Low-Side NPN', 'Interactive Simulator: NPN Low-Side Switch')}
              </h3>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${bazaActiva ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-400/25 ' : 'bg-zinc-100 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:bg-zinc-800 dark:border-white/10 '}`}>
              {bazaActiva ? tr('Tranzistor Saturat (ON)', 'Transistor Saturated (ON)') : tr('Tranzistor Blocat (OFF)', 'Transistor Cut-Off (OFF)')}
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {tr(
              'Apasă pe butonul de semnal GPIO pentru a trimite curent în bază și a vedea cum sarcina de 12V este acționată instantaneu.',
              'Click the GPIO toggle to inject base current and observe the 12V high-power load turn on instantly.'
            )}
          </p>
        </div>

        {/* Panou vizual circuit */}
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-zinc-900/50 p-6 flex flex-col items-center justify-center gap-6">
          
          <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-xl gap-4 font-mono text-xs">
            
            {/* Sursă logică MCU */}
            <div className="flex flex-col items-center p-3 rounded-xl bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-white/10 shadow-xs w-full sm:w-36 text-center">
              <span className="text-[10px] text-zinc-400 font-sans font-bold uppercase">{tr('Microcontroler', 'MCU Output')}</span>
              <span className={`text-sm font-black mt-1 ${bazaActiva ? 'text-amber-600 dark:text-amber-300 ' : 'text-zinc-400'}`}>
                {bazaActiva ? 'GPIO: HIGH (3.3V)' : 'GPIO: LOW (0V)'}
              </span>
              <span className="text-[10px] text-zinc-400 mt-1">
                {bazaActiva ? `Ib ≈ ${(ibRequiredMa).toFixed(1)} mA` : 'Ib = 0 mA'}
              </span>
            </div>

            <div className="text-zinc-400 font-bold hidden sm:block">───[ Rb ]───▶</div>

            {/* Tranzistor Simbol SVG */}
            <div className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center ${bazaActiva ? 'bg-amber-500/10 border-amber-400 shadow-sm' : 'bg-white dark:bg-[#18181b] border-zinc-200 dark:border-white/10'}`}>
              <svg width="60" height="60" viewBox="0 0 60 60" className="overflow-visible">
                {/* Linia verticală de bază */}
                <line x1="24" y1="14" x2="24" y2="46" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                {/* Firul de intrare bază */}
                <line x1="0" y1="30" x2="24" y2="30" stroke={bazaActiva ? "#f59e0b" : "#71717a"} strokeWidth="2.5" />
                {/* Ramura Colector */}
                <line x1="24" y1="20" x2="48" y2="6" stroke={bazaActiva ? "#10b981" : "#71717a"} strokeWidth="2.5" />
                {/* Ramura Emitor cu săgeată NPN */}
                <line x1="24" y1="40" x2="48" y2="54" stroke={bazaActiva ? "#10b981" : "#71717a"} strokeWidth="2.5" />
                <polygon points="44,52 49,55 45,46" fill={bazaActiva ? "#10b981" : "#71717a"} />
              </svg>
              <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 mt-2">NPN BJT (2N2222)</span>
            </div>

            <div className="text-zinc-400 font-bold hidden sm:block">◀─── (GND)</div>

            {/* Sarcină (Motor / Bec 12V) */}
            <div className={`flex flex-col items-center p-3 rounded-xl border shadow-xs w-full sm:w-36 text-center transition-all duration-300 ${bazaActiva ? 'bg-emerald-500/10 border-emerald-300 dark:border-emerald-400/25 ' : 'bg-white dark:bg-[#18181b] border-zinc-200 dark:border-white/10'}`}>
              <span className="text-[10px] text-zinc-400 font-sans font-bold uppercase">{tr('Sarcină 12V', '12V Load')}</span>
              <div className="text-2xl my-1 animate-pulse">
                {bazaActiva ? '⚡ Motor ON' : '💤 Inactiv'}
              </div>
              <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                {bazaActiva ? `Ic ≈ ${iLoadMa} mA` : 'Ic = 0 mA'}
              </span>
            </div>

          </div>

          {/* Buton acționare */}
          <button
            onClick={() => setBazaActiva(!bazaActiva)}
            className={`w-full sm:w-auto px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-xs active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 ${
              bazaActiva
                ? 'bg-zinc-950 text-white hover:bg-zinc-800'
                : 'bg-[#facc15] text-amber-950 hover:bg-[#f5c300]'
            }`}
          >
            <Zap size={15} />
            <span>{bazaActiva ? tr('Oprește Semnalul GPIO (LOW)', 'Cut GPIO Signal (LOW)') : tr('Activează Semnalul GPIO (HIGH)', 'Send GPIO Signal (HIGH)')}</span>
          </button>
        </div>
      </section>

      {/* SECȚIUNEA 3: CALCULATORUL PENTRU REZISTENȚA DE BAZĂ (Rb) */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <Sliders size={18} className="text-zinc-950 dark:text-white" />
          <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Calculator Inginerec: Rezistența de Bază pentru Saturație Fermă', 'Engineering Calculator: Saturation Base Resistor')}
          </h3>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
          {tr(
            'Pentru ca un tranzistor să funcționeze ca un comutator curat (saturat) și să nu se încălzească în regim activ, curentul injectat în bază trebuie multiplicat cu un factor de siguranță (Overdrive 2x-5x).',
            'To ensure the transistor operates in deep saturation and does not dissipate excess heat in its active region, base current must be overdriven.'
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Slidere de configurare */}
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Tensiune logică GPIO (V_gpio):', 'Logic GPIO Voltage (V_gpio):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{vGpio.toFixed(1)} V</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setVGpio(3.3)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${vGpio === 3.3 ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                >
                  3.3V (ESP32 / STM32)
                </button>
                <button
                  type="button"
                  onClick={() => setVGpio(5.0)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${vGpio === 5.0 ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                >
                  5.0V (Arduino / AVR)
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Curent cerut de sarcină (I_c):', 'Load Current (I_c):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{iLoadMa} mA</span>
              </div>
              <input
                type="range"
                min="10"
                max="600"
                step="10"
                value={iLoadMa}
                onChange={(e) => setILoadMa(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
              <span className="text-[10px] text-zinc-400 block mt-1">
                {tr('Exemple: Releu 5V = ~70mA, Motor DC mic = ~200mA, LED puternic = ~100mA', 'Examples: 5V Relay = ~70mA, Mini DC Motor = ~200mA, High-power LED = ~100mA')}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-zinc-700 dark:text-zinc-300">{tr('Câștig DC (hFE / β):', 'DC Gain (hFE / β):')}</span>
                  <span className="font-mono text-zinc-950 dark:text-white">{betaGain}</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="300"
                  step="10"
                  value={betaGain}
                  onChange={(e) => setBetaGain(Number(e.target.value))}
                  className="w-full accent-zinc-950 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-zinc-700 dark:text-zinc-300">{tr('Factor Overdrive:', 'Overdrive Factor:')}</span>
                  <span className="font-mono text-zinc-950 dark:text-white">{overdrive}x</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="5"
                  step="1"
                  value={overdrive}
                  onChange={(e) => setOverdrive(Number(e.target.value))}
                  className="w-full accent-zinc-950 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Rezultat Recomandat */}
          <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1">
                {tr('Rezistență de Bază Teoretică (Rb)', 'Theoretical Base Resistor (Rb)')}
              </span>
              <div className="text-2xl font-black text-zinc-950 dark:text-white font-mono mb-1">
                {rbCalculated} Ω
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
                {tr(`Formulă: (${vGpio}V - 0.7V) / ${(ibRequiredMa / 1000).toFixed(4)}A`, `Formula: (${vGpio}V - 0.7V) / ${(ibRequiredMa / 1000).toFixed(4)}A`)}
              </p>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 mb-4">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 block mb-1 dark:text-amber-300 ">
                  {tr('Valoare Standard E24 Recomandată', 'Recommended E24 Standard Value')}
                </span>
                <div className="text-3xl font-black text-amber-950 dark:text-amber-300 font-mono">
                  {recommendedR >= 1000 ? `${(recommendedR / 1000).toFixed(1)} kΩ` : `${recommendedR} Ω`}
                </div>
                <span className="text-[11px] text-amber-900 font-medium block mt-1 dark:text-amber-300 ">
                  {tr(`Disipă doar ${powerDissipatedMw} mW (compatibil cu orice rezistor comun de 0.25W).`, `Dissipates only ${powerDissipatedMw} mW (compatible with any 0.25W resistor).`)}
                </span>
              </div>
            </div>

            <div className="text-xs text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0 dark:text-emerald-300 " />
              <span>
                {tr(
                  `Curentul cerut din pinul GPIO este de ${(ibRequiredMa).toFixed(1)} mA (sub limita de siguranță de 12mA).`,
                  `Required GPIO pin drive current is ${(ibRequiredMa).toFixed(1)} mA (well within the 12mA safe limit).`
                )}
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* SECȚIUNEA 4: BJT vs MOSFET — CÂND SĂ SCHIMBI TEHNOLOGIA */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('2. BJT vs MOSFET: Când alegi un tranzistor N-Channel?', '2. BJT vs MOSFET: When to switch to N-Channel MOSFET?')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Tranzistoarele clasice bipolare (BJT precum 2N2222, BC547) sunt excelente pentru curenți de până la 500mA. Însă, pentru curenți mari (1A - 30A), tensiunea de saturație Vce(sat) de ~0.2V-0.4V provoacă disipare termică inutilă, iar curentul de bază devine prea mare pentru un microcontroler. În acele cazuri, trecem la ',
            'Classic bipolar junction transistors (BJTs like 2N2222, BC547) are ideal for loads under 500mA. For heavier currents (1A - 30A), Vce(sat) creates heat and base current demands overload your MCU. In those scenarios, switch to '
          )}
          <strong>{tr('MOSFET-uri de nivel logic (Logic-Level N-Channel MOSFET)', 'Logic-Level N-Channel MOSFETs')}</strong>.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-wider block">
              {tr('Tranzistor Bipolar (BJT - NPN)', 'Bipolar Junction (BJT - NPN)')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">2N2222 / BC547 / BD139</div>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 list-disc pl-4">
              <li>{tr('Controlat în CURENT (are nevoie de curent constant în Bază)', 'CURRENT controlled (requires steady base current)')}</li>
              <li>{tr('Ideal pentru curenți mici (< 500mA), relee miniatură, buzzere', 'Best for small loads (< 500mA), micro relays, buzzers')}</li>
              <li>{tr('Cădere de tensiune Vce(sat) fixă (~0.2V - 0.4V)', 'Fixed saturation drop Vce(sat) (~0.2V - 0.4V)')}</li>
              <li>{tr('Preț extrem de redus (câțiva bani bucata)', 'Extremely inexpensive')}</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider block dark:text-amber-300 ">
              {tr('Tranzistor cu Efect de Câmp (MOSFET Logic-Level)', 'Field Effect (Logic-Level N-MOSFET)')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">IRL540N / IRLZ44N / 2N7000</div>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 list-disc pl-4">
              <li>{tr('Controlat în TENSIUNE (curent pe poartă I_gate = 0A în regim static)', 'VOLTAGE controlled (zero steady-state gate current)')}</li>
              <li>{tr('Rezistență internă minusculă Rds(on) de doar 10-40 mΩ', 'Tiny internal resistance Rds(on) of 10-40 mΩ')}</li>
              <li>{tr('Rămâne rece chiar și la curenți de 5A - 20A fără radiator masiv', 'Stays cool even at 5A - 20A without bulky heatsinks')}</li>
              <li>{tr('ATENȚIE: Alege modele cu prefixul "L" (Logic Level, Vgs(th) < 2.5V)', 'CRITICAL: Choose "L" prefix models (Logic Level, Vgs(th) < 2.5V)')}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 5: CELE 2 REGULI DE AUR LA PROIECTARE */}
      <section className="mb-12 p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldAlert size={20} className="text-amber-800 dark:text-amber-300 " />
          <h3 className="text-base font-black text-amber-950 dark:text-amber-300 tracking-tight">
            {tr('Cele 2 Reguli de Aur pentru Protecția Tranzistorului', 'Two Golden Rules for Transistor Protection')}
          </h3>
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-zinc-800 leading-relaxed dark:text-zinc-200">
          <div className="flex items-start gap-2.5">
            <span className="font-black text-amber-900 shrink-0 dark:text-amber-300 ">1.</span>
            <p>
              <strong>{tr('Rezistor de Pull-Down (10 kΩ) la Masă:', 'Pull-Down Resistor (10 kΩ) to GND:')}</strong>{' '}
              {tr(
                'Când microcontrolerul se resetează sau este în bootloader, pinii GPIO sunt în stare de înaltă impedanță (High-Z). Fără o rezistență de 10k între Bază și GND, zgomotul electromagnetic ambiental poate porni aleatoriu tranzistorul.',
                'During MCU boot or resets, GPIO pins enter High-Z mode. Without a 10k resistor between Base and GND, ambient EMI can inadvertently trigger the load.'
              )}
            </p>
          </div>

          <div className="flex items-start gap-2.5">
            <span className="font-black text-amber-900 shrink-0 dark:text-amber-300 ">2.</span>
            <p>
              <strong>{tr('Diodă Flyback antiparalel pentru sarcini inductive:', 'Flyback Diode for Inductive Loads:')}</strong>{' '}
              {tr(
                'Dacă comuți un releu, electromagnet sau motor, la oprire se creează un vârf inductiv invers de sute de volți. Montează OBLIGATORIU o diodă 1N4007 în paralel cu sarcina (catodul la +12V, anodul la colector).',
                'When switching relays, solenoids, or motors, collapsing magnetic fields induce reverse spikes of hundreds of volts. Always place a 1N4007 flyback diode antiparallel across the coil.'
              )}
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
