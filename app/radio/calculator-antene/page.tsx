"use client";

import { useState, useMemo } from "react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import BookmarkButton from "@/components/BookmarkButton";
import { useLocale } from "@/context/LocaleContext";
import {
  Sliders,
  Wrench,
  Activity,
  Copy,
  Check,
  Radio,
  Sparkles,
  Info,
  ChevronRight,
} from "lucide-react";

type AntennaType = "dipole" | "yagi3" | "slimjim" | "jpole";
type MaterialType = "copper" | "aluminum" | "wire_insulated";

interface MaterialOption {
  id: MaterialType;
  name: string;
  enName: string;
  velocityFactor: number;
}

const MATERIALS: MaterialOption[] = [
  { id: "copper", name: "Țeavă / bară de cupru", enName: "Copper tube / rod", velocityFactor: 0.96 },
  { id: "aluminum", name: "Țeavă de aluminiu", enName: "Aluminum tube", velocityFactor: 0.95 },
  { id: "wire_insulated", name: "Sârmă de cupru izolată (PVC)", enName: "Insulated copper wire (PVC)", velocityFactor: 0.92 },
];

const PRESETS = [
  { label: "2m VHF (145.5)", freq: 145.5 },
  { label: "70cm UHF (433.5)", freq: 433.5 },
  { label: "PMR446 (446.06)", freq: 446.0625 },
  { label: "CB Ch22 (27.20)", freq: 27.205 },
];

