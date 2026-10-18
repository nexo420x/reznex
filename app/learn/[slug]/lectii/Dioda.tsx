"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ArrowLeft, Zap, ShieldAlert, CheckCircle2, Sliders, Activity } from 'lucide-react';

export default function DiodaPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  // Simulator Stare
  const [baterieInversa, setBaterieInversa] = useState(false);
  const [tipCurent, setTipCurent] = useState<'DC' | 'AC'>('DC');
  const [fazaAlternanta, setFazaAlternanta] = useState(true);

  // Calculator Rezistență de Balast LED (R = (Vin - Vf) / I)
  const [ledVin, setLedVin] = useState(5.0); // 5V USB
  const [ledVf, setLedVf] = useState(2.0); // 2V Roșu / Galben
  const [ledMa, setLedMa] = useState(15); // 15mA

  const calculatedR = Math.max(10, Math.round(((ledVin - ledVf) / (ledMa / 1000))));
  const standardR = [220, 330, 470, 1000].find((val) => val >= calculatedR) || calculatedR;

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
          <Zap size={13} className="text-amber-800 dark:text-amber-300 " />
          <span>{tr('Semiconductori Fundamentali', 'Semiconductors Guide')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('Dioda – Supapa de Sens a Curentului Electric', 'The Diode: One-Way Electrical Valve')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'Protecție la polaritate inversă, redresare AC/DC, căderea de tensiune Vf și calculul rezistenței de balast pentru orice LED.',
            'Reverse polarity protection, AC/DC rectification, forward voltage drop Vf, and LED ballast resistor calculations.'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: EXPLICATIA FIZICĂ */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. Ce este o diodă? (Analogia supapei de sens)', '1. What is a diode? (The check-valve analogy)')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Imaginează-ți o ',
            'Imagine a '
          )}
          <strong>{tr('supapă cu clapetă montată pe o țeavă hidraulică', 'hydraulic check-valve')}</strong>:
          {tr(
            ' apa poate împinge clapeta și trece înainte, dar dacă presiunea se inversează, clapeta se trântește și blochează complet returul. Exact asta face o diodă semiconductor (joncțiune P-N): lasă electronii să treacă din Anod (+) spre Catod (-) și taie complet curentul în sens invers.',
            ' water pushes the flap open in the forward direction, but reversing the flow slams it shut. A semiconductor diode (P-N junction) does the exact same thing: allows current from Anode (+) to Cathode (-), while blocking reverse current.'
          )}
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-wider block">
              {tr('Identificare Fizică pe Placă', 'Physical Package Marking')}
            </span>
            <div className="flex items-center gap-3 text-xs font-bold text-zinc-900 dark:text-zinc-100">
              <span className="px-2.5 py-1 bg-zinc-100 rounded-lg border border-zinc-200 dark:bg-zinc-800 dark:border-white/10">
                {tr('Anod (+): Fără marcaj', 'Anode (+): Clean side')}
              </span>
              <span className="px-2.5 py-1 bg-zinc-950 text-white rounded-lg border border-zinc-800">
                {tr('Catod (-): Dungă argintie / albă', 'Cathode (-): Banded stripe')}
              </span>
            </div>
          </div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
            {tr('Cădere de tensiune tipică: 0.7V (Siliciu) • 0.3V (Schottky)', 'Typical Vf: 0.7V (Silicon) • 0.3V (Schottky)')}
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 2: SIMULATORUL INTERACTIV AC / DC */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-[#facc15]/20 border border-[#facc15]/40 px-2.5 py-0.5 rounded-full mb-1.5 inline-block dark:text-amber-300 ">
            {tr('LABORATOR INTERACTIV 1', 'INTERACTIVE LAB 1')}
          </span>
          <h3 className="text-lg sm:text-xl font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Simulator Circuit: Redresare & Protecție Baterie', 'Circuit Simulator: Rectification & Protection')}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium">
            {tr(
              'Alege tipul de curent și testează polaritatea pentru a observa comportamentul diodei în timp real.',
              'Choose between DC battery or AC alternating current and toggle polarity to see conduction in action.'
            )}
          </p>
        </div>

        {/* Taburi Mod Curent */}
        <div className="flex gap-2 mb-6">
          <button
            type="button"
            onClick={() => setTipCurent('DC')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              tipCurent === 'DC'
                ? 'bg-zinc-950 text-white shadow-xs'
                : 'bg-zinc-100 text-zinc-600 dark:text-zinc-400 hover:text-black dark:bg-zinc-800 '
            }`}
          >
            {tr('Baterie (Curent Continuu DC)', 'DC Battery Supply')}
          </button>
          <button
            type="button"
            onClick={() => setTipCurent('AC')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              tipCurent === 'AC'
                ? 'bg-zinc-950 text-white shadow-xs'
                : 'bg-zinc-100 text-zinc-600 dark:text-zinc-400 hover:text-black dark:bg-zinc-800 '
            }`}
          >
            {tr('Alternator / Priză (Curent Alternativ AC)', 'AC Alternating Supply')}
          </button>
        </div>

        {/* Simulator Graphic Box */}
        <div className="bg-zinc-950 rounded-2xl p-6 border border-zinc-800 text-white font-mono flex flex-col items-center gap-6">
          
          {tipCurent === 'AC' && (
            <div className="flex items-center justify-between w-full bg-zinc-900 p-3 rounded-xl border border-zinc-800 text-xs">
              <span className="text-zinc-400">
                {tr('Alternanță sinusoidă AC:', 'AC sinusoidal half-wave:')}
              </span>
              <button
                type="button"
                onClick={() => setFazaAlternanta(!fazaAlternanta)}
                className="px-3 py-1 rounded-lg bg-[#facc15] text-black font-bold text-xs hover:bg-[#eab308] cursor-pointer"
              >
                {fazaAlternanta ? tr('Semiciclu Pozitiv (+)', 'Positive Half (+)') : tr('Semiciclu Negativ (-)', 'Negative Half (-)')}
              </button>
            </div>
          )}

          {/* Schemă Circuit Scalabilă */}
          <div className="flex items-center justify-center gap-3 sm:gap-6 w-full py-4 text-xs">
            {/* Sursa */}
            <div className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-center font-bold">
              {tipCurent === 'DC'
                ? (!baterieInversa ? '+12V DC [BAT]' : '-12V REV [BAT]')
                : (fazaAlternanta ? '+12V AC PHASE' : '-12V AC PHASE')}
            </div>

            <span className="text-zinc-600 dark:text-zinc-400 font-bold">──▶</span>

            {/* Simbol Diodă SVG */}
            <div className="flex flex-col items-center">
              <svg width="60" height="40" viewBox="0 0 60 40" className="stroke-white">
                <line x1="0" y1="20" x2="20" y2="20" strokeWidth="2" />
                <polygon
                  points="20,10 40,20 20,30"
                  fill={(tipCurent === 'DC' ? !baterieInversa : fazaAlternanta) ? '#34d399' : '#3f3f46'}
                  strokeWidth="2"
                />
                <line x1="40" y1="10" x2="40" y2="30" strokeWidth="2.5" />
                <line x1="40" y1="20" x2="60" y2="20" strokeWidth="2" />
              </svg>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1">Diodă 1N4007</span>
            </div>

            <span className="text-zinc-600 dark:text-zinc-400 font-bold">──▶</span>

            {/* Consumator / LED */}
            {(() => {
              const conducts = (tipCurent === 'DC' && !baterieInversa) || (tipCurent === 'AC' && fazaAlternanta);
              return (
                <div className={`px-4 py-2 rounded-xl border text-center font-bold transition-all duration-300 ${
                  conducts ? 'bg-amber-400 text-black border-amber-300 shadow-[0_0_20px_rgba(250,204,21,0.5)]' : 'bg-zinc-900 text-zinc-500 dark:text-zinc-400 border-zinc-800'
                }`}>
                  {conducts ? tr('BEC APRINS', 'LOAD ACTIVE') : tr('BLOCAT', 'OFF')}
                </div>
              );
            })()}
          </div>

          {/* Verdict Explicație */}
          <div className="text-xs text-center border-t border-zinc-800/80 pt-4 w-full text-zinc-300 leading-relaxed">
            {tipCurent === 'DC' ? (
              baterieInversa ? (
                <span className="text-red-400">
                  {tr('Polaritate inversată detectată! Dioda este în blocare (Reverse Bias). Circuitul tău este salvat de la scurtcircuit.', 'Reverse polarity detected! Diode is in Reverse Bias. Your downstream ICs are saved from reverse polarity destruction.')}
                </span>
              ) : (
                <span className="text-emerald-400">
                  {tr('Polaritate corectă (Forward Bias). Dioda conduce curentul spre sarcină cu o mică pierdere de ~0.7V.', 'Normal Forward Bias conduction. Current flows safely to the load with ~0.7V drop across the silicon junction.')}
                </span>
              )
            ) : (
              fazaAlternanta ? (
                <span className="text-emerald-400">
                  {tr('Jumătatea pozitivă a undei sinusoidale trece prin diodă.', 'Positive AC alternation conducts through the diode.')}
                </span>
              ) : (
                <span className="text-amber-400">
                  {tr('Jumătatea negativă a undei este tăiată complet. Aceasta este redresarea mono-alternanță!', 'Negative half-cycle is blocked. This forms a half-wave rectifier!')}
                </span>
              )
            )}
          </div>

          {tipCurent === 'DC' && (
            <button
              type="button"
              onClick={() => setBaterieInversa(!baterieInversa)}
              className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs text-white font-bold transition-all cursor-pointer"
            >
              {baterieInversa ? tr('Restabilește Polaritatea Normală (+)', 'Restore Normal Polarity (+)') : tr('Inversează Bateria (-)', 'Reverse Battery Polarity (-)')}
            </button>
          )}
        </div>
      </section>

      {/* SECȚIUNEA 3: CALCULATOR DE REZISTENȚĂ DE BALAST LED */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50 p-6 sm:p-8 dark:bg-zinc-900">
        <div className="mb-6">
          <span className="text-[10px] font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-300 bg-white border border-zinc-200 px-2.5 py-0.5 rounded-full mb-1.5 inline-block dark:bg-zinc-900 dark:border-white/10">
            {tr('LABORATOR INTERACTIV 2', 'INTERACTIVE LAB 2')}
          </span>
          <h3 className="text-lg sm:text-xl font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Calculator Rezistență de Balast pentru LED', 'LED Current-Limiting Resistor Calculator')}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium">
            {tr(
              'Un LED este tot o diodă! Fără o rezistență de limitare serie, un LED se arde în câteva milisecunde.',
              'An LED is a diode too! Without a series ballast resistor, an LED burns out within milliseconds.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] shadow-xs dark:bg-zinc-900">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-black text-zinc-900 dark:text-zinc-100 mb-1">
                <span>{tr('Tensiune Sursă (Vin):', 'Supply Voltage (Vin):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white font-bold">{ledVin} V</span>
              </div>
              <input
                type="range"
                min="3.3"
                max="12"
                step="0.1"
                value={ledVin}
                onChange={(e) => setLedVin(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
              <span className="text-[10px] text-zinc-400">3.3V (ESP32) • 5V (USB/Arduino) • 12V</span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-black text-zinc-900 dark:text-zinc-100 mb-1">
                <span>{tr('Cădere de Tensiune LED (Vf):', 'LED Forward Drop (Vf):')}</span>
                <span className="font-mono text-amber-800 font-bold dark:text-amber-300 ">{ledVf} V</span>
              </div>
              <input
                type="range"
                min="1.8"
                max="3.4"
                step="0.1"
                value={ledVf}
                onChange={(e) => setLedVf(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
              <span className="text-[10px] text-zinc-400">~1.8V Roșu • ~2.1V Verde • ~3.2V Albastru/Alb</span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-black text-zinc-900 dark:text-zinc-100 mb-1">
                <span>{tr('Curent Dorit LED (I):', 'Desired Current (I):')}</span>
                <span className="font-mono text-emerald-700 font-bold dark:text-emerald-300 ">{ledMa} mA</span>
              </div>
              <input
                type="range"
                min="5"
                max="25"
                value={ledMa}
                onChange={(e) => setLedMa(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
              <span className="text-[10px] text-zinc-400">10-20mA este optim pentru un LED standard</span>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3 bg-zinc-50 p-5 rounded-xl border border-zinc-200/80 dark:border-white/[0.08] font-mono text-xs dark:bg-zinc-900">
            <div>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                {tr('Formula: R = (Vin - Vf) / I', 'Formula: R = (Vin - Vf) / I')}
              </span>
              <span className="text-2xl font-black text-zinc-950 dark:text-white font-mono">
                {calculatedR} Ω
              </span>
              <span className="text-[11px] text-zinc-600 dark:text-zinc-400 block mt-1">
                {tr('Valoare comercială standard E24 recomandată:', 'Closest E24 standard value:')}{' '}
                <strong className="text-amber-800 text-sm dark:text-amber-300 ">{standardR} Ω</strong>
              </span>
            </div>

            <div className="pt-2 border-t border-zinc-200 dark:border-white/10">
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                {tr('Putere disipată pe rezistență:', 'Resistor Power Loss:')}
              </span>
              <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                {((ledVin - ledVf) * (ledMa / 1000) * 1000).toFixed(1)} mW (Sub 250mW, rezistor standard 1/4W e perfect)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 4: TIPURI CHEIE DE DIODE */}
      <section className="mb-16 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('2. Tipuri de diode indispensabile pe bancul de lucru', '2. Essential Diode Types in the Lab')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
            <span className="text-[10px] font-black uppercase text-zinc-700 dark:text-zinc-300 bg-zinc-100 px-2 py-0.5 rounded-md mb-2 inline-block dark:bg-zinc-800">
              SERIA 1N400x
            </span>
            <h4 className="font-black text-sm text-zinc-950 dark:text-white mb-1">
              {tr('Diodă de Redresare (ex: 1N4007)', 'Rectifier Diode (e.g. 1N4007)')}
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr(
                'Suportă până la 1000V și 1A. Ideală pentru punți redresoare, protecție la relee inductive (Flyback diode) și surse clasice.',
                'Handles up to 1000V and 1A. Ideal for rectifier bridges, inductive relay flyback protection, and linear power supplies.'
              )}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
            <span className="text-[10px] font-black uppercase text-amber-800 bg-[#facc15]/20 px-2 py-0.5 rounded-md mb-2 inline-block dark:text-amber-300 ">
              CĂDERE MICĂ (LOW VF)
            </span>
            <h4 className="font-black text-sm text-zinc-950 dark:text-white mb-1">
              {tr('Diodă Schottky (ex: 1N5819 / BAT54)', 'Schottky Diode (e.g. 1N5819 / BAT54)')}
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr(
                'Comută ultra-rapid și are cădere de tensiune de doar 0.2V - 0.3V (față de 0.7V). Esențială în circuite pe baterii și convertoare comutație (Buck/Boost).',
                'Switches ultra-fast with only 0.2V - 0.3V drop (vs 0.7V). Essential in battery-operated gear and switching converters.'
              )}
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
