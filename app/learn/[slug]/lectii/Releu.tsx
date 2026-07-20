"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function ReleuPage() {
  const [activ, setActiv] = useState(false);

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
          Control și Putere
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          Releul – Puntea dintre semnal mic și curent mare
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          Cum să controlezi dispozitive puternice (230V) folosind un semnal minuscul de la Arduino.
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: DEFINIȚIE ȘI ROL */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">1. Ce este un releu?</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>Definiție:</strong> Releul este un <strong>întrerupător controlat electric</strong>. Practic, este un comutator mecanic în care acționarea nu se face cu mâna, ci prin activarea unui mic electromagnet intern.
        </p>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>Rolul său:</strong> Releul are două circuite complet separate fizic:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-[#3c3f44] mb-4">
          <li><strong>Circuitul de comandă (Joasă Tensiune):</strong> Aici e Arduino-ul tău. Trimite un curent mic ca să activeze electromagnetul din interior.</li>
          <li><strong>Circuitul de sarcină (Înaltă Tensiune):</strong> Aici e becul, pompa sau caloriferul. Releul închide/deschide fizic contactele pentru curentul de 230V de la priză.</li>
        </ul>
        <p className="bg-[#F8F9FA] p-4 rounded-xl border border-[#ECEDF1] text-sm text-[#3c3f44]">
          <strong>De ce e esențial?</strong> Pentru că oferă <strong>izolare galvanică</strong>. Dacă se întâmplă ceva rău pe circuitul de 230V, curentul nu are cum să ajungă înapoi la Arduino, deoarece circuitele nu se ating; ele sunt conectate doar magnetic.
        </p>
      </section>

      {/* SECȚIUNEA 2: SIMULATOR */}
      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-4 sm:p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">Simulare: Click-ul releului</h3>
        <p className="text-xs text-[#60646C] mb-6">
          Apasă butonul ca să activezi bobina. Vei vedea cum "clapeta" se mișcă și închide circuitul mare.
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
              <span className="text-[10px] text-gray-400">Priză (230V)</span>
              <div className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center ${activ ? 'bg-yellow-400 border-yellow-500 animate-pulse' : 'bg-gray-100 border-gray-300'}`}>
                💡
              </div>
            </div>
          </div>

          <button 
            onClick={() => setActiv(!activ)}
            className="px-6 py-2 bg-[#15161A] text-white text-xs font-semibold rounded-lg hover:bg-gray-800 transition-colors"
          >
            {activ ? "Dezactivează releul" : "Activează releul"}
          </button>
        </div>
      </section>

      {/* SECȚIUNEA 3: CUM ÎL RECUNOȘTI */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">2. Terminologie și conectare</h2>
        <div className="space-y-4">
          <div className="p-4 border rounded-xl bg-white">
            <h4 className="font-bold text-sm mb-1">NO (Normally Open)</h4>
            <p className="text-xs text-[#60646C]">Contactul stă deschis (nu trece curent). Se închide doar când activezi releul. Este cel mai folosit pentru becuri sau aparate.</p>
          </div>
          <div className="p-4 border rounded-xl bg-white">
            <h4 className="font-bold text-sm mb-1">NC (Normally Closed)</h4>
            <p className="text-xs text-[#60646C]">Contactul stă închis (trece curent). Se deschide când activezi releul. Bun pentru sisteme de alarmă sau oprire de urgență.</p>
          </div>
        </div>
      </section>

      <section className="mb-16 border-l-4 border-rose-500 bg-rose-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-rose-900 mb-1">⚠️ Avertisment de siguranță</h4>
        <p className="text-xs text-rose-800 leading-relaxed">
          Lucrezi cu 230V de la priză. <strong>Întotdeauna</strong> scoate ștecherul din priză când faci conexiunile fizice. Nu atinge bornele circuitului de mare tensiune în timp ce este alimentat! Releul te protejează electric, dar nu te scutește de neglijența în manipularea firelor de rețea.
        </p>
      </section>
    </main>
  );
}