"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function CondensatorPage() {
  const [capacitate, setCapacitate] = useState(50); // % de încărcare
  const [inCircuit, setInCircuit] = useState(false);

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
          Componente de bază
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          Condensatorul – Rezervorul tău de energie
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          De ce ai nevoie de un condensator lângă senzorii tăi și cum "netezește" el haosul electric.
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: CE ESTE */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">1. Analogia cu rezervorul de apă</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          Dacă rezistorul e o strânsoare pe țeavă, condensatorul e un <strong>rezervor tampon</strong> montat în paralel pe țeavă. 
        </p>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          Când curentul vine cu presiune mare, rezervorul se umple. Când presiunea scade brusc (pentru că un motor a pornit și a tras tot curentul), condensatorul eliberează apa stocată în rezervor ca să compenseze golul. 
        </p>
        <div className="bg-[#F8F9FA] p-4 rounded-xl border border-[#ECEDF1] text-sm">
          <p className="font-semibold text-[#15161A] mb-2">De ce e crucial?</p>
          <ul className="list-disc pl-6 space-y-1 text-[#60646C]">
            <li><strong>Filtrare:</strong> Elimină fluctuațiile și "zgomotul" electric.</li>
            <li><strong>Stocare:</strong> Păstrează un pic de energie pentru momentele când sursa principală "gâfâie".</li>
            <li><strong>Protecție:</strong> Previne restarturile inexplicabile ale plăcilor Arduino/ESP32.</li>
          </ul>
        </div>
      </section>

      {/* SECȚIUNEA 2: SIMULATOR */}
      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-4 sm:p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">Simulare: Efectul de Stabilizare</h3>
        <p className="text-xs text-[#60646C] mb-6">
          Apasă butonul pentru a activa condensatorul. Vei vedea cum "zgomotul" (fluctuațiile) de pe linie se transformă într-o tensiune stabilă.
        </p>

        <div className="bg-white border border-[#ECEDF1] rounded-xl p-6 shadow-sm flex flex-col items-center gap-6">
          <div className="flex gap-4 w-full justify-center">
             <div className={`h-24 w-12 border-2 rounded-lg flex items-end overflow-hidden ${inCircuit ? 'bg-blue-50 border-blue-400' : 'bg-gray-100'}`}>
                <div className="w-full bg-blue-500 transition-all duration-500" style={{ height: `${capacitate}%` }}></div>
             </div>
             <div className="flex flex-col justify-center">
                <span className="text-xs font-bold">{inCircuit ? "Activ" : "Inactiv"}</span>
                <span className="text-[10px] text-gray-500">Condensator</span>
             </div>
          </div>

          <div className="text-sm font-bold text-center">
            Tensiune pe circuit: <span className={inCircuit ? "text-emerald-600" : "text-red-500"}>{inCircuit ? "12V (Stabilă)" : "Fluctuantă (10V - 13V)"}</span>
          </div>

          <button 
            onClick={() => setInCircuit(!inCircuit)}
            className="px-6 py-2 bg-[#15161A] text-white text-xs font-semibold rounded-lg hover:bg-gray-800 transition-colors"
          >
            {inCircuit ? "Scoate condensatorul" : "Conectează condensatorul"}
          </button>
        </div>
      </section>

      {/* SECȚIUNEA 3: TIPURI */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">2. Două tipuri pe care le vei folosi mereu</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 border rounded-xl">
            <h4 className="font-bold text-sm mb-1">Condensator Ceramic (Mici, tip disc)</h4>
            <p className="text-xs text-[#60646C]">Nu au polaritate (+ sau -). Sunt folosiți pentru filtrarea zgomotului de înaltă frecvență. Se pun cât mai aproape de pinii de alimentare ai microcontrolerelor.</p>
          </div>
          <div className="p-4 border rounded-xl">
            <h4 className="font-bold text-sm mb-1">Condensator Electrolitic (Cilindri)</h4>
            <p className="text-xs text-[#60646C]">Au polaritate (un picior e mai lung -). Sunt pentru stocare de energie mai mare. Atenție: dacă îi pui invers, pot bubui!</p>
          </div>
        </div>
      </section>

      <section className="mb-16 border-l-4 border-amber-500 bg-amber-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-amber-900 mb-1">⚠️ Atenție la bubuială</h4>
        <p className="text-xs text-amber-800 leading-relaxed">
          Condensatoarele electrolitice au un semn de minus (o dungă) pe lateral. <strong>Niciodată</strong> nu le conecta invers! Dacă o faci, condensatorul se umflă și se poate descărca exploziv. Verifică de două ori înainte de a porni circuitul.
        </p>
      </section>
    </main>
  );
}