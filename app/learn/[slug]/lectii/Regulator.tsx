"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';

export default function RegulatorPage() {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === 'en' ? en : ro;
  const [tensiuneIntrare, setTensiuneIntrare] = useState(9);
  const stabilizat = 5; // Regulatorul standard L7805

  return (
    <main style={{ maxWidth: '850px', margin: '40px auto 0 auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif', flex: '1 0 auto', width: '100%', boxSizing: 'border-box' }}>
      
      {/* Buton Înapoi */}
      <Link href="/learn" className="inline-flex items-center gap-2 text-sm font-medium text-[#9BA0A8] hover:text-[#15161A] transition-colors mb-8">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        {tr('Înapoi la lecții', 'Back to lessons')}
      </Link>

      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2563eb] bg-blue-50 px-2.5 py-1 rounded-md">
          {tr('Alimentare Sigură', 'Power & protection')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          {tr('Regulatorul de Tensiune – Paznicul de 5V', 'The Voltage Regulator: Your 5 V Guardian')}
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          {tr('Piesa care transformă tensiunea "haotică" a bateriilor în curent stabil și curat pentru circuitele tale.', 'The component that turns a battery’s “wild” voltage into a clean, stable supply for your circuits.')}
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('1. Ce este un regulator de tensiune?', '1. What is a voltage regulator?')}</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>{tr('Definiție:', 'Definition:')}</strong> {tr('Un regulator de tensiune este o componentă electronică proiectată să mențină automat un nivel constant de tensiune la ieșire, indiferent de variațiile tensiunii de la intrare sau de modificările sarcinii (cât de mult curent cer componentele tale).', 'A voltage regulator keeps its output voltage steady even when the input voltage or load changes (that is, when your components draw more or less current).')}
        </p>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>{tr('Rolul său:', 'What it does:')}</strong> {tr('Gândește-te la el ca la un ', 'Think of it as a ')}<strong>{tr('transformator de calm', 'voltage stabilizer')}</strong>{tr('. Bateriile încep cu o tensiune mai mare (ex: 9V sau 12V) și scad pe măsură ce se consumă. Senzorii și Arduino-ul tău sunt pretențioși: ei vor fix 5V sau 3.3V. Regulatorul "taie" excesul de tensiune și îl elimină sub formă de căldură, păstrând la ieșire exact cât ai nevoie.', '. Batteries start at a higher voltage (say, 9 V or 12 V) and drop as they run down. Sensors and Arduino boards need a steady 5 V or 3.3 V. The regulator reduces the excess voltage—usually releasing it as heat—and provides the level your circuit needs.')}
        </p>
        <div className="bg-[#F8F9FA] p-4 rounded-xl border border-[#ECEDF1] text-sm italic">
          {tr('„Fără un regulator, riști să distrugi orice componentă digitală alimentată direct de la o sursă cu tensiune prea mare.”', '“Without a regulator, you could fry any digital component connected directly to a supply with too much voltage.”')}
        </div>
      </section>

      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">{tr('Simulare: Stabilizarea tensiunii', 'Simulation: voltage regulation')}</h3>
        <p className="text-xs text-[#60646C] mb-6">
          {tr('Regulatorul (ex: 7805) transformă orice intrare (7V-15V) în 5V fix.', 'A regulator such as the 7805 turns an input between 7 V and 15 V into a steady 5 V output.')}
        </p>

        <div className="bg-white border border-[#ECEDF1] rounded-xl p-6 shadow-sm flex flex-col items-center gap-6">
          <div className="flex items-center gap-8 w-full justify-center text-center">
            <div>
              <div className="text-[10px] text-gray-400">{tr('Intrare', 'Input')}</div>
              <div className="text-xl font-bold text-rose-600">{tensiuneIntrare}V</div>
            </div>
            <div className="text-2xl">──▶</div>
            <div className="bg-blue-100 p-3 rounded-lg border-2 border-blue-200">
              <div className="text-[9px] font-bold">REGULATOR</div>
              <div className="text-xs">7805</div>
            </div>
            <div className="text-2xl">──▶</div>
            <div>
              <div className="text-[10px] text-gray-400">{tr('Ieșire', 'Output')}</div>
              <div className="text-xl font-bold text-emerald-600">{stabilizat}V</div>
            </div>
          </div>

          <input 
            type="range" min="7" max="15" value={tensiuneIntrare} 
            onChange={(e) => setTensiuneIntrare(Number(e.target.value))}
            className="w-full max-w-[200px]"
          />
          <p className="text-[10px] text-gray-500">{tr('Mută sliderul să schimbi tensiunea de intrare', 'Move the slider to change the input voltage')}</p>
        </div>
      </section>

      <section className="mb-16 border-l-4 border-amber-500 bg-amber-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-amber-900 mb-1">{tr('⚠️ Mare atenție la căldură!', '⚠️ Watch out for heat!')}</h4>
        <p className="text-xs text-amber-800 leading-relaxed">
          {tr('Regulatorul de tensiune funcționează "aruncând" diferența de voltaj sub formă de ', 'A linear voltage regulator gets rid of the extra voltage as ')}<strong>{tr('căldură', 'heat')}</strong>{tr('. Dacă pui o baterie de 12V și ceri mult curent pentru 5V, regulatorul se va încinge foarte tare.', '. If you feed it 12 V and draw a lot of current at 5 V, it can get very hot.')}
        </p>
        <p className="text-xs text-amber-800 mt-2">
          <strong>{tr('Regulă de aur:', 'Golden rule:')}</strong> {tr('Dacă atingi regulatorul și te arde la deget, înseamnă că are nevoie urgentă de un radiator metalic (heatsink) sau că trebuie să scazi tensiunea de la intrare!', 'If the regulator is too hot to touch, it may need a heatsink or a lower input voltage.')}
        </p>
      </section>
    </main>
  );
}
