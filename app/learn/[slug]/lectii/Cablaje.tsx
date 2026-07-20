"use client";

import Link from 'next/link';

export default function CablajePage() {
  return (
    <main style={{ maxWidth: '850px', margin: '40px auto 0 auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif', flex: '1 0 auto', width: '100%', boxSizing: 'border-box' }}>
      
      <Link href="/learn" className="inline-flex items-center gap-2 text-sm font-medium text-[#9BA0A8] hover:text-[#15161A] transition-colors mb-8">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Înapoi la lecții
      </Link>

      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2563eb] bg-blue-50 px-2.5 py-1 rounded-md">
          Hardware & Construcție
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          Cablaje și Arta Lipirii
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          De la prototipul pe breadboard la circuitul care supraviețuiește zeci de ani.
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: BREADBOARD VS. LIPIT */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">1. Unde construim?</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>Breadboard-ul:</strong> Este pentru joacă și testare. Nu-l folosi pentru proiecte finale! Contactele în el sunt prin presiune și oxidează ușor, ceea ce duce la erori greu de depistat.
        </p>
        <p className="text-[#3c3f44] leading-relaxed">
          <strong>Veroboard (Placa de test perforată):</strong> Este pasul următor. Ai trasee de cupru pe care poți lipi componentele. E mult mai stabil, rezistent la vibrații și perfect pentru a "îngheța" un proiect în forma lui finală.
        </p>
      </section>

      {/* SECȚIUNEA 2: GHID DE LIPIT */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">2. Cum se face o lipitură corectă?</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          Lipirea cu letconul nu înseamnă "să topești cositorul pe componentă". Înseamnă să <strong>încălzești piesele</strong> astfel încât cositorul să curgă natural pe ele.
        </p>
        
        <div className="bg-[#F8F9FA] p-6 rounded-xl border border-[#ECEDF1] space-y-4">
          <div className="flex gap-4">
            <div className="font-bold text-blue-600">1.</div>
            <p className="text-sm"><strong>Curăță vârful:</strong> Un vârf negru și oxidat nu transferă căldura. Șterge-l pe un burete umed sau pe sârma specială de curățare până strălucește.</p>
          </div>
          <div className="flex gap-4">
            <div className="font-bold text-blue-600">2.</div>
            <p className="text-sm"><strong>Încălzește piesa:</strong> Așază letconul astfel încât să atingă <em>și</em> pad-ul de pe placă, <em>și</em> piciorușul componentei, simultan. Așteaptă 1-2 secunde.</p>
          </div>
          <div className="flex gap-4">
            <div className="font-bold text-blue-600">3.</div>
            <p className="text-sm"><strong>Adaugă cositor:</strong> Atinge firul de cositor de piesele fierbinți (nu direct de letcon!). Cositorul trebuie să "îmbrace" zona ca un vulcan care curge.</p>
          </div>
          <div className="flex gap-4">
            <div className="font-bold text-blue-600">4.</div>
            <p className="text-sm"><strong>Stai nemișcat:</strong> Ia letconul, dar ține piesa nemișcată până când cositorul se întărește (3-4 secunde). Dacă o miști, apare o <strong>lipitură rece</strong> (mată și fragilă).</p>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 3: GREȘELI COMUNE */}
      <section className="mb-16 border-l-4 border-red-500 bg-red-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-red-900 mb-1">⚠️ Cum recunoști o lipitură proastă?</h4>
        <ul className="list-disc pl-6 space-y-1 text-xs text-red-800">
          <li><strong>Lipitura rece:</strong> Arată mată, ca o piatră, nu lucioasă. Nu face contact electric bun.</li>
          <li><strong>Podul de cositor:</strong> Ai pus prea mult și ai unit două trasee care nu trebuiau să se atingă. Verifică cu un multimetru pe modul "continuitate" (beep).</li>
          <li><strong>Supraîncălzirea:</strong> Dacă stai prea mult cu letconul pe o componentă (tranzistor, condensator), o poți distruge intern.</li>
        </ul>
      </section>
    </main>
  );
}