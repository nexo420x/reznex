"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';

export default function DiodaPage() {
  const { locale } = useLocale(); const tr = (ro: string, en: string) => locale === 'en' ? en : ro;
  const [baterieInversa, setBaterieInversa] = useState(false);
  const [tipCurent, setTipCurent] = useState<'DC' | 'AC'>('DC');
  const [fazaAlternanta, setFazaAlternanta] = useState(true);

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
          {tr('Ce este o Diodă și cum funcționează?', 'What is a diode and how does it work?')}
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          {tr('Cea mai simplă explicație despre componenta care controlează sensul curentului electric.', 'A simple guide to the component that controls the direction of electric current.')}
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: EXPLICATIA SIMPLA */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('1. Ce este o diodă? (Analogia cu supapa de apă)', '1. What is a diode? (The water valve analogy)')}</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          {tr('Imaginează-ți o ', 'Imagine a ')}<strong>{tr('supapă montată pe o țeavă de apă', 'valve fitted in a water pipe')}</strong>{tr(': ea lasă apa să curgă într-o singură direcție, dar dacă apa încearcă să vină înapoi, supapa se închide instantaneu și blochează totul.', ': it lets water flow one way, then closes to stop any flow in the opposite direction.')}
        </p>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          {tr('Exact asta face și o ', 'That’s exactly what a ')}<strong>{tr('diodă', 'diode')}</strong>{tr(' în circuitele electrice: este o piesă care ', ' does in an electrical circuit: it ')}<strong>{tr('lasă curentul electric să treacă într-un singur sens', 'lets current flow in one direction')}</strong>{tr(' și îl blochează complet dacă vine din sens invers.', ' and blocks it from flowing the other way.')}
        </p>
        <div className="bg-[#F8F9FA] p-4 rounded-xl border border-[#ECEDF1] space-y-2 text-sm">
          <p>{tr('Dioda are două borne (picioare):', 'A diode has two terminals (leads):')}</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>{tr('Anod (+)', 'Anode (+)')}</strong> – {tr('intrarea prin care vrea curentul să intre.', 'the side where conventional current enters.')}</li>
            <li><strong>{tr('Catod (-)', 'Cathode (−)')}</strong> – {tr('ieșirea. Pe componenta reală, Catodul este marcat mereu cu o ', 'the side where current exits. On a physical diode, the cathode is marked with a ')}<strong>{tr('linie dungată (gri sau neagră)', 'coloured band (usually grey or black)')}</strong>.</li>
          </ul>
        </div>
      </section>

      {/* SECȚIUNEA 2: SIMULATORUL INTERACTIV (RESPONSIVE) */}
      <section className="mb-12 bg-[#F8F9FA] border border-[#ECEDF1] rounded-2xl p-4 sm:p-6">
        <h3 className="text-base font-bold text-[#15161A] mb-2">{tr('Experimentează: Pune dioda la treabă!', 'Try it: put the diode to work!')}</h3>
        <p className="text-xs text-[#60646C] mb-6">
          {tr('Apasă pe butoane ca să vezi cum dioda lasă curentul să treacă sau cum îl blochează când întorci bateria.', 'Use the controls to see when the diode lets current through and what happens when you reverse the battery.')}
        </p>

        {/* Control Moduri */}
        <div className="flex flex-col sm:flex-row gap-2 mb-6 border-b border-[#ECEDF1] pb-4">
          <button
            type="button"
            onClick={() => setTipCurent('DC')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all text-center ${tipCurent === 'DC' ? 'bg-[#15161A] text-white' : 'bg-gray-100 text-[#60646C]'}`}
          >
            {tr('Baterie normală (Curent Continuu)', 'Battery (direct current)')}
          </button>
          <button
            type="button"
            onClick={() => setTipCurent('AC')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all text-center ${tipCurent === 'AC' ? 'bg-[#15161A] text-white' : 'bg-gray-100 text-[#60646C]'}`}
          >
            {tr('Priză / Alternator (Curent Alternativ)', 'Mains / alternator (alternating current)')}
          </button>
        </div>

        {/* Panou Simulator */}
        <div className="bg-white border border-[#ECEDF1] rounded-xl p-4 sm:p-6 shadow-sm flex flex-col items-center gap-6 overflow-hidden">

          {tipCurent === 'AC' && (
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 bg-[#F4F6F8] p-3 rounded-lg w-full justify-between">
              <span className="text-xs font-medium text-[#60646C]">{tr('Simulează curentul de la priză (care își schimbă sensul non-stop):', 'Simulate mains current, which constantly changes direction:')}</span>
              <button
                type="button"
                onClick={() => setFazaAlternanta(!fazaAlternanta)}
                className="w-full sm:w-auto px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded hover:bg-blue-700 transition-colors whitespace-nowrap"
              >
                {fazaAlternanta ? tr('Sens Direct +', 'Forward direction +') : tr('Sens Invers -', 'Reverse direction −')}
              </button>
            </div>
          )}

          {/* Schema grafică scalabilă */}
          <div className="flex items-center justify-center gap-2 sm:gap-6 font-mono w-full max-w-full overflow-x-auto py-2">

            {/* Sursa ta */}
            <div className="flex flex-col items-center border p-1.5 sm:p-2 rounded bg-[#F4F6F8] min-w-[75px] sm:min-w-[90px] text-center">
              <span className="text-[9px] sm:text-[10px] text-gray-400">{tr('Sursa ta', 'Your source')}</span>
              <span className="font-bold text-[11px] sm:text-sm truncate max-w-[80px] sm:max-w-none">
                {tipCurent === 'DC'
                  ? (baterieInversa ? tr('Inversă', 'Reversed') : tr('Normală', 'Normal'))
                  : (fazaAlternanta ? tr('Direct', 'Forward') : tr('Invers', 'Reverse'))
                }
              </span>
            </div>

            <span className="text-gray-300 text-xs sm:text-sm">─▶</span>

            {/* Dioda */}
            <div className="flex flex-col items-center flex-shrink-0">
              <svg width="50" height="35" viewBox="0 0 60 40" className="sm:w-[65px] sm:h-[40px]">
                <line x1="0" y1="20" x2="20" y2="20" stroke="#15161A" strokeWidth="2" />
                <polygon
                  points="20,10 40,20 20,30"
                  fill={
                    tipCurent === 'DC'
                      ? (!baterieInversa ? "#2563eb" : "#15161A")
                      : (fazaAlternanta ? "#2563eb" : "#15161A")
                  }
                  stroke="#15161A"
                  strokeWidth="2"
                />
                <line x1="40" y1="10" x2="40" y2="30" stroke="#15161A" strokeWidth="2" />
                <line x1="40" y1="20" x2="60" y2="20" stroke="#15161A" strokeWidth="2" />
              </svg>
              <span className="text-[8px] sm:text-[9px] text-gray-400 mt-1 whitespace-nowrap">Dioda</span>
            </div>

            <span className="text-gray-300 text-xs sm:text-sm">─</span>

            {/* Consumator / LED */}
            <div className="flex flex-col items-center flex-shrink-0">
              {(() => {
                let aprins = false;
                if (tipCurent === 'DC' && !baterieInversa) aprins = true;
                if (tipCurent === 'AC' && fazaAlternanta) aprins = true;

                return (
                  <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${aprins ? 'bg-amber-400 border-amber-500 shadow-md animate-pulse' : 'bg-gray-100 border-gray-300'}`}>
                    💡
                  </div>
                );
              })()}
              <span className="text-[8px] sm:text-[10px] text-gray-400 mt-1">{tr('Becul', 'Bulb')}</span>
            </div>
          </div>

          {/* Text explicativ dinamic */}
          <div className="text-xs text-center border-t pt-4 w-full text-[#3c3f44] leading-relaxed px-2">
            {tipCurent === 'DC' ? (
              baterieInversa ? (
                <span><strong>{tr('Bateria e pusă invers:', 'The battery is reversed:')}</strong> {tr('Curentul încearcă să intre prin spatele diodei. Supapa se închide. Becul rămâne ', 'Current tries to enter through the back of the diode, so the valve closes and the bulb stays ')}<strong>{tr('stins', 'off')}</strong>.</span>
              ) : (
                <span><strong>{tr('Bateria e pusă corect:', 'The battery is connected correctly:')}</strong> {tr('Curentul intră în direcția săgeții. Dioda se deschide (pierzi doar ~0.7V ca taxă de trecere), iar becul se ', 'Current flows in the direction of the arrow. The diode conducts (with a drop of about 0.7 V), and the bulb turns ')}<strong>{tr('aprinde', 'on')}</strong>!</span>
              )
            ) : (
              fazaAlternanta ? (
                <span><strong>{tr('Undă Pozitivă:', 'Positive half-cycle:')}</strong> {tr('Curentul merge înainte, dioda îl lasă să treacă, iar curentul ajunge cu succes la bec.', 'Current flows forward, the diode conducts, and the bulb lights up.')}</span>
              ) : (
                <span><strong>{tr('Undă Negativă:', 'Negative half-cycle:')}</strong> {tr('Curentul vrea să se întoarcă înapoi prin circuit. Dioda blochează complet drumul! Așa se transformă curentul alternativ în curent continuu (redresare).', 'Current tries to flow the other way, but the diode blocks it. This is how a diode rectifies alternating current into direct current.')}</span>
              )
            )}
          </div>

          {tipCurent === 'DC' && (
            <button
              type="button"
              onClick={() => setBaterieInversa(!baterieInversa)}
              className="w-full sm:w-auto px-4 py-2 bg-[#15161A] text-white text-xs font-semibold rounded-lg hover:bg-gray-800 transition-colors shadow-sm"
            >
              {tr('Întoarce Bateria pe dos', 'Reverse the battery')}
            </button>
          )}
        </div>
      </section>

      {/* SECȚIUNEA 3: TIPURI DE DIODE */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('2. Cele mai folosite tipuri de diode', '2. Common types of diode')}</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-6">
          {tr('Diodele vin în diferite forme, în funcție de super-puterea lor specială:', 'Diodes come in several types, each with its own strengths:')}
        </p>

        <div className="space-y-4">
          <div className="p-4 border rounded-xl border-[#ECEDF1] bg-white">
            <h3 className="font-bold text-[#15161A] text-sm mb-1">1. Dioda LED (Light Emitting Diode)</h3>
            <p className="text-xs text-[#60646C] leading-relaxed">
              {tr('Da, beculețele LED din lanterne, ecrane sau decorațiuni sunt tot diode! Când curentul trece prin ele în sensul corect, ele emit lumină. Dacă le pui invers în circuit, nu vor lumina și vor bloca curentul.', 'LEDs in torches, displays, and decorations are diodes too. They emit light when current flows the right way; reverse them and they won’t light up or pass current.')}
            </p>
          </div>

          <div className="p-4 border rounded-xl border-[#ECEDF1] bg-white">
            <h3 className="font-bold text-[#15161A] text-sm mb-1">2. Dioda Rectificatoare (Standard)</h3>
            <p className="text-xs text-[#60646C] leading-relaxed">
              {tr('Sunt micile piese negre cu o dungă argintie (ex: 1N4007). Se folosesc în încărcătoarele de telefon pentru a transforma curentul periculos și oscilant de la priză (AC) în curent stabil și curat (DC) de care are nevoie bateria ta.', 'These small black components with a silver band (such as the 1N4007) are used in power supplies to rectify AC into the DC a device needs.')}
            </p>
          </div>

          <div className="p-4 border rounded-xl border-[#ECEDF1] bg-white">
            <h3 className="font-bold text-[#15161A] text-sm mb-1">3. Dioda Schottky</h3>
            <p className="text-xs text-[#60646C] leading-relaxed">
              {tr('O diodă specială care reacționează super rapid și "fură" mai puțină energie din circuit atunci când curentul trece prin ea. Este perfectă pentru circuitele solare sau aparatele pe baterii unde contează fiecare strop de curent.', 'A fast diode with a lower forward-voltage drop, which wastes less power. It’s useful in solar circuits and battery-powered devices where every bit of energy matters.')}
            </p>
          </div>

          <div className="p-4 border rounded-xl border-[#ECEDF1] bg-white">
            <h3 className="font-bold text-[#15161A] text-sm mb-1">4. Dioda Zener</h3>
            <p className="text-xs text-[#60646C] leading-relaxed">
              {tr('Aceasta este o diodă "rebelă". În sens normal funcționează ca oricare alta, dar este proiectată special să poată lăsa curentul să treacă înapoi (în sens invers) fără să se strice, doar atunci când tensiunea depășește o anumită valoare fixă. E folosită ca o centură de siguranță pentru stabilizarea tensiunii.', 'A Zener diode behaves like a regular diode in the forward direction, but is designed to conduct in reverse once a specified breakdown voltage is reached. It’s often used to clamp or regulate voltage.')}
            </p>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 4: REGULI DE AUR */}
      <section className="mb-16 border-l-4 border-amber-500 bg-amber-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-amber-900 mb-1">{tr('⚠️ La ce să fii atent când lucrezi cu o diodă:', '⚠️ Things to watch out for when using diodes:')}</h4>
        <ul className="list-disc pl-5 text-xs text-amber-800 space-y-1.5 leading-relaxed">
          <li><strong>{tr('Nu o monta invers:', 'Check the polarity:')}</strong> {tr('Dacă ai construit un proiect și nu pornește, verifică dacă dunga de pe diodă (Catodul) este îndreptată spre direcția corectă de ieșire a curentului.', 'If your project won’t start, check that the band marking the cathode is facing the right way for current to flow.')}</li>
          <li><strong>{tr('Căderea de tensiune:', 'Forward voltage drop:')}</strong> {tr('Ține minte că o diodă normală de siliciu mănâncă în jur de 0.7V din circuit. Dacă alimentezi ceva cu o baterie de 5V printr-o diodă, la ieșire vei mai avea doar în jur de 4.3V!', 'A standard silicon diode drops about 0.7 V. If you feed a circuit with 5 V through one, you’ll have roughly 4.3 V left at the output.')}</li>
        </ul>
      </section>

    </main>
  );
}
