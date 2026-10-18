"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { ArrowLeft, Layers, ShieldAlert, CheckCircle2, Sliders, Activity, Flame, Sparkles, Check, AlertCircle } from 'lucide-react';

export default function CablajePage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === 'en' ? en : ro;

  // Simulator Stare Lipitură
  const [solderState, setSolderState] = useState<'perfect' | 'cold' | 'bridge' | 'overheat'>('perfect');

  // Calculator Lățime Traseu PCB (IPC-2221 / IPC-2152)
  // I = k * (dT)^0.44 * (A)^0.725
  // A = (I / (k * (dT)^0.44))^(1 / 0.725) [mils^2]
  // Cu 1 oz = 1.378 mils (35 um) grosime
  const [currentA, setCurrentA] = useState<number>(2.0); // 2 Amperi
  const [copperOz, setCopperOz] = useState<1 | 2>(1); // 1 oz sau 2 oz cupru
  const [tempRise, setTempRise] = useState<number>(10); // 10°C creștere permisă de temperatură

  // Calcule
  const k = 0.048; // Strat exterior
  const areaMils2 = Math.pow(currentA / (k * Math.pow(tempRise, 0.44)), 1 / 0.725);
  const thicknessMils = copperOz === 1 ? 1.378 : 2.756;
  const widthMils = Math.round(areaMils2 / thicknessMils);
  const widthMm = (widthMils * 0.0254).toFixed(2);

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
          <Layers size={13} className="text-amber-800 dark:text-amber-300 " />
          <span>{tr('Fabricație Hardware & Standarde IPC', 'Hardware Manufacturing & IPC Standards')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-[1.1] mb-4">
          {tr('Arta Lipirii și Proiectarea Traseelor PCB (IPC-2221)', 'Soldering Mastery & PCB Trace Design (IPC-2221)')}
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
          {tr(
            'De la prototipul instabil pe breadboard la cablaje imprimate fiabile: metalurgia aliajelor de cositor, transferul termic și calculul lățimii traseelor de cupru.',
            'From flaky breadboard prototypes to resilient production PCBs: solder alloy metallurgy, thermal transfer, and IPC copper trace width calculations.'
          )}
        </p>
      </div>

      <div className="h-px bg-zinc-200/80 dark:bg-white/[0.08] my-8" />

      {/* SECȚIUNEA 1: METALURGIA ȘI TRANSFERUL TERMIC */}
      <section className="mb-12 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('1. Fizica Lipirii: Nu topi cositor pe letcon!', '1. The Physics of Soldering: Do Not Melt Wire onto the Iron!')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'Cea mai răspândită greșeală a începătorilor este să ia o picătură de cositor pe vârful letconului și să o transporte spre piesă. Fluxul decapant intern se evaporă instantaneu în aer, lăsând un aliaj puternic oxidat care nu aderă. Secretul unei lipituri atomice constă în ',
            'The single most common novice error is melting solder onto the tip and carrying it to the joint. The rosin flux vaporizes immediately into the air, leaving oxidized metal that refuses to wet. The true key to an atomic joint is '
          )}
          <strong>{tr('încălzirea concomitentă a pad-ului și terminalului', 'heating both the pad and the lead simultaneously')}</strong>.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-wider block">
              {tr('Aliaj cu Plumb (Sn63/Pb37 - Eutectic)', 'Leaded Alloy (Sn63/Pb37 - Eutectic)')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">183 °C Punct de Topire</div>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>{tr('Trece instantaneu din lichid în solid fără fază intermediară plastică (nu crapă dacă miști ușor piesa).', 'Transitions instantly from liquid to solid without pasty phase.')}</li>
              <li>{tr('Aspect final: Oglindă lucioasă argintie impecabilă.', 'Finish: Shiny mirror-like silver fillet.')}</li>
              <li>{tr('Temperatură recomandată letcon: 300 °C - 320 °C.', 'Recommended iron temperature: 300 °C - 320 °C.')}</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#121215] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] shadow-xs space-y-2">
            <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider block dark:text-amber-300 ">
              {tr('Aliaj Fără Plumb RoHS (SAC305 - Sn96.5/Ag3.0/Cu0.5)', 'Lead-Free RoHS (SAC305)')}
            </span>
            <div className="text-base font-black text-zinc-950 dark:text-white">217 °C Punct de Topire</div>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>{tr('Obligatoriu în echipamentele comerciale moderne (directiva RoHS / UE).', 'Mandatory for commercial electronics under EU RoHS.')}</li>
              <li>{tr('Aspect final: Ușor satinat / mat (nu confunda cu o lipitură rece!).', 'Finish: Satin / slight matte sheen (normal for lead-free).')}</li>
              <li>{tr('Temperatură recomandată letcon: 350 °C - 370 °C.', 'Recommended iron temperature: 350 °C - 370 °C.')}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECȚIUNEA 2: INSPECTOR INTERACTIV AL LIPITURII */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Activity size={18} className="text-zinc-950 dark:text-white" />
              <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
                {tr('Inspector Interactiv: Calitatea Meniscului de Lipitură', 'Interactive Inspector: Solder Joint Quality')}
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Standard IPC-A-610 Class 3</span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {tr(
              'Selectează tipul de lipitură pentru a vizualiza profilul geometric și a înțelege riscurile ascunse.',
              'Select a joint profile to visualize its geometry and underlying electrical/mechanical failure risks.'
            )}
          </p>
        </div>

        {/* Butoane de selecție stare */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
          <button
            type="button"
            onClick={() => setSolderState('perfect')}
            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              solderState === 'perfect' ? 'bg-emerald-700 text-white border-emerald-600 shadow-xs' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '
            }`}
          >
            {tr('1. Menisc Concav (Perfect)', '1. Concave Fillet (Ideal)')}
          </button>
          <button
            type="button"
            onClick={() => setSolderState('cold')}
            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              solderState === 'cold' ? 'bg-amber-500 text-zinc-950 border-amber-600 shadow-xs' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '
            }`}
          >
            {tr('2. Lipitură Rece (Mată)', '2. Cold Solder Joint')}
          </button>
          <button
            type="button"
            onClick={() => setSolderState('bridge')}
            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              solderState === 'bridge' ? 'bg-rose-700 text-white border-rose-600 shadow-xs' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '
            }`}
          >
            {tr('3. Punte de Cositor (Scurt)', '3. Solder Bridge')}
          </button>
          <button
            type="button"
            onClick={() => setSolderState('overheat')}
            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              solderState === 'overheat' ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '
            }`}
          >
            {tr('4. Pad Delaminat (Ars)', '4. Delaminated Pad')}
          </button>
        </div>

        {/* Panou vizual interactiv */}
        <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200 flex flex-col md:flex-row items-center gap-8 dark:bg-zinc-900 dark:border-white/10">
          
          {/* Ilustrație schematică */}
          <div className="w-48 h-36 bg-white rounded-xl border border-zinc-200 shadow-xs flex items-center justify-center relative overflow-hidden shrink-0 dark:bg-zinc-900 dark:border-white/10">
            {solderState === 'perfect' && (
              <svg width="120" height="90" viewBox="0 0 120 90">
                <rect x="10" y="70" width="100" height="8" fill="#15803d" rx="2" />
                <rect x="30" y="65" width="60" height="5" fill="#f59e0b" />
                <rect x="56" y="20" width="8" height="50" fill="#94a3b8" />
                <path d="M 30 70 Q 56 68 56 38 L 64 38 Q 64 68 90 70 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
              </svg>
            )}
            {solderState === 'cold' && (
              <svg width="120" height="90" viewBox="0 0 120 90">
                <rect x="10" y="70" width="100" height="8" fill="#15803d" rx="2" />
                <rect x="30" y="65" width="60" height="5" fill="#f59e0b" />
                <rect x="56" y="20" width="8" height="50" fill="#94a3b8" />
                <ellipse cx="60" cy="55" rx="28" ry="18" fill="#71717a" stroke="#3f3f46" strokeWidth="2" strokeDasharray="3,2" />
              </svg>
            )}
            {solderState === 'bridge' && (
              <svg width="120" height="90" viewBox="0 0 120 90">
                <rect x="10" y="70" width="100" height="8" fill="#15803d" rx="2" />
                <rect x="20" y="65" width="30" height="5" fill="#f59e0b" />
                <rect x="70" y="65" width="30" height="5" fill="#f59e0b" />
                <rect x="32" y="25" width="6" height="45" fill="#94a3b8" />
                <rect x="82" y="25" width="6" height="45" fill="#94a3b8" />
                <path d="M 20 70 C 40 45, 80 45, 100 70 Z" fill="#f43f5e" opacity="0.8" />
              </svg>
            )}
            {solderState === 'overheat' && (
              <svg width="120" height="90" viewBox="0 0 120 90">
                <rect x="10" y="70" width="100" height="8" fill="#15803d" rx="2" />
                <path d="M 30 65 Q 45 50 60 68" stroke="#b45309" strokeWidth="4" fill="none" />
                <rect x="56" y="20" width="8" height="45" fill="#475569" />
                <circle cx="45" cy="55" r="4" fill="#ef4444" />
              </svg>
            )}
          </div>

          {/* Diagnostic & Soluție */}
          <div className="space-y-2">
            {solderState === 'perfect' && (
              <div>
                <div className="flex items-center gap-2 text-emerald-700 font-black text-sm dark:text-emerald-300 ">
                  <Check size={16} />
                  <span>{tr('Standard IPC: Menisc Concav („Cort de Indian”)', 'IPC Gold Standard: Concave Fillet')}</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-1">
                  {tr(
                    'Unghiul de contact la bază este sub 30°. Cositorul s-a răspândit prin acțiune capilară perfectă, îmbrățișând atât pinul cât și pad-ul de cupru fără exces de bulă.',
                    'Contact wetting angle is under 30°. Solder wetted both pin and pad smoothly through capillary action.'
                  )}
                </p>
              </div>
            )}

            {solderState === 'cold' && (
              <div>
                <div className="flex items-center gap-2 text-amber-700 font-black text-sm dark:text-amber-300 ">
                  <AlertCircle size={16} />
                  <span>{tr('Defect Critic: Lipitură Rece (Rezistență Parazită Mare)', 'Critical Fault: Cold Solder Joint')}</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-1">
                  {tr(
                    'Cauză: Piesa a fost mișcată în timpul solidificării sau letconul nu a încălzit suficient pad-ul. Rezultă microfisuri interne care duc la contact intermitent sau erori inexplicabile.',
                    'Root cause: Component moved during cooling or insufficient heat on copper pad. Results in microfractures and intermittent contact.'
                  )}
                </p>
              </div>
            )}

            {solderState === 'bridge' && (
              <div>
                <div className="flex items-center gap-2 text-rose-700 font-black text-sm dark:text-rose-300 ">
                  <AlertCircle size={16} />
                  <span>{tr('Scurtcircuit Brut: Punte de Cositor între Trasee', 'Fatal Short-Circuit: Solder Bridge')}</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-1">
                  {tr(
                    'Remediu: Aplică pastă flux din abundență și trece cu vârful curat al letconului (efect capilar), sau folosește tresă absorbantă de cupru (desoldering wick).',
                    'Remedy: Apply liberal rosin flux and swipe with a cleaned chisel tip, or draw excess off using copper desoldering braid.'
                  )}
                </p>
              </div>
            )}

            {solderState === 'overheat' && (
              <div>
                <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-black text-sm">
                  <Flame size={16} className="text-rose-600 dark:text-rose-300 " />
                  <span>{tr('Daună Imediată: Pad de Cupru Delaminat de pe FR4', 'Irreversible Damage: Lifted Copper Pad')}</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-1">
                  {tr(
                    'Cauză: Letconul a fost ținut peste 4-5 secunde la temperaturi de peste 380°C. Rășina epoxidică din fibra de sticlă FR4 s-a carbonizat. Necesită fir de bypass (jumper wire) către următorul nod.',
                    'Root cause: Iron dwell time exceeded 4s at >380°C, destroying the epoxy binder. Requires rework via a bodge wire.'
                  )}
                </p>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* SECȚIUNEA 3: CALCULATOR LĂȚIME TRASEU PCB (IPC-2221) */}
      <section className="mb-12 rounded-3xl border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <Sliders size={18} className="text-zinc-950 dark:text-white" />
          <h3 className="text-lg font-black text-zinc-950 dark:text-white tracking-tight">
            {tr('Calculator Ingineresc: Lățime Traseu de Cupru (Standard IPC-2221)', 'Engineering Calculator: Copper Trace Width (IPC-2221)')}
          </h3>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
          {tr(
            'Dacă traseul de cupru de pe placă este prea subțire pentru curentul de sarcină, el se comportă ca o siguranță fuzibilă și se va vaporiza în timp.',
            'If a PCB copper track is undersized for your continuous current load, it acts like a fuse and overheats or delaminates.'
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Curent Continuu Maxim (Amperi):', 'Maximum Continuous Current (Amps):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{currentA.toFixed(1)} A</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="8.0"
                step="0.2"
                value={currentA}
                onChange={(e) => setCurrentA(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Grosime Cupru Placă (Weight):', 'Copper Weight Thickness:')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">{copperOz} oz/ft² ({copperOz === 1 ? '35 µm' : '70 µm'})</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCopperOz(1)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${copperOz === 1 ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                >
                  1 oz (35 µm - Standard)
                </button>
                <button
                  type="button"
                  onClick={() => setCopperOz(2)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${copperOz === 2 ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 text-zinc-700 dark:text-zinc-300 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:bg-zinc-800 '}`}
                >
                  2 oz (70 µm - Mare Putere)
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300">{tr('Creștere Termică Admisă (ΔT):', 'Allowed Temperature Rise (ΔT):')}</span>
                <span className="font-mono text-zinc-950 dark:text-white">+{tempRise} °C</span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                step="5"
                value={tempRise}
                onChange={(e) => setTempRise(Number(e.target.value))}
                className="w-full accent-zinc-950 cursor-pointer"
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200/80 dark:border-white/[0.08] dark:border-white/[0.08] space-y-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1">
                {tr('Lățime Minimă Recomandată Traseu', 'Minimum Recommended Trace Width')}
              </span>
              <div className="text-3xl font-black text-zinc-950 dark:text-white font-mono mb-1">
                {widthMm} mm <span className="text-base text-zinc-400 font-normal">({widthMils} mils / thou)</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {tr(
                  `Pentru strat exterior (Top/Bottom Layer) conform ecuației IPC-2221. Pentru straturi interne (Internal Layer), dublează lățimea din cauza disipării termice reduse.`,
                  `For external layers under IPC-2221 formulas. For internal plane layers, double this width due to restricted thermal convection.`
                )}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 block mb-1 dark:text-amber-300 ">
                {tr('Regulă Practică de Proiectare PCB', 'PCB Routing Best Practice')}
              </span>
              <p className="text-xs text-amber-950 dark:text-amber-300 leading-relaxed font-medium">
                {tr(
                  'Pentru semnale digitale (SPI, I2C, UART), folosește trasee de 0.25mm (10 mils). Pentru rail-uri de alimentare (5V, 3.3V, GND), folosește minim 1.0mm sau toarnă un plan continuu de cupru (Copper Pour / Polygon Plane).',
                  'Use 0.25mm (10 mils) for digital signal lines (SPI, I2C, UART). For power rails (5V, 3.3V, GND), use at least 1.0mm or dedicated polygon copper planes.'
                )}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECȚIUNEA 4: REGULA COLȚURILOR LA 45 GRADE */}
      <section className="mb-16 space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          {tr('2. Integritatea Semnalului: De ce evităm unghiurile de 90°', '2. Signal Integrity: Why Avoid 90-Degree Corners')}
        </h2>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
          {tr(
            'În circuitele moderne de frecvență înaltă (semnale radio RF, SPI la 40MHz, USB de mare viteză), colțurile drepte la 90 de grade cauzează discontinuități de impedanță caracteristică (efect de antenă și reflexii parazite) și capcane de acid coroziv în procesul chimic de corodare al cablajului.',
            'In high-speed digital or RF circuits, sharp 90-degree corners create impedance discontinuities, parasitic radiation, and acid traps during chemical board etching.'
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-rose-500/10 border border-rose-200 dark:border-rose-400/25 ">
            <span className="text-[10px] font-black uppercase tracking-wider text-rose-800 block mb-1 dark:text-rose-300 ">
              ❌ {tr('Colț la 90° (Interzis)', '90° Sharp Bend (Avoid)')}
            </span>
            <p className="text-xs text-rose-950 leading-relaxed dark:text-rose-300 ">
              {tr('Crește local lățimea traseului cu 41%, scăzând impedanța și provocând reflexii de semnal care corup datele de comunicație rapidă.', 'Increases local trace width by 41%, dropping impedance and creating signal reflections.')}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-200 dark:border-emerald-400/25 ">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 block mb-1 dark:text-emerald-300 ">
              ✅ {tr('Segmentare la 45° sau Arc Rotund (Corect)', '45° Chamfer or Curved Fillet (Best)')}
            </span>
            <p className="text-xs text-emerald-950 leading-relaxed dark:text-emerald-300 ">
              {tr('Menține impedanța uniformă, reduce emisiile electromagnetice EMI și asigură durabilitate mecanică la variații de temperatură.', 'Preserves uniform characteristic impedance, minimizes EMI radiation, and prevents microcracks.')}
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
