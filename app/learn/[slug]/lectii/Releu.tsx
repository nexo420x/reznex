"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';

export default function ReleuPage() {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === 'en' ? en : ro;
  const [activ, setActiv] = useState(false);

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
          {tr('Control și Putere', 'Control & power')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          {tr('Releul – Puntea dintre semnal mic și curent mare', 'The Relay: Bridging Low-Power Signals and High Current')}
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          {tr('Cum să controlezi dispozitive puternice (230V) folosind un semnal minuscul de la Arduino.', 'How to control high-power devices (230 V) with a tiny signal from Arduino.')}
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: DEFINIȚIE ȘI ROL */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('1. Ce este un releu?', '1. What is a relay?')}</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>{tr('Definiție:', 'Definition:')}</strong> {tr('Releul este un ', 'A relay is an ')}<strong>{tr('întrerupător controlat electric', 'electrically controlled switch')}</strong>{tr('. Practic, este un comutator mecanic în care acționarea nu se face cu mâna, ci prin activarea unui mic electromagnet intern.', '. It uses a small internal electromagnet to operate mechanical contacts instead of a hand.')}
        </p>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>{tr('Rolul său:', 'What it does:')}</strong> {tr('Releul are două circuite complet separate fizic:', 'A relay has two physically separate circuits:')}
        </p>
        <ul className="list-disc pl-6 space-y-2 text-[#3c3f44] mb-4">
          <li><strong>{tr('Circuitul de comandă (Joasă Tensiune):', 'Control circuit (low voltage):')}</strong> {tr('Aici e Arduino-ul tău. Trimite un curent mic ca să activeze electromagnetul din interior.', 'This is where Arduino sends a small current to energize the relay’s electromagnet.')}</li>
          <li><strong>{tr('Circuitul de sarcină (Înaltă Tensiune):', 'Load circuit (high voltage):')}</strong> {tr('Aici e becul, pompa sau caloriferul. Releul închide/deschide fizic contactele pentru curentul de 230V de la priză.', 'This is where the lamp, pump, or heater connects. The relay opens or closes the contacts carrying mains power.')}</li>
        </ul>
        <p className="bg-[#F8F9FA] p-4 rounded-xl border border-[#ECEDF1] text-sm text-[#3c3f44]">
          <strong>{tr('De ce e esențial?', 'Why does it matter?')}</strong> {tr('Pentru că oferă ', 'It provides ')}<strong>{tr('izolare galvanică', 'galvanic isolation')}</strong>{tr('. Dacă se întâmplă ceva rău pe circuitul de 230V, curentul nu are cum să ajungă înapoi la Arduino, deoarece circuitele nu se ating; ele sunt conectate doar magnetic.', '. The two circuits have no direct electrical connection, helping keep a fault on the mains side away from Arduino.')}
        </p>
      </section>

      {/* SECȚIUNEA 2: SIMULATOR */}
      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-4 sm:p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">{tr('Simulare: Click-ul releului', 'Simulation: hear the relay click')}</h3>
        <p className="text-xs text-[#60646C] mb-6">
          {tr('Apasă butonul ca să activezi bobina. Vei vedea cum "clapeta" se mișcă și închide circuitul mare.', 'Press the button to energize the coil. Watch the contact move and close the load circuit.')}
        </p>

        <div className="bg-white border border-[#ECEDF1] rounded-xl p-6 shadow-sm flex flex-col items-center gap-6">
          <div className="flex items-center gap-6">
            {/* Circuit mic */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] text-gray-400">Arduino (5V)</span>
              <div className={`w-10 h-10 rounded-full ${activ ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
            </div>

            <div className={`text-2xl ${activ ? 'text-green-500' : 'text-gray-300'}`}>── CLICK! ──</div>

            {/* Circuit mare */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] text-gray-400">{tr('Priză (230V)', 'Mains (230 V)')}</span>
              <div className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center ${activ ? 'bg-yellow-400 border-yellow-500 animate-pulse' : 'bg-gray-100 border-gray-300'}`}>
                💡
              </div>
            </div>
          </div>

          <button 
            onClick={() => setActiv(!activ)}
            className="px-6 py-2 bg-[#15161A] text-white text-xs font-semibold rounded-lg hover:bg-gray-800 transition-colors"
          >
            {activ ? tr('Dezactivează releul', 'Deactivate relay') : tr('Activează releul', 'Activate relay')}
          </button>
        </div>
      </section>

      {/* SECȚIUNEA 3: CUM ÎL RECUNOȘTI */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('2. Terminologie și conectare', '2. Relay terminals')}</h2>
        <div className="space-y-4">
          <div className="p-4 border rounded-xl bg-white">
            <h4 className="font-bold text-sm mb-1">NO (Normally Open)</h4>
            <p className="text-xs text-[#60646C]">{tr('Contactul stă deschis (nu trece curent). Se închide doar când activezi releul. Este cel mai folosit pentru becuri sau aparate.', 'The contact is open by default, so no current flows. It closes when the relay is activated. Commonly used for lights and appliances.')}</p>
          </div>
          <div className="p-4 border rounded-xl bg-white">
            <h4 className="font-bold text-sm mb-1">NC (Normally Closed)</h4>
            <p className="text-xs text-[#60646C]">{tr('Contactul stă închis (trece curent). Se deschide când activezi releul. Bun pentru sisteme de alarmă sau oprire de urgență.', 'The contact is closed by default, so current flows. It opens when the relay is activated. Useful for alarm circuits and emergency shutoffs.')}</p>
          </div>
        </div>
      </section>

      <section className="mb-16 border-l-4 border-rose-500 bg-rose-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-rose-900 mb-1">{tr('⚠️ Avertisment de siguranță', '⚠️ Safety warning')}</h4>
        <p className="text-xs text-rose-800 leading-relaxed">
          {tr('Lucrezi cu 230V de la priză. ', 'This circuit involves 230 V mains power. ')}<strong>{tr('Întotdeauna', 'Always')}</strong>{tr(' scoate ștecherul din priză când faci conexiunile fizice. Nu atinge bornele circuitului de mare tensiune în timp ce este alimentat! Releul te protejează electric, dar nu te scutește de neglijența în manipularea firelor de rețea.', 'unplug the device before making physical connections. Never touch high-voltage terminals while powered. A relay provides isolation, but mains wiring still requires proper care and qualified handling.')}
        </p>
      </section>
    </main>
  );
}