export default function AntennaCalculatorPage() {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [antennaType, setAntennaType] = useState<AntennaType>("dipole");
  const [frequency, setFrequency] = useState<number>(145.5);
  const [material, setMaterial] = useState<MaterialType>("copper");
  const [diameter, setDiameter] = useState<number>(4);
  const [copied, setCopied] = useState(false);

  // Calcule RF de Precizie
  const calc = useMemo(() => {
    const f = frequency > 0 ? frequency : 145.5;
    const mat = MATERIALS.find((m) => m.id === material) || MATERIALS[0];
    const c = 299.792458; // Viteza luminii (m/s)
    const lambdaAir = c / f; // metri

    const dMeters = diameter / 1000;
    const ratio = dMeters / lambdaAir;

    let thicknessFactor = 1.0;
    if (ratio > 0.001) thicknessFactor = 0.98;
    if (ratio > 0.005) thicknessFactor = 0.96;

    const realK = mat.velocityFactor * thicknessFactor;
    const lambdaReal = lambdaAir * realK;

    if (antennaType === "dipole") {
      const total = (lambdaReal / 2) * 1000;
      const arm = total / 2;
      return {
        title: tr("Dipol rezonant λ/2", "Resonant λ/2 dipole"),
        impedance: tr("73 Ω (dipol nebalansat) / ~50 Ω (simetric)", "73 Ω (unbalanced dipole) / ~50 Ω (balanced)"),
        kFactor: realK.toFixed(3),
        lambda: lambdaAir.toFixed(3),
        totalLength: Math.round(total),
        elements: [
          { name: tr("Braț activ (segmentul A)", "Radiating arm (segment A)"), value: Math.round(arm), note: tr("Conectat la conductorul central", "Connect to the center conductor") },
          { name: tr("Braț de masă (segmentul B)", "Ground arm (segment B)"), value: Math.round(arm), note: tr("Conectat la tresă / ecran", "Connect to the braid / shield") },
          { name: tr("Spațiu central", "Center gap"), value: 10, note: tr("Izolator central", "Center insulator") },
        ],
        svgData: { arm: Math.round(arm), total: Math.round(total) },
      };
    }

    if (antennaType === "yagi3") {
      const driven = (lambdaReal / 2) * 1000;
      const reflector = driven * 1.05;
      const director = driven * 0.93;
      const spacingRef = lambdaAir * 0.2 * 1000;
      const spacingDir = lambdaAir * 0.15 * 1000;

      return {
        title: tr("Yagi-Uda cu 3 elemente", "3-element Yagi-Uda"),
        impedance: tr("20–25 Ω (necesită adaptare Gamma Match)", "20–25 Ω (Gamma-match feed required)"),
        kFactor: realK.toFixed(3),
        lambda: lambdaAir.toFixed(3),
        totalLength: Math.round(spacingRef + spacingDir),
        elements: [
          { name: tr("Reflector (spate)", "Reflector (rear)"), value: Math.round(reflector), note: tr("Element pasiv lung", "Long passive element") },
          { name: tr("Element activ", "Driven element"), value: Math.round(driven), note: tr("Element alimentat", "Feed element") },
          { name: tr("Director (față)", "Director (front)"), value: Math.round(director), note: tr("Element pasiv scurt", "Short passive element") },
          { name: tr("Distanța reflector–element activ", "Reflector-to-driven spacing"), value: Math.round(spacingRef), note: tr("Poziționare pe brațul suport", "Position along the boom") },
          { name: tr("Distanța element activ–director", "Driven-to-director spacing"), value: Math.round(spacingDir), note: tr("Poziționare pe brațul suport", "Position along the boom") },
        ],
        svgData: {
          ref: Math.round(reflector),
          drv: Math.round(driven),
          dir: Math.round(director),
          spRef: Math.round(spacingRef),
          spDir: Math.round(spacingDir),
        },
      };
    }

    if (antennaType === "slimjim") {
      const totalH = lambdaReal * 0.75 * 1000;
      const gap = lambdaAir * 0.02 * 1000;
      const feed = lambdaReal * 0.05 * 1000;

      return {
        title: "Slim Jim (end-fed folded)",
        impedance: tr("50 Ω direct (ajustabil)", "50 Ω direct (adjustable)"),
        kFactor: realK.toFixed(3),
        lambda: lambdaAir.toFixed(3),
        totalLength: Math.round(totalH),
        elements: [
          { name: tr("Înălțime totală", "Overall height"), value: Math.round(totalH), note: tr("Lungime fizică de 3/4 λ", "3/4 λ physical length") },
          { name: tr("Deschidere", "Gap"), value: Math.round(gap), note: tr("Întrerupere pe o latură", "Break on one side") },
          { name: tr("Punct de alimentare (bază)", "Feed point (base)"), value: Math.round(feed), note: tr("Măsurat de la bază", "Measured from the base") },
        ],
        svgData: { total: Math.round(totalH), gap: Math.round(gap), feed: Math.round(feed) },
      };
    }

    // J-Pole
    const quarterWL = (lambdaReal / 4) * 1000;
    const halfWL = (lambdaReal / 2) * 1000;
    const jGap = lambdaAir * 0.02 * 1000;
    const jFeed = quarterWL * 0.2;

    return {
      title: tr("Antenă J-Pole", "J-pole antenna"),
      impedance: tr("50 Ω direct", "50 Ω direct"),
      kFactor: realK.toFixed(3),
      lambda: lambdaAir.toFixed(3),
      totalLength: Math.round(halfWL + quarterWL),
      elements: [
        { name: tr("Latură lungă (radiantă)", "Long side (radiator)"), value: Math.round(halfWL + quarterWL), note: tr("Lungime totală de 3/4 λ", "3/4 λ total length") },
        { name: tr("Latură scurtă (stub)", "Short side (stub)"), value: Math.round(quarterWL), note: tr("Adaptor de 1/4 λ", "1/4 λ matching stub") },
        { name: tr("Distanța dintre axe", "Center-to-center spacing"), value: Math.round(jGap), note: tr("Spațiu între elemente", "Gap between elements") },
        { name: tr("Punct de alimentare", "Feed point"), value: Math.round(jFeed), note: tr("Măsurat de la bază", "Measured up from the base") },
      ],
      svgData: {
        long: Math.round(halfWL + quarterWL),
        short: Math.round(quarterWL),
        gap: Math.round(jGap),
        feed: Math.round(jFeed),
      },
    };
  }, [frequency, material, diameter, antennaType, locale]);

  const copyResults = () => {
    const text = `${tr("Fișă tehnică antenă - Reznex RF", "Antenna spec sheet - Reznex RF")}\n${tr("Tip", "Type")}: ${calc.title}\n${tr("Frecvență", "Frequency")}: ${frequency} MHz\n${calc.elements
      .map((e) => `${e.name}: ${e.value} mm (${e.note})`)
      .join("\n")}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f5f8] dark:bg-[#09090b] text-zinc-900 dark:text-white dark:text-zinc-100 font-sans selection:bg-[#2F5FE0] selection:text-white">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* AMBIENT LIGHTING GLOWS */}
        <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-blue-200/30 via-indigo-100/20 to-amber-100/30 blur-[140px] pointer-events-none -z-10 rounded-full" />

        {/* HERO HEADER ROTUNJIT PREMIUM */}
        <div className="relative rounded-[2.5rem] border border-white dark:border-white/[0.08] bg-white/80 dark:bg-[#121215]/80 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_10px_35px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2F5FE0]/10 border border-[#2F5FE0]/20 text-[#2F5FE0] dark:text-blue-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                  <Radio size={13} />
                  <span>RF TOOLBOX • REZNEX LAB</span>
                </div>
                <BookmarkButton
                  variant="badge"
                  item={{
                    id: "radio-antene-calc",
                    title: tr("Calculator antene RF", "RF antenna calculator"),
                    category: tr("Calculator radio", "Radio calculator"),
                    url: "/radio/calculator-antene",
                  }}
                />
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
                {tr("Calculator DIY pentru antene", "DIY antenna calculator")}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-medium max-w-xl leading-relaxed">
                {tr("Dimensiuni de tăiere estimate, schițe la scară și ajustarea factorului de viteză în funcție de material.", "Estimated cut lengths, scaled diagrams, and a velocity-factor adjustment based on material.")}
              </p>
            </div>

            {/* CARD METRIC LUMINOS ROTUNJIT */}
            <div className="flex items-center gap-4 bg-zinc-900 text-white p-4 rounded-[2rem] shadow-xl shadow-zinc-900/10 shrink-0">
              <div className="space-y-0.5">
                <span className="text-[10px] text-zinc-600 dark:text-zinc-400 font-mono uppercase block">{tr("Frecvență selectată", "Selected frequency")}</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-mono font-black text-white">{frequency.toFixed(3)}</span>
                  <span className="text-xs font-bold text-amber-400">MHz</span>
                </div>
              </div>
              <div className="h-9 w-px bg-zinc-800" />
              <div className="space-y-0.5 pr-1">
                <span className="text-[10px] text-zinc-600 dark:text-zinc-400 font-mono uppercase block">{tr("Lungime de undă", "Wavelength")}</span>
                <span className="text-sm font-mono font-bold text-zinc-200">{calc.lambda} m</span>
              </div>
            </div>
          </div>
        </div>

        {/* SELECTOR GEOMETRIE ANTENĂ - CARDURI ROTUNJITE CU SILUETE */}
        <div className="space-y-3">
          <span className="text-[11px] font-mono font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest block px-2">
            {tr("1. Tipul antenei", "1. Antenna type")}
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[
              { id: "dipole", label: "Dipol λ/2", desc: tr("Clasic / rezonant", "Classic / resonant") },
              { id: "yagi3", label: "Yagi cu 3 elemente", desc: tr("Direcțională, cu câștig", "Directional, higher gain") },
              { id: "slimjim", label: "Slim Jim", desc: tr("Verticală pliată", "Folded vertical") },
              { id: "jpole", label: "J-Pole", desc: tr("Omnidirecțională, alimentată la capăt", "Omnidirectional, end-fed") },
            ].map((item) => {
              const active = antennaType === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAntennaType(item.id as AntennaType)}
                  className={`p-4 rounded-[2rem] border text-left transition-all duration-300 relative flex flex-col justify-between h-32 ${
                    active
                      ? "bg-white border-[#2F5FE0] shadow-[0_8px_25px_rgba(47,95,224,0.15)] scale-[1.02] ring-2 ring-[#2F5FE0]/20 dark:bg-zinc-900 "
                      : "bg-white/60 hover:bg-white border-white text-zinc-700 dark:text-zinc-300 shadow-xs dark:bg-zinc-900/60 dark:hover:bg-zinc-900 "
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-zinc-900 dark:text-white">{item.label}</span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-colors ${
                        active ? "bg-[#2F5FE0]" : "bg-zinc-200 dark:bg-zinc-800 "
                      }`}
                    />
                  </div>

                  {/* Siluetă SVG */}
                  <div className="my-1 h-10 w-full flex items-center justify-center opacity-80">
                    {item.id === "dipole" && (
                      <svg viewBox="0 0 100 30" className="h-full stroke-[#B0632E] fill-none stroke-2">
                        <line x1="10" y1="15" x2="46" y2="15" strokeLinecap="round" />
                        <line x1="54" y1="15" x2="90" y2="15" strokeLinecap="round" />
                        <circle cx="50" cy="15" r="2.5" className="fill-[#2F5FE0] stroke-none" />
                      </svg>
                    )}
                    {item.id === "yagi3" && (
                      <svg viewBox="0 0 100 30" className="h-full stroke-[#B0632E] fill-none stroke-2">
                        <line x1="20" y1="5" x2="20" y2="25" strokeLinecap="round" />
                        <line x1="50" y1="8" x2="50" y2="22" strokeLinecap="round" />
                        <line x1="80" y1="11" x2="80" y2="19" strokeLinecap="round" />
                        <line x1="10" y1="15" x2="90" y2="15" className="stroke-zinc-300 stroke-1 stroke-dasharray-2" />
                      </svg>
                    )}
                    {item.id === "slimjim" && (
                      <svg viewBox="0 0 60 30" className="h-full stroke-[#B0632E] fill-none stroke-2 stroke-linejoin-round">
                        <path d="M 20 25 L 20 5 L 40 5 L 40 16 M 40 20 L 40 25 L 20 25" strokeLinecap="round" />
                      </svg>
                    )}
                    {item.id === "jpole" && (
                      <svg viewBox="0 0 60 30" className="h-full stroke-[#B0632E] fill-none stroke-2 stroke-linejoin-round">
                        <line x1="20" y1="5" x2="20" y2="25" strokeLinecap="round" />
                        <line x1="35" y1="15" x2="35" y2="25" strokeLinecap="round" />
                        <line x1="20" y1="25" x2="35" y2="25" strokeLinecap="round" />
                      </svg>
                    )}
                  </div>

                  <span className="text-[10px] font-mono text-zinc-600 dark:text-zinc-400">{item.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="px-2 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
          {tr("Rezultatele sunt estimări inițiale, nu dimensiuni garantate. Lungimea finală depinde de montaj, mediul din jur, diametru și sistemul de alimentare; măsoară și ajustează antena cu instrumente adecvate. Respectă regulile locale privind frecvențele și emisia radio.", "These are starting estimates, not guaranteed dimensions. Final lengths depend on the installation, nearby surroundings, conductor diameter, and feed system; measure and tune the antenna with suitable equipment. Follow local rules on radio frequencies and transmission.")}
        </p>

        {/* LAYOUT BANC DE LUCRU: CONTROALE (STÂNGA) + SCHEMĂ & DATE (DREAPTA) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* CONTROALE PARAMS (LG: COL 5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white/80 border border-white rounded-[2rem] p-5 sm:p-6 shadow-xs backdrop-blur-xl space-y-5 dark:bg-zinc-900/80">
              <div className="flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-white/[0.06] text-zinc-900 dark:text-white font-bold text-xs uppercase tracking-wider font-mono">
                <Sliders size={15} className="text-[#2F5FE0] dark:text-blue-300" />
                <span>{tr("Parametri de intrare", "Input parameters")}</span>
              </div>

              {/* Input Frecvență */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex justify-between font-mono">
                  <span>{tr("Frecvență (MHz)", "Frequency (MHz)")}</span>
                  <span className="text-[#2F5FE0] dark:text-blue-300 font-black">{frequency}</span>
                </label>
                <input
                  type="number"
                  step="0.025"
                  value={frequency}
                  onChange={(e) => setFrequency(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200 dark:border-white/[0.08] text-sm font-mono font-bold text-zinc-900 dark:text-white focus:outline-none focus:border-[#2F5FE0] transition"
                />

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {PRESETS.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => setFrequency(p.freq)}
                      className="px-2.5 py-1 rounded-full bg-zinc-100 hover:bg-zinc-200 text-[10px] font-mono font-bold text-zinc-700 dark:text-zinc-300 transition dark:bg-zinc-800 dark:hover:bg-zinc-800"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Material */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 font-mono block">{tr("Materialul conductorului", "Conductor material")}</label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value as MaterialType)}
                  className="w-full px-4 py-3 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200 dark:border-white/[0.08] text-xs font-mono font-bold text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#2F5FE0] transition"
                >
                  {MATERIALS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {locale === "en" ? m.enName : m.name} (k={m.velocityFactor})
                    </option>
                  ))}
                </select>
              </div>

              {/* Slider Diametru */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex justify-between font-mono">
                  <span>{tr("Diametrul conductorului", "Conductor diameter")}</span>
                  <span className="text-[#B0632E] dark:text-orange-300 font-bold">{diameter} mm</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="25"
                  value={diameter}
                  onChange={(e) => setDiameter(parseInt(e.target.value))}
                  className="w-full accent-[#B0632E]"
                />
                <div className="flex justify-between text-[9px] font-mono text-zinc-600 dark:text-zinc-400">
                  <span>{tr("Ø 1 mm (sârmă)", "Ø 1 mm (wire)")}</span>
                  <span>{tr("Ø 25 mm (țeavă)", "Ø 25 mm (tube)")}</span>
                </div>
              </div>

              {/* Card sumar parametri */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-[#18181b] border border-zinc-200 dark:border-white/[0.08] text-xs font-mono space-y-1.5 text-zinc-600 dark:text-zinc-400">
                <div className="flex justify-between">
                  <span>{tr("Factor k estimat:", "Estimated k factor:")}</span>
                  <span className="font-bold text-zinc-900 dark:text-white">{calc.kFactor}</span>
                </div>
                <div className="flex justify-between">
                  <span>{tr("Impedanță estimată:", "Estimated impedance:")}</span>
                  <span className="font-bold text-zinc-900 dark:text-white">{calc.impedance}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CANVAS SCHEMĂ LIVE & REZULTATE (LG: COL 7) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* PLANȘETĂ DE DESEN LIVE */}
            <div className="bg-white/90 border border-white rounded-[2.5rem] p-5 sm:p-6 shadow-xs backdrop-blur-2xl relative overflow-hidden space-y-4 dark:bg-zinc-900/90">
              
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2F5FE0]" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                    {tr("Schiță tehnică la scară", "Scaled technical diagram")}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-zinc-600 dark:text-zinc-400">{tr("DIMENSIUNI ESTIMATE ÎN MM", "ESTIMATED DIMENSIONS IN MM")}</span>
              </div>

              {/* SCHEMĂ SVG DINAMICĂ */}
              <div className="w-full h-64 sm:h-72 flex items-center justify-center bg-zinc-50 dark:bg-[#18181b]/80 rounded-[1.8rem] border border-zinc-100 dark:border-white/[0.06] p-2 overflow-hidden">
                
                {/* 1. DIPOL SCHEMATIC */}
                {antennaType === "dipole" && (
                  <svg viewBox="0 0 400 200" className="w-full h-full font-mono text-[10px]">
                    <line x1="50" y1="100" x2="190" y2="100" stroke="#B0632E" strokeWidth="8" strokeLinecap="round" />
                    <line x1="210" y1="100" x2="350" y2="100" stroke="#B0632E" strokeWidth="8" strokeLinecap="round" />
                    
                    <rect x="190" y="92" width="20" height="16" fill="#e4e4e7" rx="4" />
                    <circle cx="200" cy="100" r="3.5" fill="#2F5FE0" />

                    {/* Linii de cotă */}
                    <line x1="50" y1="60" x2="190" y2="60" stroke="#2F5FE0" strokeWidth="1.2" strokeDasharray="3 3" />
                    <line x1="50" y1="52" x2="50" y2="90" stroke="#2F5FE0" strokeWidth="1" />
                    <line x1="190" y1="52" x2="190" y2="90" stroke="#2F5FE0" strokeWidth="1" />
                    <text x="120" y="50" fill="#2F5FE0" textAnchor="middle" fontWeight="bold">
                      {tr("Braț A", "Arm A")}: {calc.svgData.arm} mm
                    </text>

                    <line x1="210" y1="60" x2="350" y2="60" stroke="#2F5FE0" strokeWidth="1.2" strokeDasharray="3 3" />
                    <line x1="210" y1="52" x2="210" y2="90" stroke="#2F5FE0" strokeWidth="1" />
                    <line x1="350" y1="52" x2="350" y2="90" stroke="#2F5FE0" strokeWidth="1" />
                    <text x="280" y="50" fill="#2F5FE0" textAnchor="middle" fontWeight="bold">
                      {tr("Braț B", "Arm B")}: {calc.svgData.arm} mm
                    </text>

                    {/* Total Span Bottom */}
                    <line x1="50" y1="150" x2="350" y2="150" stroke="#2F5FE0" strokeWidth="1.5" />
                    <line x1="50" y1="110" x2="50" y2="160" stroke="#2F5FE0" strokeWidth="1" />
                    <line x1="350" y1="110" x2="350" y2="160" stroke="#2F5FE0" strokeWidth="1" />
                    <text x="200" y="168" fill="#2F5FE0" textAnchor="middle" fontWeight="bold" fontSize="11">
                      {tr("Anvergură totală", "Total span")}: {calc.svgData.total} mm
                    </text>
                  </svg>
                )}

                {/* 2. YAGI SCHEMATIC */}
                {antennaType === "yagi3" && (
                  <svg viewBox="0 0 400 200" className="w-full h-full font-mono text-[9px]">
                    <line x1="60" y1="100" x2="340" y2="100" stroke="#a1a1aa" strokeWidth="6" strokeLinecap="round" />

                    <line x1="80" y1="20" x2="80" y2="180" stroke="#B0632E" strokeWidth="7" strokeLinecap="round" />
                    <line x1="200" y1="35" x2="200" y2="165" stroke="#B0632E" strokeWidth="7" strokeLinecap="round" />
                    <line x1="310" y1="48" x2="310" y2="152" stroke="#B0632E" strokeWidth="7" strokeLinecap="round" />

                    <text x="80" y="14" fill="#2F5FE0" textAnchor="middle" fontWeight="bold">
                      {tr("Reflector", "Reflector")}: {calc.svgData.ref} mm
                    </text>
                    <text x="200" y="27" fill="#2F5FE0" textAnchor="middle" fontWeight="bold">
                      {tr("Element activ", "Driven element")}: {calc.svgData.drv} mm
                    </text>
                    <text x="310" y="40" fill="#2F5FE0" textAnchor="middle" fontWeight="bold">
                      {tr("Director", "Director")}: {calc.svgData.dir} mm
                    </text>

                    <line x1="80" y1="185" x2="200" y2="185" stroke="#2F5FE0" strokeWidth="1" strokeDasharray="2 2" />
                    <text x="140" y="196" fill="#2F5FE0" textAnchor="middle">
                      {tr("Distanță", "Spacing")}: {calc.svgData.spRef} mm
                    </text>

                    <line x1="200" y1="185" x2="310" y2="185" stroke="#2F5FE0" strokeWidth="1" strokeDasharray="2 2" />
                    <text x="255" y="196" fill="#2F5FE0" textAnchor="middle">
                      {tr("Distanță", "Spacing")}: {calc.svgData.spDir} mm
                    </text>
                  </svg>
                )}

                {/* 3. SLIM-JIM SCHEMATIC */}
                {antennaType === "slimjim" && (
                  <svg viewBox="0 0 400 200" className="w-full h-full font-mono text-[9px]">
                    <path
                      d="M 160 170 L 160 20 L 240 20 L 240 75 M 240 95 L 240 170 Z"
                      fill="none"
                      stroke="#B0632E"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    <circle cx="160" cy="140" r="3.5" fill="#2F5FE0" />
                    <circle cx="240" cy="140" r="3.5" fill="#2F5FE0" />

                    <text x="115" y="100" fill="#2F5FE0" textAnchor="middle" fontWeight="bold">
                      {tr("Înălțime totală", "Overall height")}: {calc.svgData.total} mm
                    </text>
                    <text x="270" y="88" fill="#2F5FE0" textAnchor="start" fontWeight="bold">
                      {tr("Deschidere", "Gap")}: {calc.svgData.gap} mm
                    </text>
                    <text x="270" y="143" fill="#2F5FE0" textAnchor="start">
                      {tr("Alimentare", "Feed point")}: {calc.svgData.feed} mm {tr("de la bază", "from base")}
                    </text>
                  </svg>
                )}

                {/* 4. J-POLE SCHEMATIC */}
                {antennaType === "jpole" && (
                  <svg viewBox="0 0 400 200" className="w-full h-full font-mono text-[9px]">
                    <path
                      d="M 160 20 L 160 170 L 240 170 L 240 80"
                      fill="none"
                      stroke="#B0632E"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    <circle cx="160" cy="145" r="3.5" fill="#2F5FE0" />
                    <circle cx="240" cy="145" r="3.5" fill="#2F5FE0" />

                    <text x="105" y="95" fill="#2F5FE0" textAnchor="middle" fontWeight="bold">
                      {tr("Element radiant", "Radiator")}: {calc.svgData.long} mm
                    </text>
                    <text x="275" y="125" fill="#2F5FE0" textAnchor="start" fontWeight="bold">
                      {tr("Stub", "Stub")}: {calc.svgData.short} mm
                    </text>
                    <text x="200" y="185" fill="#2F5FE0" textAnchor="middle">
                      {tr("Deschidere", "Gap")}: {calc.svgData.gap} mm
                    </text>
                  </svg>
                )}

              </div>
            </div>

            {/* FIȘĂ TEHNICĂ COTE DE TĂIERE */}
            <div className="bg-white/90 border border-white rounded-[2.5rem] p-5 sm:p-6 shadow-xs backdrop-blur-2xl space-y-4 dark:bg-zinc-900/90">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-3">
                <span className="text-xs font-mono font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                  {tr("Dimensiuni de tăiere", "Cut lengths")}
                </span>
                <button
                  onClick={copyResults}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300 transition active:scale-95 dark:bg-zinc-800 dark:hover:bg-zinc-800"
                >
                  {copied ? <Check size={13} className="text-emerald-600 dark:text-emerald-300 " /> : <Copy size={13} />}
                  <span>{copied ? tr("Copiat!", "Copied!") : tr("Copiază datele", "Copy details")}</span>
                </button>
              </div>

              <div className="divide-y divide-zinc-100 font-mono text-xs dark:divide-white/10">
                {calc.elements.map((el, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-zinc-900 dark:text-white block">{el.name}</span>
                      <span className="text-[10px] text-zinc-600 dark:text-zinc-400">{el.note}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-base font-black text-[#2F5FE0] dark:text-blue-300">{el.value}</span>
                      <span className="text-[10px] text-zinc-600 dark:text-zinc-400 ml-1">mm</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
