"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';

export default function RezistorPage() {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === 'en' ? en : ro;
  const [r1, setR1] = useState(10); // în kOhmi
  const [r2, setR2] = useState(10); // în kOhmi
  const vin = 12; // Tensiunea de intrare fixă (ex: baterie auto)

  // Calculăm tensiunea de ieșire conform formulei divizorului: Vout = Vin * (R2 / (R1 + R2))
  const vout = (vin * (r2 / (r1 + r2))).toFixed(1);

  return (
    <main style={{ maxWidth: '850px', margin: '40px auto 0 auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif', flex: '1 0 auto', width: '100%', boxSizing: 'border-box' }}>
      
      {/* Buton Înapoi */}
      <Link href="/learn" className="inline-flex items-center gap-2 text-sm font-medium text-[#9BA0A8] hover:text-[#15161A] transition-colors mb-8">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        {tr('Înapoi la lecții', 'Back to lessons')}
      </Link>

      {/* Header-ul ghidului */}
      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2563eb] bg-blue-50 px-2.5 py-1 rounded-md">
          {tr('Ghid Practic pentru Începători', 'A practical guide for beginners')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          {tr('Rezistența Electrică și Divizorul de Tensiune', 'Resistance and the Voltage Divider')}
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          {tr('Cum să controlezi fluxul de curent și cum să traduci semnale mari pentru pinii sensibili ai unui Arduino.', 'Learn to control current and scale down voltages to keep Arduino pins safe.')}
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: EXPLICATIA SIMPLA & POVESTEA REZNEX */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('1. Ce este un rezistor? (Și faza cu numele Reznex)', '1. What is a resistor? (And where the name Reznex comes from)')}</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          {tr('Ca să înțelegi electronica practică, trebuie să începi cu cea mai de bază componentă: ', 'To understand practical electronics, start with one of its simplest components: the ')}<strong>{tr('rezistorul', 'resistor')}</strong>{tr(' (sau rezistența). Dacă prin fire curentul curge ca apa printr-o țeavă, rezistorul este o strânsoare pe acea țeavă. El îngustează drumul ca să reducă debitul de apă (curentul) și să protejeze restul pieselor să nu explodeze din cauza presiunii prea mari.', '. If current flows through a wire like water through a pipe, a resistor is a pinch in that pipe. It restricts the flow and helps protect other components from too much current.')}
        </p>
        
        {/* Casetă poveste personală */}
        <div className="my-6 p-4 bg-blue-50/60 border-l-4 border-blue-500 rounded-r-xl text-sm text-blue-900 leading-relaxed">
          <strong>{tr('O mică paranteză:', 'A quick aside:')}</strong> {tr('Dacă te întrebai vreodată de unde vine numele proiectului meu, ', 'If you’ve ever wondered where my project name ')}<strong>Reznex</strong>{tr(', e o combinație simplă. ', ' comes from, it’s a simple combination: ')}<strong>Rez</strong>{tr(' vine de la Rezistență (piesa de temelie din electronică), iar ', ' comes from the Romanian word for resistance, a foundational electronics component, while ')}<strong>Nex</strong>{tr(' vine de la Nexo, o poreclă mai veche de-a mea din copilărie. Ai mai învățat ceva în paralel. :)', ' comes from Nexo, an old childhood nickname of mine. A little extra trivia for you. :)')}
        </div>

        <p className="text-[#3c3f44] leading-relaxed">
          {tr('Rezistența se măsoară în ', 'Resistance is measured in ')}<strong>ohms (Ω)</strong>{tr('. Cu cât valoarea este mai mare (ex: 10.000 de Ohmi sau 10kΩ), cu atât strânsoarea e mai puternică și trece mai puțin curent.', '. The higher the value (for example, 10,000 Ω or 10 kΩ), the more it restricts current.')}
        </p>
      </section>

      {/* SECȚIUNEA 2: DIVIZORUL DE TENSIUNE */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('2. Problema reală: Divizorul de Tensiune', '2. A practical use: the voltage divider')}</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          {tr('Cea mai utilă schemă pe care o poți face cu rezistențe se numește ', 'One of the most useful circuits you can build with resistors is a ')}<strong>{tr('divizor de tensiune', 'voltage divider')}</strong>{tr('. O folosești când ai o tensiune prea mare și vrei să o cobori la un nivel sigur.', '. Use it to reduce a voltage to a safer level.')}
        </p>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>{tr('Exemplu concret:', 'Example:')}</strong> {tr('Vrei să citești cu un Arduino starea unei baterii auto de 12V (sau un senzor care scoate 12V). Dacă legi firul de 12V direct la Arduino, placa se arde instantaneu, pentru că pinii ei suportă maximum 5V.', 'Suppose you want Arduino to monitor a 12 V car battery or sensor. Connecting 12 V directly to an Arduino input can damage the board, whose pins are rated for up to 5 V.')}
        </p>
        <p className="text-[#3c3f44] leading-relaxed">
          {tr('Soluția? Pui două rezistențe în serie (una după alta) legate la masă. Curentul trece prin amândouă, iar dacă tragi un fir chiar din mijlocul lor, tensiunea va fi „împărțită” proporțional!', 'The fix is to connect two resistors in series between the supply and ground. Take the output from their midpoint and the voltage will be divided according to their values.')}
        </p>
      </section>

      {/* SECȚIUNEA 3: SIMULATOR INTERACTIV */}
      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-4 sm:p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">{tr('Simulator: Ajustează Divizorul în timp real', 'Simulator: adjust the voltage divider')}</h3>
        <p className="text-xs text-[#60646C] mb-6">
          {tr('Avem o sursă de 12V la intrare. Modifică valorile celor două rezistențe (R1 și R2) folosind sliderele ca să vezi cum se schimbă tensiunea pe firul de ieșire (cel care merge la Arduino).', 'The input is 12 V. Adjust R1 and R2 with the sliders to see how the output voltage (the wire connected to Arduino) changes.')}
        </p>

        <div className="bg-white border border-[#ECEDF1] rounded-xl p-4 sm:p-6 shadow-sm flex flex-col md:flex-row gap-8 items-center justify-between overflow-hidden">
          
          {/* Controale Slidere */}
          <div className="w-full md:w-1/2 space-y-5">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#15161A] mb-1">
                <span>{tr('Rezistența 1 (R1 - de sus):', 'Resistor 1 (R1, top):')}</span>
                <span className="text-blue-600">{r1} kΩ</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="30" 
                value={r1} 
                onChange={(e) => setR1(Number(e.target.value))}
                className="w-full accent-[#15161A]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#15161A] mb-1">
                <span>{tr('Rezistența 2 (R2 - spre masă):', 'Resistor 2 (R2, to ground):')}</span>
                <span className="text-emerald-600">{r2} kΩ</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="30" 
                value={r2} 
                onChange={(e) => setR2(Number(e.target.value))}
                className="w-full accent-[#15161A]"
              />
            </div>
          </div>

          {/* Afișaj Grafic Circuit Scalabil */}
          <div className="w-full md:w-1/2 flex flex-col items-center bg-[#F4F6F8] p-4 rounded-xl border">
            <span className="text-[10px] text-gray-400 font-mono mb-2">{tr('Schema Circuitului', 'Circuit diagram')}</span>
            
            <div className="flex flex-col items-center gap-1 font-mono text-xs w-full">
              <div className="border px-2 py-1 bg-white rounded shadow-sm text-blue-600 font-bold">Vin: 12V</div>
              <div className="text-gray-400 text-xs">│</div>
              
              {/* Rezistorul 1 */}
              <div className="border border-blue-300 px-3 py-1.5 bg-blue-50 rounded text-center min-w-[100px]">
                <div className="font-bold text-[11px]">R1</div>
                <div className="text-[10px] text-blue-700">{r1} kΩ</div>
              </div>
              
              <div className="text-gray-400 text-xs">├───▶ <span className="font-bold text-amber-600">{tr('Ieșire (Vout):', 'Output (Vout):')} {vout}V</span></div>
              
              {/* Rezistorul 2 */}
              <div className="border border-emerald-300 px-3 py-1.5 bg-emerald-50 rounded text-center min-w-[100px]">
                <div className="font-bold text-[11px]">R2</div>
                <div className="text-[10px] text-emerald-700">{r2} kΩ</div>
              </div>
              
              <div className="text-gray-400 text-xs">│</div>
              <div className="border px-2 py-0.5 bg-gray-200 rounded text-[10px] text-gray-600 font-bold">{tr('GND (Masă / 0V)', 'GND (ground / 0 V)')}</div>
            </div>
          </div>
        </div>

        {/* Verdictul tehnic */}
        <div className="mt-4 text-xs text-center text-[#3c3f44] leading-relaxed">
          {Number(vout) <= 5.0 ? (
            <span className="text-emerald-700 font-semibold">{tr(`✅ Perfect! La ${vout}V, semnalul este complet sigur pentru pinii unui Arduino (sub pragul de 5V).`, `✅ Great! At ${vout} V, the signal is safe for Arduino pins (below the 5 V limit).`)}</span>
          ) : (
            <span className="text-rose-600 font-semibold">{tr(`❌ Pericol! ${vout}V depășește limita de 5V a plăcii Arduino. Microcontrolerul s-ar prăji dacă îl legi așa!`, `❌ Danger! ${vout} V exceeds the Arduino’s 5 V input limit and could damage the microcontroller.`)}</span>
          )}
        </div>
      </section>

      {/* SECȚIUNEA 4: REGULA DE AUR PRACTICĂ */}
      <section className="mb-16 border-l-4 border-amber-500 bg-amber-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-amber-900 mb-1">{tr('💡 Pont practic pentru proiecte (Regula celor 10k)', '💡 A useful rule of thumb: the 10 kΩ pair')}</h4>
        <p className="text-xs text-amber-800 leading-relaxed mb-2">
          {tr('Dacă vrei să împarți o tensiune exact în două (de exemplu, de la 10V să scoți fix 5V), folosește două rezistențe cu ', 'To halve a voltage (for example, turn 10 V into 5 V), use two resistors with ')}<strong>{tr('valori perfect egale', 'the same resistance')}</strong>.
        </p>
        <p className="text-xs text-amber-800 leading-relaxed">
          {tr('Cea mai populară combinație în ateliere pentru un divizor generic este să pui două rezistențe de ', 'A common starting point for a general-purpose divider is a pair of ')}<strong>10 kΩ</strong>{tr('. Sunt destul de mari încât să nu lase curentul să se risipească degeaba spre masă, dar destul de mici încât semnalul din mijloc să rămână stabil și ușor de citit de către senzori.', ' resistors. This value keeps current draw modest while giving you a stable midpoint that sensors can read.')}
        </p>
      </section>

    </main>
  );
}
