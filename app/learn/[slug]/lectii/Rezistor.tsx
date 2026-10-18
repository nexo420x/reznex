"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ArrowLeft, Zap, Sliders, CheckCircle2, ShieldAlert, Cpu } from 'lucide-react';

export default function RezistorPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  // Divizor de Tensiune
  const [r1, setR1] = useState(10); // în kOhmi
  const [r2, setR2] = useState(10); // în kOhmi
  const [vin, setVin] = useState(12); // Tensiunea de intrare (12V baterie, 5V, 24V)

  // Vout = Vin * (R2 / (R1 + R2))
  const vout = (vin * (r2 / (r1 + r2))).toFixed(2);
  const currentMa = (vin / ((r1 + r2) * 1000) * 1000).toFixed(3); // mA

  // Calculator Legea lui Ohm & Putere
  const [ohmV, setOhmV] = useState(5);
  const [ohmR, setOhmR] = useState(220); // Ohmi
  const ohmI = (ohmV / ohmR); // Amperi
  const ohmPowerMw = (ohmV * ohmI * 1000).toFixed(1); // mW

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
          <span>{tr('Componente Pasive Fundamentale', 'Passive Components Guide')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('Rezistența Electrică și Divizorul de Tensiune', 'Electrical Resistance & Voltage Divider')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'Cum controlezi fluxul de curent, cum protejezi LED-urile și cum cobori în deplină siguranță semnale mari (12V/24V) pentru pinii de 3.3V/5V ai unui ESP32 sau Arduino.',
            'How to control current flow, protect LEDs, and safely scale down high voltages (12V/24V) for 3.3V/5V microcontroller ADC pins.'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: CE ESTE & POVESTEA REZNEX */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. Ce este un rezistor? (Și originea numelui Reznex)', '1. What is a resistor? (And the Reznex origin)')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Dacă electronii circulă printr-un conductor metalic asemenea apei printr-o țeavă, rezistorul reprezintă o ',
            'If electrons flow through a wire like water through a pipe, a resistor is a '
          )}
          <strong>{tr('strangulare calibrată a conductei', 'calibrated narrowing of that pipe')}</strong>.
          {tr(
            ' El opune rezistență trecerii curentului (I), disipând surplusul de energie sub formă de căldură, protejând astfel componentele semiconductoare sensibile împotriva distrugerii prin supracurent.',
            ' It resists electric current (I), dissipating excess energy as heat and shielding sensitive silicon semiconductors from catastrophic overcurrent.'
          )}
        </p>

        {/* Casetă Poveste Brand Reznex */}
        <div className="my-6 p-5 bg-[#facc15]/10 border-l-4 border-[#facc15] rounded-r-2xl text-xs sm:text-sm text-zinc-800 leading-relaxed shadow-xs dark:text-zinc-200">
          <strong className="text-zinc-950 dark:text-white font-black">{tr('Originea numelui REZNEX:', 'The REZNEX Name Origin:')}</strong>{' '}
          {tr(
            'Numele platformei Reznex are o semnificație inginerească directă. ',
            'The name Reznex carries direct engineering roots. '
          )}
          <strong className="text-zinc-950 dark:text-white font-bold">Rez</strong>{' '}
          {tr(
            'provine de la Rezistență (piesa de temelie care stă la baza oricărui circuit electronic din lume), iar ',
            'comes from Resistance (the foundational component in every electronic circuit), while '
          )}
          <strong className="text-zinc-950 dark:text-white font-bold">Nex</strong>{' '}
          {tr(
            'este porecla istorică a creatorului (Nexo). Astfel a luat naștere Reznex: rețeaua dedicată celor care construiesc fizic cu mâinile lor.',
            'is the creator nickname (Nexo). Thus Reznex was born: the network for those who engineer physical hardware.'
          )}
        </div>
      </section>

      {/* SECȚIUNEA 2: SIMULATOR INTERACTIV DIVIZOR DE TENSIUNE */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-[#facc15]/20 border border-[#facc15]/40 px-2.5 py-0.5 rounded-full mb-1.5 inline-block dark:text-amber-300 ">
            {tr('LABORATOR INTERACTIV 1', 'INTERACTIVE LAB 1')}
          </span>
          <h3 className="text-lg sm:text-xl font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Simulator: Divizor de Tensiune în Timp Real', 'Simulator: Real-Time Voltage Divider')}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium">
            {tr(
              'Ajustează tensiunea sursei Vin și valorile rezistențelor R1 și R2 pentru a vedea tensiunea Vout rezultată la mijloc.',
              'Adjust the input voltage Vin and resistor values R1 and R2 to see the midpoint output voltage Vout.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-zinc-50 p-6 rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] dark:bg-zinc-900">
          
          {/* Slidere */}
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-black text-zinc-900 dark:text-zinc-100 mb-1.5">
                <span>{tr('Tensiune Intrare (Vin):', 'Input Voltage (Vin):')}</span>
                <span className="text-zinc-950 dark:text-white font-mono text-sm font-bold">{vin} V</span>
              </div>
              <input
                type="range"
                min="3"
                max="24"
                step="0.5"
                value={vin}
                onChange={(e) => setVin(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
              <span className="text-[10px] text-zinc-400">3.3V — 24V (Auto / Industrial)</span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-black text-zinc-900 dark:text-zinc-100 mb-1.5">
                <span>{tr('Rezistența 1 (R1 - sus):', 'Resistor 1 (R1 - high side):')}</span>
                <span className="text-amber-800 font-mono text-sm font-bold dark:text-amber-300 ">{r1} kΩ</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={r1}
                onChange={(e) => setR1(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-black text-zinc-900 dark:text-zinc-100 mb-1.5">
                <span>{tr('Rezistența 2 (R2 - masă):', 'Resistor 2 (R2 - low side):')}</span>
                <span className="text-emerald-700 font-mono text-sm font-bold dark:text-emerald-300 ">{r2} kΩ</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={r2}
                onChange={(e) => setR2(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>
          </div>

          {/* Schemă Grafică Stil Apple Terminal */}
          <div className="flex flex-col items-center bg-white p-6 rounded-2xl border border-zinc-200 shadow-xs font-mono text-xs w-full dark:bg-zinc-900 dark:border-white/10">
            <div className="border border-zinc-300 px-4 py-1.5 bg-zinc-100 rounded-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2 dark:border-white/10 dark:bg-zinc-800">
              Vin: {vin} V
            </div>
            <div className="text-zinc-400">│</div>
            
            <div className="border border-amber-300 px-5 py-2 bg-amber-50 rounded-xl text-center min-w-[130px] my-1 dark:border-amber-400/25 dark:bg-amber-950/30 ">
              <div className="font-black text-amber-950 dark:text-amber-300">R1</div>
              <div className="text-[11px] text-amber-800 dark:text-amber-300 ">{r1} kΩ</div>
            </div>
            
            <div className="text-zinc-400 my-0.5 flex items-center gap-1 font-bold">
              <span>├───▶</span>
              <span className="text-sm font-black px-2.5 py-1 rounded-lg bg-black text-[#facc15]">
                Vout: {vout} V
              </span>
            </div>
            
            <div className="border border-emerald-300 px-5 py-2 bg-emerald-50 rounded-xl text-center min-w-[130px] my-1 dark:border-emerald-400/25 dark:bg-emerald-950/30 ">
              <div className="font-black text-emerald-950 dark:text-emerald-300 ">R2</div>
              <div className="text-[11px] text-emerald-800 dark:text-emerald-300 ">{r2} kΩ</div>
            </div>
            
            <div className="text-zinc-400">│</div>
            <div className="border border-zinc-300 px-4 py-1 bg-zinc-200 rounded-lg text-[10px] text-zinc-700 dark:text-zinc-300 font-bold dark:border-white/10 dark:bg-zinc-800">
              GND (0V)
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-100 w-full text-center text-[11px] text-zinc-500 dark:text-zinc-400 dark:border-white/10">
              {tr('Curent consumat pe divizor:', 'Current drawn by divider:')} <strong>{currentMa} mA</strong>
            </div>
          </div>
        </div>

        {/* Verdict de Securitate Logică */}
        <div className="mt-5 text-center">
          {Number(vout) <= 3.3 ? (
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-400/25 ">
              <CheckCircle2 size={15} />
              {tr(`Sigur pentru ESP32 & STM32 (Vout = ${vout}V <= 3.3V)`, `Safe for ESP32 & STM32 (Vout = ${vout}V <= 3.3V)`)}
            </span>
          ) : Number(vout) <= 5.0 ? (
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs font-black dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-400/25 ">
              <CheckCircle2 size={15} />
              {tr(`Sigur pentru Arduino Uno / 5V (Vout = ${vout}V <= 5.0V), dar periculos pentru 3.3V!`, `Safe for Arduino 5V, but exceeds 3.3V MCU limits!`)}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-black dark:bg-red-950/30 dark:text-red-300 dark:border-red-400/25 ">
              <ShieldAlert size={15} />
              {tr(`PERICOL: ${vout}V depășește limita plăcilor de dezvoltare și va arde pinul GPIO!`, `DANGER: ${vout}V exceeds safe limits and will destroy the GPIO pin!`)}
            </span>
          )}
        </div>
      </section>

      {/* SECȚIUNEA 3: LEGEA LUI OHM & DISIPARE PUTERE */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50 p-6 sm:p-8 dark:bg-zinc-900">
        <div className="mb-6">
          <span className="text-[10px] font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-300 bg-white border border-zinc-200 px-2.5 py-0.5 rounded-full mb-1.5 inline-block dark:bg-zinc-900 dark:border-white/10">
            {tr('LABORATOR INTERACTIV 2', 'INTERACTIVE LAB 2')}
          </span>
          <h3 className="text-lg sm:text-xl font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Legea lui Ohm (V = I × R) & Puterea Disipată (P = V × I)', 'Ohm\'s Law & Power Dissipation')}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium">
            {tr(
              'Află de ce rezistențele standard sunt de 1/4W (250mW) și când o rezistență începe să se încingă sau să fumege.',
              'Learn why standard resistors are rated for 1/4W (250mW) and when a resistor will overheat or burn.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] shadow-xs dark:bg-zinc-900">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-black text-zinc-900 dark:text-zinc-100 mb-1">
                <span>{tr('Tensiune peste rezistor (V):', 'Voltage across resistor (V):')}</span>
                <span className="text-zinc-950 dark:text-white font-mono font-bold">{ohmV} V</span>
              </div>
              <input
                type="range"
                min="1"
                max="24"
                value={ohmV}
                onChange={(e) => setOhmV(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-black text-zinc-900 dark:text-zinc-100 mb-1">
                <span>{tr('Valoare Rezistență (R):', 'Resistance (R):')}</span>
                <span className="text-amber-800 font-mono font-bold dark:text-amber-300 ">{ohmR} Ω</span>
              </div>
              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={ohmR}
                onChange={(e) => setOhmR(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
              <span className="text-[10px] text-zinc-400">ex: 220Ω, 330Ω, 470Ω, 1kΩ</span>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3 bg-zinc-50 p-4 rounded-xl border border-zinc-200/80 dark:border-white/[0.08] font-mono text-xs dark:bg-zinc-900">
            <div>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">{tr('Curent Rezultat (I = V / R):', 'Resulting Current (I = V / R):')}</span>
              <span className="text-xl font-black text-zinc-950 dark:text-white font-mono">{(ohmI * 1000).toFixed(1)} mA</span>
            </div>

            <div className="pt-2 border-t border-zinc-200 dark:border-white/10">
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">{tr('Putere Disipată (P = V × I = I²R):', 'Power Dissipated (P = V × I):')}</span>
              <span className={`text-xl font-black font-mono ${Number(ohmPowerMw) > 250 ? 'text-red-600 dark:text-red-300 ' : 'text-emerald-700 dark:text-emerald-300 '}`}>
                {ohmPowerMw} mW {Number(ohmPowerMw) > 250 ? tr('(DEPĂȘEȘTE 1/4W!)', '(EXCEEDS 1/4W!)') : tr('(În limite sigure)', '(Safe)')}
              </span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block mt-1">
                {Number(ohmPowerMw) > 250
                  ? tr('Rezistențele uzuale THT suportă max 250mW. Ai nevoie de rezistor de putere (1W/5W) sau carcasă ceramică!', 'Standard THT resistors handle 250mW max. You need a 1W-5W ceramic power resistor!')
                  : tr('Un rezistor comun de 0.25W (1/4 Watt) funcționează fără probleme.', 'A standard 0.25W resistor will run cool.')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 4: REGULA PRACTICĂ */}
      <section className="mb-16 rounded-2xl bg-amber-50/80 border border-amber-300 p-5 text-amber-950 dark:text-amber-300 flex items-start gap-3.5 dark:bg-amber-950/30 dark:border-amber-400/25 ">
        <CheckCircle2 size={22} className="text-amber-800 shrink-0 mt-0.5 dark:text-amber-300 " />
        <div className="space-y-1">
          <h4 className="font-black text-xs uppercase tracking-wider text-amber-950 dark:text-amber-300">
            {tr('Regula Celor 10 kΩ în Proiecte:', 'The 10 kΩ Golden Rule:')}
          </h4>
          <p className="text-xs text-amber-900 leading-relaxed dark:text-amber-300 ">
            {tr(
              'Cea mai versatilă pereche de rezistoare pentru un divizor de tensiune sau rezistență de pull-up pe butoane este de 10 kΩ. Oferă un compromis ideal între consum minuscul de curent (sub 0.5mA la 5V) și un semnal stabil, imun la zgomot electromagnetic extern.',
              '10 kΩ is the gold standard for microcontroller pull-up resistors and generic voltage dividers. It provides negligible current draw while keeping digital logic pins immune to ambient electromagnetic noise.'
            )}
          </p>
        </div>
      </section>

    </main>
  );
}
