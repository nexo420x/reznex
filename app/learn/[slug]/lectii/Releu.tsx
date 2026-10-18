"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ArrowLeft, ToggleLeft, ShieldAlert, CheckCircle2, Sliders, Activity, Zap, Flame, AlertTriangle } from 'lucide-react';

export default function ReleuPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  // Stare Simulare
  const [activ, setActiv] = useState(false);
  const [hasFlyback, setHasFlyback] = useState(true);

  // Calculator Bobină Releu
  const [tensiuneBobina, setTensiuneBobina] = useState<number>(5); // 5V Songle SRD-05VDC
  const [rezistentaBobina, setRezistentaBobina] = useState<number>(70); // 70 ohmi tipic SRD-05

  const curentBobinaMa = Math.round((tensiuneBobina / rezistentaBobina) * 1000);
  const putereBobinaMw = Math.round((Math.pow(tensiuneBobina, 2) / rezistentaBobina) * 1000);
  const canDirectDriveMcu = curentBobinaMa <= 15;

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 w-full text-zinc-900 dark:text-zinc-100">
      
      {/* Buton Înapoi Stil Apple */}
      <div className="mb-8">
        <Link
          href="/learn"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 hover:text-black transition-all group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>{tr('Înapoi la toate lecțiile', 'Back to all lessons')}</span>
        </Link>
      </div>

      {/* Header-ul ghidului */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#facc15]/20 border border-[#facc15]/50 text-[11px] font-black text-amber-950 dark:text-amber-300 uppercase tracking-wider mb-4">
          <ToggleLeft size={13} className="text-amber-800 dark:text-amber-300 " />
          <span>{tr('Actuatoare & Izolare Galvanică', 'Actuators & Galvanic Isolation')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('Releul: Izolare Galvanică și Comutație de Înaltă Tensiune', 'The Relay: Galvanic Isolation & High Voltage Switching')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'Cum controlezi electrocasnice de 230V AC de la un microcontroler de 3.3V fără risc de electrocutare, protecția la recul inductiv (Flyback) și circuitele NO/NC.',
            'Switching 230V AC mains loads from a 3.3V microcontroller safely, flyback inductive kickback protection, and NO/NC contact architectures.'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: CE ESTE UN RELEU ȘI DE CE IZOLAREA ESTE CRITICĂ */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. De ce este indispensabilă izolarea galvanică?', '1. Why is galvanic isolation critical?')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Un microcontroler modern funcționează la 3.3V și câțiva miliamperi. Dacă ai încerca să comuți direct rețeaua națională de 230V AC (care are vârfuri de ±325V și o capacitate de scurtcircuit de sute de amperi), cel mai mic defect ar distruge instantaneu procesorul și ar electrocuta utilizatorul. Releul oferă ',
            'A modern microcontroller operates at 3.3V and a few milliamps. Connecting directly to 230V AC mains (with peak amplitudes of ±325V) would instantly vaporize the MCU and risk deadly electric shock. A relay provides '
          )}
          <strong>{tr('izolare galvanică completă', 'absolute galvanic isolation')}</strong>:
          {tr(
            ' cele două circuite nu au niciun atom de cupru în comun. Comanda se transmite exclusiv prin câmp magnetic generat de un electromagnet intern.',
            ' the low-voltage logic and high-voltage mains share zero physical wiring, communicating entirely across a magnetic air-gap.'
          )}
        </p>

        {/* Pinout SPDT */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block mb-1">
              COM (Common)
            </span>
            <div className="text-sm font-black text-zinc-900 dark:text-zinc-100 mb-1">{tr('Borna Comună', 'Common Terminal')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr('Aici legi faza de alimentare (L - 230V AC) care va fi distribuită spre sarcină.', 'Connect your incoming mains live phase (L - 230V AC) to be switched.')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 shadow-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block mb-1 dark:text-amber-300 ">
              NO (Normally Open)
            </span>
            <div className="text-sm font-black text-amber-950 dark:text-amber-300 mb-1">{tr('Normal Deschis (Recomandat)', 'Normally Open (Standard)')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr('Contactul este deconectat în mod pasiv. Curentul trece DOAR când trimiți semnal în bobină (ex: becuri, radiatoare).', 'Disconnected when idle. Current passes ONLY when coil is energized (e.g. lights, heaters).')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block mb-1">
              NC (Normally Closed)
            </span>
            <div className="text-sm font-black text-zinc-900 dark:text-zinc-100 mb-1">{tr('Normal Închis (Siguranță)', 'Normally Closed (Failsafe)')}</div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {tr('Contactul este cuplat în mod pasiv. Când alimentezi bobina, circuitul se DESCHIDE (ex: alarme, oprire de urgență).', 'Connected when idle. Energizing the coil BREAKS the connection (e.g. failsafe alarms).')}
            </p>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 2: SIMULATOR INTERACTIV RELEU SPDT */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Activity size={18} className="text-zinc-950 dark:text-white" />
              <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
                {tr('Simulator Interactiv: Comutație SPDT & Protecție Flyback', 'Interactive Simulator: SPDT Switching & Flyback Diode')}
              </h3>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${activ ? 'bg-amber-500/20 text-amber-900 border border-amber-400 dark:text-amber-300 ' : 'bg-zinc-100 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:bg-zinc-800 dark:border-white/10 '}`}>
              {activ ? tr('Bobină Magnetizată (CLACK!)', 'Coil Energized (CLACK!)') : tr('Bobină Relaxată (OFF)', 'Coil De-energized (OFF)')}
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {tr(
              'Apasă pe butonul de comandă pentru a vedea cum acul electromecanic basculează contactul COM de la NC spre NO.',
              'Trigger the logic signal to watch the mechanical arm toggle COM from NC to NO.'
            )}
          </p>
        </div>

        {/* Diagramă Vizuală Circuit Releu */}
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-zinc-900/50 p-6 flex flex-col items-center justify-center gap-6">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-center">
            
            {/* Partea de Comandă (3.3V Logic) */}
            <div className="p-4 rounded-xl bg-white border border-zinc-200 shadow-xs text-center space-y-2 dark:bg-zinc-900 dark:border-white/10">
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">
                {tr('Circuit Comandă (3.3V / 5V)', 'Control Logic (3.3V / 5V)')}
              </span>
              <div className={`p-3 rounded-lg font-mono text-xs font-bold transition-all ${activ ? 'bg-amber-50 text-amber-900 border border-amber-300 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-400/25 ' : 'bg-zinc-100 text-zinc-500 dark:text-zinc-400 dark:bg-zinc-800 '}`}>
                {activ ? 'GPIO = HIGH (Bobină ON)' : 'GPIO = LOW (Bobină OFF)'}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {activ ? `I_coil = ${curentBobinaMa} mA` : 'I_coil = 0 mA'}
              </div>
            </div>

            {/* Nucleul Electromecanic */}
            <div className={`p-4 rounded-2xl border transition-all flex flex-col items-center text-center ${activ ? 'bg-amber-500/10 border-amber-400 shadow-sm' : 'bg-white dark:bg-[#18181b] border-zinc-200 dark:border-white/10'}`}>
              <div className="text-3xl mb-1">
                {activ ? '🧲' : '⚪'}
              </div>
              <span className="text-xs font-black text-zinc-950 dark:text-white uppercase tracking-tight">
                {activ ? tr('Contact cuplat pe NO', 'Arm connected to NO') : tr('Contact pe repaus (NC)', 'Arm at rest on NC')}
              </span>
              <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
                {activ ? 'NO ⚡ COM [Închis]' : 'NC ── COM [Închis]'}
              </span>
            </div>

            {/* Sarcina de Mare Putere (230V AC) */}
            <div className={`p-4 rounded-xl border shadow-xs text-center space-y-2 transition-all ${activ ? 'bg-amber-500/10 border-amber-300 dark:border-amber-400/25 ' : 'bg-white dark:bg-[#18181b] border-zinc-200 dark:border-white/10'}`}>
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">
                {tr('Circuit Sarcină (230V AC)', 'Mains Load (230V AC)')}
              </span>
              <div className="text-2xl">
                {activ ? '💡 Bec Aprins' : '🌑 Bec Stins'}
              </div>
              <span className={`text-[11px] font-mono font-bold block ${activ ? 'text-amber-700 dark:text-amber-300 ' : 'text-zinc-400'}`}>
                {activ ? '230V AC • Conectat' : '0V • Circuit Deschis'}
              </span>
            </div>

          </div>

          {/* Butoane de acțiune */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center pt-2">
            <button
              onClick={() => setActiv(!activ)}
              className={`w-full sm:w-auto px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-xs active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 ${
                activ
                  ? 'bg-zinc-950 text-white hover:bg-zinc-800'
                  : 'bg-[#facc15] text-amber-950 hover:bg-[#f5c300]'
              }`}
            >
              <Zap size={15} />
              <span>{activ ? tr('Deconectează Releul (CLACK)', 'Deactivate Relay (CLACK)') : tr('Acționează Releul (CLICK)', 'Energize Relay (CLICK)')}</span>
            </button>

            <button
              onClick={() => setHasFlyback(!hasFlyback)}
              className={`w-full sm:w-auto px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                hasFlyback ? 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-400/25 ' : 'bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-950/30 dark:text-rose-300 dark:border-rose-400/25 '
              }`}
            >
              {hasFlyback ? tr('🛡️ Diodă Flyback: ACTIVĂ', '🛡️ Flyback Diode: ON') : tr('⚠️ FĂRĂ DIODĂ FLYBACK', '⚠️ NO FLYBACK DIODE')}
            </button>
          </div>

          {/* Alertă Inductanță */}
          {!hasFlyback && (
            <div className="w-full p-4 rounded-xl bg-rose-500/10 border border-rose-300 text-rose-900 text-xs flex items-center gap-3 dark:border-rose-400/25 dark:text-rose-300 ">
              <AlertTriangle size={18} className="shrink-0 text-rose-600 dark:text-rose-300 " />
              <span>
                {tr(
                  'ATENȚIE: Fără diodă flyback, la dezactivarea bobinei se generează un vârf inductiv de >150V care distruge tranzistorul sau microcontrolerul prin străpungere!',
                  'WARNING: Without a flyback diode, coil deactivation produces an inductive spike exceeding 150V, destroying the driver transistor or MCU pin!'
                )}
              </span>
            </div>
          )}

        </div>
      </section>

      {/* SECȚIUNEA 3: CALCULATOR PENTRU COMANDA BOBINEI */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <Sliders size={18} className="text-zinc-950 dark:text-white" />
          <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Calculator Inginerec: Curent Bobină & Driver Necesare', 'Engineering Calculator: Coil Drive Current & Driver')}
          </h3>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
          {tr(
            'Bobinele releelor electromecanice consumă semnificativ mai mult curent decât poate furniza în siguranță un pin GPIO al unui microcontroler.',
            'Electromechanical relay coils draw considerably more current than a microcontroller GPIO pin can safely provide.'
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Tensiune Nominală Bobină:', 'Nominal Coil Voltage:')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{tensiuneBobina} V</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[5, 12, 24].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => {
                      setTensiuneBobina(v);
                      if (v === 5) setRezistentaBobina(70);
                      if (v === 12) setRezistentaBobina(400);
                      if (v === 24) setRezistentaBobina(1600);
                    }}
                    className={`py-1.5 rounded-lg text-xs font-bold border transition-all ${tensiuneBobina === v ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                  >
                    {v}V DC
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Rezistență internă a bobinei:', 'Internal Coil Resistance:')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{rezistentaBobina} Ω</span>
              </div>
              <input
                type="range"
                min="30"
                max="2000"
                step="10"
                value={rezistentaBobina}
                onChange={(e) => setRezistentaBobina(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-white/10">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                  {tr('Curent Absorbit de Bobină', 'Coil Current Draw')}
                </span>
                <div className="text-2xl font-black text-zinc-950 dark:text-white font-mono">
                  {curentBobinaMa} mA
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                  {tr('Putere Consumată', 'Power Consumption')}
                </span>
                <div className="text-2xl font-black text-amber-700 font-mono dark:text-amber-300 ">
                  {putereBobinaMw} mW
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
              canDirectDriveMcu
                ? 'bg-emerald-500/10 border-emerald-300 text-emerald-950 dark:border-emerald-400/25 dark:text-emerald-300 '
                : 'bg-amber-500/10 border-amber-300 text-amber-950 dark:text-amber-300 dark:border-amber-400/25 '
            }`}>
              {canDirectDriveMcu ? (
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 dark:text-emerald-300 " />
                  <span>
                    {tr(
                      'Curentul este sub 15mA, dar totuși este recomandat să folosești un tranzistor NPN și o diodă flyback de protecție.',
                      'Current is under 15mA, but using an NPN transistor and flyback diode remains strongly recommended.'
                    )}
                  </span>
                </div>
              ) : (
                <div className="flex items-start gap-2">
                  <ShieldAlert size={16} className="text-amber-800 shrink-0 mt-0.5 dark:text-amber-300 " />
                  <span>
                    <strong>{tr('INTERZISĂ CONECTAREA DIRECTĂ LA MCU:', 'DIRECT MCU PIN DRIVE PROHIBITED:')}</strong>{' '}
                    {tr(
                      `Pinul microcontrolerului suportă maxim 12-20mA. La ${curentBobinaMa}mA, pinul se va arde instantaneu! Folosește un modul cu optocuplor sau un tranzistor NPN (2N2222) cu rezistență de 1k în bază.`,
                      `MCU pins max out at 12-20mA. Drawing ${curentBobinaMa}mA will burn the GPIO pad instantly! Use an optocoupler driver module or an NPN transistor (2N2222) with a 1k base resistor.`
                    )}
                  </span>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* SECȚIUNEA 4: RELEU MECANIC VS SSR (SOLID STATE RELAY) */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('2. Releu Mecanic vs. SSR (Solid State Relay)', '2. Electromechanical Relay vs. Solid State Relay (SSR)')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-wider block">
              {tr('Releu Electromecanic (ex: Songle SRD)', 'Electromechanical (e.g. Songle SRD)')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">{tr('Robust, Universal, Rezistență Zero', 'Rugged, Universal, Zero On-Resistance')}</div>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>{tr('Funcționează atât pe curent continuu (DC) cât și pe alternativ (AC).', 'Switches both DC and AC voltages reliably.')}</li>
              <li>{tr('Rezistență de contact practic nulă (< 50 mΩ) — nu necesită radiator.', 'Negligible contact resistance (< 50 mΩ); requires no heatsink.')}</li>
              <li>{tr('Dezavantaje: Zgomot mecanic (click), viteză lentă (~10ms), uzură după 100.000 cicluri.', 'Cons: Audible click, slow switching (~10ms), contact erosion after 100,000 cycles.')}</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider block dark:text-amber-300 ">
              {tr('Releu Solid State (SSR - Fototriac)', 'Solid State Relay (SSR - Phototriac)')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">{tr('Silențios, Durată de Viață Infinită', 'Silent, Infinite Lifetime, Fast PWM')}</div>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>{tr('Fără piese în mișcare: comutație 100% electronică prin fototriac / MOSFET.', 'Zero moving parts: optical triac / MOSFET semiconductor switching.')}</li>
              <li>{tr('Comutație la trecerea prin zero a tensiunii (Zero-Crossing) eliminând complet scânteile.', 'Zero-crossing synchronization prevents arc sparks entirely.')}</li>
              <li>{tr('ATENȚIE: Modelele clasice SSR pe bază de triac funcționează EXCLUSIV pe curent alternativ (AC)!', 'CRITICAL: Standard triac-based SSRs operate EXCLUSIVELY on AC mains, failing to switch DC!')}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* AVERTISMENT SECURITATE 230V */}
      <section className="mb-16 p-6 rounded-3xl bg-rose-500/10 border border-rose-300 text-rose-950 space-y-3 dark:border-rose-400/25 dark:text-rose-300 ">
        <div className="flex items-center gap-2">
          <ShieldAlert size={20} className="text-rose-600 dark:text-rose-300 " />
          <h4 className="text-base font-black tracking-tight">{tr('Protocol de Siguranță Critică la 230V AC', 'Critical 230V AC Safety Protocol')}</h4>
        </div>
        <p className="text-xs sm:text-sm text-rose-900 leading-relaxed font-medium dark:text-rose-300 ">
          {tr(
            'Tensiunea de 230V de la rețea este LETALĂ. Nu lucra niciodată pe circuit în timp ce cablul este introdus în priză! Pe cablajele imprimate (PCB), traseele de 230V trebuie să păstreze o distanță minimă de izolare (creepage) de 5mm față de traseele digitale de 3.3V, preferabil cu o fantă mecanică frezată în placa FR4.',
            'Mains 230V AC is LETHAL. Never touch or probe wiring while connected to wall outlets! On custom PCBs, 230V tracks must maintain a minimum creepage distance of 5mm from digital 3.3V logic, ideally with an isolation slot milled into the FR4 board.'
          )}
        </p>
      </section>

    </main>
  );
}
