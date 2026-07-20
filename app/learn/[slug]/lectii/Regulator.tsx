"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function RegulatorPage() {
  const [tensiuneIntrare, setTensiuneIntrare] = useState(9);
  const stabilizat = 5; // Regulatorul standard L7805

  return (
    <main style={{ maxWidth: '850px', margin: '40px auto 0 auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif', flex: '1 0 auto', width: '100%', boxSizing: 'border-box' }}>
      
      {/* Buton Înapoi */}
      <Link href="/learn" className="inline-flex items-center gap-2 text-sm font-medium text-[#9BA0A8] hover:text-[#15161A] transition-colors mb-8">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Înapoi la lecții
      </Link>

      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2563eb] bg-blue-50 px-2.5 py-1 rounded-md">
          Alimentare Sigură
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          Regulatorul de Tensiune – Paznicul de 5V
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          Piesa care transformă tensiunea "haotică" a bateriilor în curent stabil și curat pentru circuitele tale.
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">1. Ce este un regulator de tensiune?</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>Definiție:</strong> Un regulator de tensiune este o componentă electronică proiectată să mențină automat un nivel constant de tensiune la ieșire, indiferent de variațiile tensiunii de la intrare sau de modificările sarcinii (cât de mult curent cer componentele tale).
        </p>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>Rolul său:</strong> Gândește-te la el ca la un <strong>transformator de calm</strong>. Bateriile încep cu o tensiune mai mare (ex: 9V sau 12V) și scad pe măsură ce se consumă. Senzorii și Arduino-ul tău sunt pretențioși: ei vor fix 5V sau 3.3V. Regulatorul "taie" excesul de tensiune și îl elimină sub formă de căldură, păstrând la ieșire exact cât ai nevoie.
        </p>
        <div className="bg-[#F8F9FA] p-4 rounded-xl border border-[#ECEDF1] text-sm italic">
          "Dacă nu ai un regulator, riști să prăjești orice componentă digitală pe care o alimentezi direct dintr-o sursă mai puternică."
        </div>
      </section>

      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">Simulare: Stabilizarea tensiunii</h3>
        <p className="text-xs text-[#60646C] mb-6">
          Regulatorul (ex: 7805) transformă orice intrare (7V-15V) în 5V fix.
        </p>

        <div className="bg-white border border-[#ECEDF1] rounded-xl p-6 shadow-sm flex flex-col items-center gap-6">
          <div className="flex items-center gap-8 w-full justify-center text-center">
            <div>
              <div className="text-[10px] text-gray-400">Intrare</div>
              <div className="text-xl font-bold text-rose-600">{tensiuneIntrare}V</div>
            </div>
            <div className="text-2xl">──▶</div>
            <div className="bg-blue-100 p-3 rounded-lg border-2 border-blue-200">
              <div className="text-[9px] font-bold">REGULATOR</div>
              <div className="text-xs">7805</div>
            </div>
            <div className="text-2xl">──▶</div>
            <div>
              <div className="text-[10px] text-gray-400">Ieșire</div>
              <div className="text-xl font-bold text-emerald-600">{stabilizat}V</div>
            </div>
          </div>

          <input 
            type="range" min="7" max="15" value={tensiuneIntrare} 
            onChange={(e) => setTensiuneIntrare(Number(e.target.value))}
            className="w-full max-w-[200px]"
          />
          <p className="text-[10px] text-gray-500">Mută sliderul să schimbi tensiunea de intrare</p>
        </div>
      </section>

      <section className="mb-16 border-l-4 border-amber-500 bg-amber-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-amber-900 mb-1">⚠️ Mare atenție la căldură!</h4>
        <p className="text-xs text-amber-800 leading-relaxed">
          Regulatorul de tensiune funcționează "aruncând" diferența de voltaj sub formă de <strong>căldură</strong>. Dacă pui o baterie de 12V și ceri mult curent pentru 5V, regulatorul se va încinge foarte tare. 
        </p>
        <p className="text-xs text-amber-800 mt-2">
          <strong>Regulă de aur:</strong> Dacă atingi regulatorul și te arde la deget, înseamnă că are nevoie urgentă de un radiator metalic ( heatsink) sau că trebuie să scazi tensiunea de la intrare!
        </p>
      </section>
    </main>
  );
}