"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function SenzorDHTPage() {
  const [temperatura, setTemperatura] = useState(24);
  const [umiditate, setUmiditate] = useState(45);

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
          Senzori și IoT
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          Senzorul DHT – Cum „simte” Arduino aerul
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          Prima ta interacțiune cu lumea fizică: transformăm umiditatea și temperatura în date digitale.
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: DEFINIȚIE */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">1. Ce este senzorul DHT?</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>Definiție:</strong> DHT11 sau DHT22 este un senzor digital complex care măsoară temperatura și umiditatea relativă a aerului, oferind un semnal digital calibrat la ieșire.
        </p>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>Rolul său:</strong> În interiorul acelei carcase de plastic se află de fapt două componente: un senzor capacitiv de umiditate și un termistor (care măsoară temperatura). Un mic cip integrat preia semnalele analogice de la acești senzori, le "curăță" și le transformă într-un format digital pe care Arduino îl poate citi direct.
        </p>
      </section>

      {/* SECȚIUNEA 2: SIMULATOR */}
      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">Simulare: Citirea datelor</h3>
        <p className="text-xs text-[#60646C] mb-6">
          Ajustează parametrii camerei și vezi cum senzorul trimite noile valori către Arduino.
        </p>

        <div className="bg-white border border-[#ECEDF1] rounded-xl p-6 shadow-sm flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-1 space-y-4 w-full">
            <input 
              type="range" min="15" max="35" value={temperatura} 
              onChange={(e) => setTemperatura(Number(e.target.value))}
              className="w-full accent-orange-500"
            />
            <p className="text-xs font-bold text-orange-600">Temp: {temperatura}°C</p>
            
            <input 
              type="range" min="20" max="80" value={umiditate} 
              onChange={(e) => setUmiditate(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
            <p className="text-xs font-bold text-blue-600">Umiditate: {umiditate}%</p>
          </div>

          <div className="w-full md:w-32 h-32 bg-gray-900 rounded-lg p-4 flex flex-col justify-center items-center text-white font-mono text-[10px]">
             <span className="text-orange-400">T: {temperatura}C</span>
             <span className="text-blue-400">H: {umiditate}%</span>
             <div className="mt-4 border-t border-gray-700 pt-2 w-full text-center">DATA: OK</div>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 3: CUM ÎL CONECTEZI */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">2. Sfaturi de utilizare</h2>
        <ul className="list-disc pl-6 space-y-2 text-[#3c3f44] text-sm">
          <li><strong>Semnal digital:</strong> Spre deosebire de alți senzori, DHT-ul folosește un protocol propriu. Nu ai nevoie de pini analogici pe Arduino, merge pe orice pin digital!</li>
          <li><strong>Rezistența de Pull-up:</strong> Între pinul de Date și cel de 5V trebuie obligatoriu să pui o rezistență (de obicei de 10kΩ). Fără ea, senzorul nu poate "împinge" datele către Arduino.</li>
          <li><strong>Răbdare:</strong> DHT11 e un senzor lent. Nu încerca să citești datele de 100 de ori pe secundă; o dată la 2 secunde este suficient pentru el.</li>
        </ul>
      </section>

      <section className="mb-16 border-l-4 border-emerald-500 bg-emerald-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-emerald-900 mb-1">💡 DHT11 vs DHT22</h4>
        <p className="text-xs text-emerald-800 leading-relaxed">
          Dacă ai nevoie de precizie (mai ales la umiditate), caută <strong>DHT22</strong>. Este puțin mai scump, dar mult mai fiabil. DHT11 este bun doar pentru teste rapide sau învățare, având o marjă de eroare destul de mare.
        </p>
      </section>
    </main>
  );
}