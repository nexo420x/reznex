"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function I2CPage() {
  const [mesaj, setMesaj] = useState("Salut!");
  const [transmisie, setTransmisie] = useState(false);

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
          Comunicare Digitală
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          Protocolul I2C – Conversația la masă
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          Cum reușesc mai multe module să „vorbească” cu Arduino folosind doar două fire.
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: DEFINIȚIE */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">1. Ce este I2C? (Definiția oficială)</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>Definiție oficială:</strong> I2C (Inter-Integrated Circuit) este un protocol de comunicație serială sincronă, pe distanță scurtă, conceput pentru a permite microcontrolerelor să comunice cu module periferice (senzori, ecrane, memorii) folosind doar două linii de bus.
        </p>
        <p className="text-[#3c3f44] leading-relaxed">
          <strong>Traducerea în română:</strong> Imaginează-ți o masă rotundă unde ai un șef (Arduino) și mai mulți angajați (senzori). În loc să ai 10 fire diferite pentru fiecare, toată lumea stă pe același "bus" (aceleași două fire). 
        </p>
        <div className="bg-[#F8F9FA] p-4 rounded-xl border border-[#ECEDF1] mt-4 text-sm">
          <p className="font-bold mb-2">Cele două fire:</p>
          <ul className="list-disc pl-6 space-y-1 text-[#60646C]">
            <li><strong>SDA (Serial Data):</strong> Firul pe care circulă efectiv informația (cuvintele).</li>
            <li><strong>SCL (Serial Clock):</strong> Firul care dă ritmul. E ca un metronom care îi spune tuturor: "Acum ascultă, acum vorbește".</li>
          </ul>
        </div>
      </section>

      {/* SECȚIUNEA 2: SIMULATOR */}
      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">Simulare: Mesaj pe bus-ul I2C</h3>
        <p className="text-xs text-[#60646C] mb-6">
          I2C funcționează prin "adresare". Arduino strigă adresa senzorului, iar senzorul răspunde.
        </p>

        <div className="bg-white border border-[#ECEDF1] rounded-xl p-6 shadow-sm flex flex-col items-center gap-6">
          <div className="flex items-center gap-4 text-sm font-mono overflow-x-auto w-full justify-center">
            <div className="bg-blue-100 p-2 rounded border border-blue-200">Arduino</div>
            <div className="text-gray-400">── SDA/SCL ──</div>
            <div className={`p-2 rounded border transition-colors ${transmisie ? 'bg-green-100 border-green-300' : 'bg-gray-100'}`}>
              Senzor (Adresa: 0x27)
            </div>
          </div>

          <div className="text-xs text-gray-500 italic">
            {transmisie ? "Se transmite: 'Salut!'" : "Bus-ul este liber (aștept comandă)"}
          </div>

          <button 
            onClick={() => {
              setTransmisie(true);
              setTimeout(() => setTransmisie(false), 2000);
            }}
            disabled={transmisie}
            className="px-6 py-2 bg-[#15161A] text-white text-xs font-semibold rounded-lg hover:bg-gray-800 transition-colors disabled:bg-gray-400"
          >
            Trimite date către Senzor
          </button>
        </div>
      </section>

      <section className="mb-16 border-l-4 border-amber-500 bg-amber-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-amber-900 mb-1">💡 De ce I2C e "Regele"?</h4>
        <p className="text-xs text-amber-800 leading-relaxed">
          I2C îți permite să ai pe aceleași două fire un senzor de temperatură, un ecran LCD și o busolă, simultan! Atâta timp cât fiecare are o <strong>adresă unică</strong> (ca un număr de casă), Arduino știe exact cu cine stă de vorbă. Dacă adaugi un modul nou și nu merge, verifică adresa I2C, de obicei acolo apare problema.
        </p>
      </section>
    </main>
  );
}