"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';

export default function SenzorDHTPage() {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === 'en' ? en : ro;
  const [temperatura, setTemperatura] = useState(24);
  const [umiditate, setUmiditate] = useState(45);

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
          {tr('Senzori și IoT', 'Sensors & IoT')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          {tr('Senzorul DHT – Cum „simte” Arduino aerul', 'The DHT Sensor: How Arduino “Feels” the Air')}
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          {tr('Prima ta interacțiune cu lumea fizică: transformăm umiditatea și temperatura în date digitale.', 'Your first connection to the physical world: turning humidity and temperature into digital data.')}
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: DEFINIȚIE */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('1. Ce este senzorul DHT?', '1. What is a DHT sensor?')}</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>{tr('Definiție:', 'Definition:')}</strong> {tr('DHT11 sau DHT22 este un senzor digital complex care măsoară temperatura și umiditatea relativă a aerului, oferind un semnal digital calibrat la ieșire.', 'The DHT11 and DHT22 are digital sensors that measure air temperature and relative humidity and provide calibrated digital readings.')}
        </p>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>{tr('Rolul său:', 'How it works:')}</strong> {tr('În interiorul acelei carcase de plastic se află de fapt două componente: un senzor capacitiv de umiditate și un termistor (care măsoară temperatura). Un mic cip integrat preia semnalele analogice de la acești senzori, le "curăță" și le transformă într-un format digital pe care Arduino îl poate citi direct.', 'Inside the plastic case are two sensing elements: a capacitive humidity sensor and a thermistor for temperature. A small controller reads their signals, processes them, and sends digital data that Arduino can read directly.')}
        </p>
      </section>

      {/* SECȚIUNEA 2: SIMULATOR */}
      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">{tr('Simulare: Citirea datelor', 'Simulation: reading sensor data')}</h3>
        <p className="text-xs text-[#60646C] mb-6">
          {tr('Ajustează parametrii camerei și vezi cum senzorul trimite noile valori către Arduino.', 'Adjust the room conditions and see how the sensor sends updated readings to Arduino.')}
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
            <p className="text-xs font-bold text-blue-600">{tr('Umiditate:', 'Humidity:')} {umiditate}%</p>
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
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('2. Sfaturi de utilizare', '2. Practical tips')}</h2>
        <ul className="list-disc pl-6 space-y-2 text-[#3c3f44] text-sm">
          <li><strong>{tr('Semnal digital:', 'Digital signal:')}</strong> {tr('Spre deosebire de alți senzori, DHT-ul folosește un protocol propriu. Nu ai nevoie de pini analogici pe Arduino, merge pe orice pin digital!', 'Unlike many sensors, the DHT uses its own digital protocol. You don’t need an analogue input; any digital Arduino pin will work.')}</li>
          <li><strong>{tr('Rezistența de Pull-up:', 'Pull-up resistor:')}</strong> {tr('Între pinul de Date și cel de 5V trebuie obligatoriu să pui o rezistență (de obicei de 10kΩ). Fără ea, senzorul nu poate "împinge" datele către Arduino.', 'Connect a pull-up resistor (usually 10 kΩ) between the data pin and 5 V. Without it, the sensor can’t reliably send data to Arduino.')}</li>
          <li><strong>{tr('Răbdare:', 'Be patient:')}</strong> {tr('DHT11 e un senzor lent. Nu încerca să citești datele de 100 de ori pe secundă; o dată la 2 secunde este suficient pentru el.', 'The DHT11 is a slow sensor. Don’t read it 100 times a second; one reading every two seconds is plenty.')}</li>
        </ul>
      </section>

      <section className="mb-16 border-l-4 border-emerald-500 bg-emerald-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-emerald-900 mb-1">💡 DHT11 vs DHT22</h4>
        <p className="text-xs text-emerald-800 leading-relaxed">
          {tr('Dacă ai nevoie de precizie (mai ales la umiditate), caută ', 'For better accuracy, especially for humidity, choose the ')}<strong>DHT22</strong>{tr('. Este puțin mai scump, dar mult mai fiabil. DHT11 este bun doar pentru teste rapide sau învățare, având o marjă de eroare destul de mare.', '. It costs a little more but is generally more reliable. The DHT11 is fine for quick experiments and learning, though its error range is wider.')}
        </p>
      </section>
    </main>
  );
}
