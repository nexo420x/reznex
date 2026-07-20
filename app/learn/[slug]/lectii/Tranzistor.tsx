"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function TranzistorPage() {
  const [bazaActiva, setBazaActiva] = useState(false);

  return (
    <main style={{ maxWidth: '850px', margin: '40px auto 0 auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif', flex: '1 0 auto', width: '100%', boxSizing: 'border-box' }}>
      
      {/* Buton Înapoi */}
      <Link href="/learn" className="inline-flex items-center gap-2 text-sm font-medium text-[#9BA0A8] hover:text-[#15161A] transition-colors mb-8">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Înapoi la lecții
      </Link>

      {/* Header-ul ghidului */}
      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2563eb] bg-blue-50 px-2.5 py-1 rounded-md">
          Ghid Practic pentru Începători
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          Tranzistorul – Robinetul Controlat Electric
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          Cum funcționează piesa care stă la baza întregii tehnologii moderne, explicată simplu, fără bătăi de cap.
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: EXPLICATIA SIMPLA */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">1. Ce este un tranzistor? (Analogia cu robinetul)</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          Dacă dioda era doar o supapă simplă, tranzistorul este un <strong>robinet cu manetă</strong>. Imaginează-ți un robinet clasic: ai o țeavă prin care vine multă apă (intrarea) și o țeavă prin care apa iese. Ca să curgă apa, trebuie să învârți de manetă cu degetul, folosind o forță foarte mică.
        </p>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          Un tranzistor face exact același lucru, dar cu curentul electric. Are 3 picioare (borne):
        </p>
        <div className="bg-[#F8F9FA] p-4 rounded-xl border border-[#ECEDF1] space-y-2 text-sm">
          <ul className="list-disc pl-6 space-y-1.5">
            <li><strong>Colector (C):</strong> Țeava de intrare, pe unde vine curentul mare (de exemplu, de la o baterie puternică).</li>
            <li><strong>Emitor (E):</strong> Țeava de ieșire, pe unde pleacă curentul mai departe în circuit.</li>
            <li><strong>Bază (B):</strong> Maneta robinetului. Când trimiți un curent foarte mic în Bază, tranzistorul se "deschide" și lasă curentul mare să treacă liber de la Colector la Emitor.</li>
          </ul>
        </div>
      </section>

      {/* SECȚIUNEA 2: SIMULATORUL INTERACTIV (RESPONSIVE) */}
      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-4 sm:p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">Simularea: Tranzistorul ca un Comutator</h3>
        <p className="text-xs text-[#60646C] mb-6">
          Apasă pe buton ca să trimiți un semnal mic în <strong>Bază (B)</strong>. Puntea se va activa și va lăsa curentul mare de 12V să treacă prin tranzistor ca să învârtă motorul.
        </p>

        {/* Grafic Circuit */}
        <div className="bg-white border border-[#ECEDF1] rounded-xl p-4 sm:p-6 shadow-sm flex flex-col items-center gap-6 overflow-hidden">
          <div className="flex items-center justify-center gap-2 sm:gap-6 font-mono w-full max-w-full overflow-x-auto py-2">
            
            {/* Colector */}
            <div className="flex flex-col items-center border p-1.5 sm:p-2 rounded bg-[#F4F6F8] min-w-[75px] sm:min-w-[90px] text-center flex-shrink-0">
              <span className="text-[9px] sm:text-[10px] text-gray-400">Colector (C)</span>
              <span className="font-bold text-xs sm:text-sm text-blue-600">Forță 12V</span>
            </div>

            <span className="text-gray-300 text-xs sm:text-sm">──▶</span>

            {/* Tranzistorul central */}
            <div className="flex flex-col items-center p-2 sm:p-4 bg-[#F8F9FA] border rounded-lg relative flex-shrink-0">
              <svg width="50" height="50" viewBox="0 0 60 60" className="sm:w-[60px] sm:h-[60px]">
                <line x1="10" y1="15" x2="30" y2="25" stroke="#15161A" strokeWidth="2" />
                <line x1="10" y1="45" x2="30" y2="35" stroke="#15161A" strokeWidth="2" />
                <line x1="30" y1="15" x2="30" y2="45" stroke="#15161A" strokeWidth="3" />
                <line x1="30" y1="30" x2="55" y2="30" stroke={bazaActiva ? "#b45309" : "#15161A"} strokeWidth="2" />
                <circle cx="30" cy="30" r="4" fill={bazaActiva ? "#10b981" : "#ef4444"} />
              </svg>
              
              <div className="absolute top-[38px] right-[-15px] sm:right-[-10px] flex flex-col items-center">
                <span className="text-[8px] sm:text-[9px] font-bold text-amber-700">Bază (B)</span>
                <span className="text-[7px] sm:text-[8px] text-gray-400">{bazaActiva ? "Semnal ON" : "0V"}</span>
              </div>
            </div>

            <span className="text-gray-300 text-xs sm:text-sm">──▶</span>

            {/* Emitor / Motor */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center font-bold text-base sm:text-lg border-dashed transition-all duration-500 ${bazaActiva ? 'bg-emerald-50 border-emerald-500 text-emerald-600 animate-spin' : 'bg-gray-50 border-gray-300 text-gray-400'}`}>
                ⚙️
              </div>
              <span className="text-[8px] sm:text-[10px] text-gray-400 mt-1">Emitor (E)</span>
            </div>
          </div>

          {/* Starea curentă */}
          <div className="text-xs text-center border-t pt-4 w-full text-[#3c3f44] leading-relaxed px-2">
            {bazaActiva ? (
              <span><strong>Tranzistor Deschis (ON):</strong> Ai trimis curent în Bază. Robinetul s-a deschis complet, iar curentul trece de la Colector la Emitor. Motorul se învârte!</span>
            ) : (
              <span><strong>Tranzistor Închis (OFF):</strong> Curentul în Bază este zero. Robinetul este blocat strâns. Curentul de 12V nu poate trece mai departe, motorul stă pe loc.</span>
            )}
          </div>

          <button 
            type="button"
            onClick={() => setBazaActiva(!bazaActiva)}
            className={`w-full sm:w-auto px-4 py-2 text-white text-xs font-semibold rounded-lg transition-colors shadow-sm ${bazaActiva ? 'bg-amber-600 hover:bg-amber-700' : 'bg-[#15161A] hover:bg-gray-800'}`}
          >
            {bazaActiva ? "Oprește semnalul din Bază" : "Apasă maneta (Trimite curent în Bază)"}
          </button>
        </div>
      </section>

      {/* SECȚIUNEA 3: NPN VS PNP */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">2. Cele două tipuri mari: NPN și PNP</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          Când cumperi tranzistoare, o să vezi că se împart în două categorii importante. Diferența e doar modul în care se deschide robinetul:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div className="p-4 border border-[#ECEDF1] rounded-xl bg-white shadow-sm">
            <h4 className="font-bold text-[#15161A] text-sm mb-1">Tranzistorul NPN (Cel mai folosit)</h4>
            <p className="text-xs text-[#60646C] leading-relaxed">
              Acesta se deschide atunci când îi dai o tensiune <strong>pozitivă</strong> pe Bază (pui un pic de plus). Curentul mare curge normal, de la Colector spre Emitor.
            </p>
          </div>
          <div className="p-4 border border-[#ECEDF1] rounded-xl bg-white shadow-sm">
            <h4 className="font-bold text-[#15161A] text-sm mb-1">Tranzistorul PNP</h4>
            <p className="text-xs text-[#60646C] leading-relaxed">
              Funcționează pe dos. El stă deschis în mod normal și se închide sau se controlează când pui Baza la masă (tensiune <strong>negativă sau 0V</strong>). Curentul curge invers, de la Emitor la Colector.
            </p>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 4: CE FACI CU EL */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">3. La ce se folosește în realitate?</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          Tranzistorul are două roluri majore în lumea hardware-ului:
        </p>
        <ul className="list-disc pl-6 text-sm text-[#3c3f44] space-y-2">
          <li><strong>Pe post de Întrerupător (Switch):</strong> Exact ca în simulatorul de mai sus. Un Arduino sau un Raspberry Pi nu au putere să pornească un motor mare sau o bandă de LED-uri lungă (s-ar prăji instant). Așa că pui un tranzistor: Arduino dă un semnal mic în Bază, iar tranzistorul dă drumul la curentul mare de la baterie spre motor.</li>
          <li><strong>Pe post de Amplificator:</strong> Dacă semnalul care intră în Bază e mic și variază (cum e muzica dintr-un fir de căști), tranzistorul va deschide și va închide robinetul de forță în ritmul muzicii, scoțând un semnal mult mai puternic la ieșire (așa funcționează stațiile audio și boxele).</li>
        </ul>
      </section>

      {/* SECȚIUNEA 5: REGULA DE AUR */}
      <section className="mb-16 border-l-4 border-amber-500 bg-amber-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-amber-900 mb-1">⚠️ Sfat salvator de piese (Din atelier)</h4>
        <p className="text-xs text-amber-800 leading-relaxed">
          Nu lega niciodată piciorul de Bază direct la 5V sau la pinul unui Arduino fără o rezistență între ele (pune una de 1kΩ sau 2.2kΩ). Baza tranzistorului e foarte sensibilă; dacă îi dai curent direct, fără limitare, face scurt-circuit la interior și tranzistorul se arde în mai puțin de o secundă!
        </p>
      </section>

    </main>
  );
}