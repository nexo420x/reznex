"use client";

import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';

export default function CablajePage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;
  return (
    <main style={{ maxWidth: '850px', margin: '40px auto 0 auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif', flex: '1 0 auto', width: '100%', boxSizing: 'border-box' }}>
      
      <Link href="/learn" className="inline-flex items-center gap-2 text-sm font-medium text-[#9BA0A8] hover:text-[#15161A] transition-colors mb-8">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        {tr('Înapoi la lecții', 'Back to lessons')}
      </Link>

      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2563eb] bg-blue-50 px-2.5 py-1 rounded-md">
          {tr('Hardware & Construcție', 'Hardware & building')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#15161A] mt-4 mb-3 tracking-tight">
          {tr('Cablaje și Arta Lipirii', 'Wiring and the Art of Soldering')}
        </h1>
        <p className="text-base sm:text-lg text-[#60646C] leading-relaxed">
          {tr('De la prototipul pe breadboard la circuitul care supraviețuiește zeci de ani.', 'From a breadboard prototype to a circuit built to last for decades.')}
        </p>
      </div>

      <hr className="border-[#ECEDF1] my-8" />

      {/* SECȚIUNEA 1: BREADBOARD VS. LIPIT */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('1. Unde construim?', '1. Where should you build?')}</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          <strong>{tr('Breadboard-ul:', 'Breadboard:')}</strong> {tr('Este pentru joacă și testare. Nu-l folosi pentru proiecte finale! Contactele în el sunt prin presiune și oxidează ușor, ceea ce duce la erori greu de depistat.', 'Great for experimenting and testing, but not for finished projects. Its spring contacts can oxidize, leading to hard-to-find faults.')}
        </p>
        <p className="text-[#3c3f44] leading-relaxed">
          <strong>{tr('Veroboard (Placa de test perforată):', 'Veroboard (stripboard):')}</strong> {tr('Este pasul următor. Ai trasee de cupru pe care poți lipi componentele. E mult mai stabil, rezistent la vibrații și perfect pentru a "îngheța" un proiect în forma lui finală.', 'The next step up. It has copper strips you can solder components to, making it more stable and vibration-resistant—a good way to make a prototype permanent.')}
        </p>
      </section>

      {/* SECȚIUNEA 2: GHID DE LIPIT */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#15161A] mb-4">{tr('2. Cum se face o lipitură corectă?', '2. How to make a good solder joint')}</h2>
        <p className="text-[#3c3f44] leading-relaxed mb-4">
          {tr('Lipirea cu letconul nu înseamnă „să topești cositorul pe componentă”. Înseamnă să ', 'Soldering isn’t about melting solder onto a component. You need to ')}<strong>{tr('încălzești piesele', 'heat the parts')}</strong>{tr(' astfel încât cositorul să curgă natural pe ele.', ' so the solder flows over them naturally.')}
        </p>
        
        <div className="bg-[#F8F9FA] p-6 rounded-xl border border-[#ECEDF1] space-y-4">
          <div className="flex gap-4">
            <div className="font-bold text-blue-600">1.</div>
            <p className="text-sm"><strong>{tr('Curăță vârful:', 'Clean the tip:')}</strong> {tr('Un vârf negru și oxidat nu transferă căldura. Șterge-l pe un burete umed sau pe sârma specială de curățare până strălucește.', 'A black, oxidized tip won’t transfer heat well. Wipe it on a damp sponge or brass wool until it shines.')}</p>
          </div>
          <div className="flex gap-4">
            <div className="font-bold text-blue-600">2.</div>
            <p className="text-sm"><strong>{tr('Încălzește piesa:', 'Heat the joint:')}</strong> {tr('Așază letconul astfel încât să atingă simultan pad-ul de pe placă și piciorușul componentei. Așteaptă 1-2 secunde.', 'Touch the soldering iron to both the board pad and the component lead at the same time. Wait 1–2 seconds.')}</p>
          </div>
          <div className="flex gap-4">
            <div className="font-bold text-blue-600">3.</div>
            <p className="text-sm"><strong>{tr('Adaugă cositor:', 'Feed in the solder:')}</strong> {tr('Atinge firul de cositor de piesele fierbinți (nu direct de letcon!). Cositorul trebuie să "îmbrace" zona ca un vulcan care curge.', 'Touch the solder wire to the heated parts, not the iron. The solder should flow around the joint and form a smooth fillet.')}</p>
          </div>
          <div className="flex gap-4">
            <div className="font-bold text-blue-600">4.</div>
            <p className="text-sm"><strong>{tr('Stai nemișcat:', 'Keep it still:')}</strong> {tr('Ia letconul, dar ține piesa nemișcată până când cositorul se întărește (3-4 secunde). Dacă o miști, apare o ', 'Remove the iron, then hold the parts still until the solder sets (about 3–4 seconds). Moving them can create a ')}<strong>{tr('lipitură rece', 'cold solder joint')}</strong>{tr(' (mată și fragilă).', ' that looks dull and is mechanically weak.')}</p>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 3: GREȘELI COMUNE */}
      <section className="mb-16 border-l-4 border-red-500 bg-red-50/50 rounded-r-xl p-5">
        <h4 className="text-sm font-bold text-red-900 mb-1">{tr('⚠️ Cum recunoști o lipitură proastă?', '⚠️ How to spot a bad solder joint')}</h4>
        <ul className="list-disc pl-6 space-y-1 text-xs text-red-800">
          <li><strong>{tr('Lipitura rece:', 'Cold joint:')}</strong> {tr('Arată mată, ca o piatră, nu lucioasă. Nu face contact electric bun.', 'It looks dull rather than shiny and may not make reliable electrical contact.')}</li>
          <li><strong>{tr('Podul de cositor:', 'Solder bridge:')}</strong> {tr('Ai pus prea mult și ai unit două trasee care nu trebuiau să se atingă. Verifică cu un multimetru pe modul "continuitate" (beep).', 'Too much solder has connected two pads or tracks that should be separate. Check with a multimeter in continuity mode (beep).')}</li>
          <li><strong>{tr('Supraîncălzirea:', 'Overheating:')}</strong> {tr('Dacă stai prea mult cu letconul pe o componentă (tranzistor, condensator), o poți distruge intern.', 'Holding the iron on a component (such as a transistor or capacitor) for too long can damage it internally.')}</li>
        </ul>
      </section>
    </main>
  );
}
