"use client";

import React, { useState } from "react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Zap, 
  Layers, 
  Sliders,
  Activity,
  GitCommit,
  Lightbulb,
  Filter,
  Battery,
  ArrowRightLeft,
  Calculator,
  Cpu
} from "lucide-react";

const CULORI_BENZI = [
  { nume: "Negru", clasa: "bg-black text-white border border-zinc-700", valoare: 0, multiplicator: 1, toleranta: null },
  { nume: "Maro", clasa: "bg-amber-900 text-white", valoare: 1, multiplicator: 10, toleranta: 1 },
  { nume: "Roșu", clasa: "bg-red-600 text-white", valoare: 2, multiplicator: 100, toleranta: 2 },
  { nume: "Portocaliu", clasa: "bg-orange-500 text-white", valoare: 3, multiplicator: 1000, toleranta: null },
  { nume: "Galben", clasa: "bg-yellow-400 text-gray-950", valoare: 4, multiplicator: 10000, toleranta: null },
  { nume: "Verde", clasa: "bg-emerald-600 text-white", valoare: 5, multiplicator: 100000, toleranta: 0.5 },
  { nume: "Albastru", clasa: "bg-blue-600 text-white", valoare: 6, multiplicator: 1000000, toleranta: 0.25 },
  { nume: "Violet", clasa: "bg-purple-600 text-white", valoare: 7, multiplicator: 10000000, toleranta: 0.1 },
  { nume: "Gri", clasa: "bg-gray-500 text-white", valoare: 8, multiplicator: null, toleranta: 0.05 },
  { nume: "Alb", clasa: "bg-white text-gray-950 border border-slate-300", valoare: 9, multiplicator: null, toleranta: null },
  { nume: "Auriu", clasa: "bg-amber-400 text-gray-950", valoare: null, multiplicator: 0.1, toleranta: 5 },
  { nume: "Argintiu", clasa: "bg-slate-300 text-gray-950", valoare: null, multiplicator: 0.01, toleranta: 10 },
];

export default function ResourcesPage() {
  const [ohmTarget, setOhmTarget] = useState<"V" | "I" | "R">("V");
  const [val1, setVal1] = useState("");
  const [val2, setVal2] = useState("");
  const [ohmResult, setOhmResult] = useState<string | null>(null);

  const [banda1, setBanda1] = useState(1);
  const [banda2, setBanda2] = useState(0);
  const [multiplicator, setMultiplicator] = useState(2);
  const [toleranta, setToleranta] = useState(10);

  const [vIn, setVIn] = useState("");
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [vOutResult, setVOutResult] = useState<string | null>(null);

  const [freqVal, setFreqVal] = useState("");
  const [periodResult, setPeriodResult] = useState<string | null>(null);

  const [vLedIn, setVLedIn] = useState("");
  const [vLedFwd, setVLedFwd] = useState("");
  const [iLed, setILed] = useState("");
  const [ledResult, setLedResult] = useState<{ r: string; p: string } | null>(null);

  const [rFilter, setRFilter] = useState("");
  const [cFilter, setCFilter] = useState("");
  const [cFilterUnit, setCFilterUnit] = useState<"uF" | "nF" | "pF">("uF");
  const [filterResult, setFilterResult] = useState<string | null>(null);

  const [batCapacity, setBatCapacity] = useState("");
  const [batCurrent, setBatCurrent] = useState("");
  const [batEfficiency, setBatEfficiency] = useState("80");
  const [batteryResult, setBatteryResult] = useState<string | null>(null);

  const [capVal, setCapVal] = useState("");
  const [capUnit, setCapUnit] = useState<"pF" | "nF" | "uF">("nF");
  const [capConv, setCapConv] = useState<{ pF: string; nF: string; uF: string } | null>(null);

  const calculateOhm = (e: React.FormEvent) => {
    e.preventDefault();
    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);
    if (isNaN(n1) || isNaN(n2) || n2 <= 0) return;

    if (ohmTarget === "V") {
      setOhmResult(`${(n1 * n2).toFixed(2)} V`);
    } else if (ohmTarget === "I") {
      setOhmResult(`${(n1 / n2).toFixed(4)} A`);
    } else {
      setOhmResult(`${(n1 / n2).toFixed(2)} Ω`);
    }
  };

  const b1Val = CULORI_BENZI[banda1]?.valoare ?? 0;
  const b2Val = CULORI_BENZI[banda2]?.valoare ?? 0;
  const multVal = CULORI_BENZI[multiplicator]?.multiplicator ?? 1;
  const tolVal = CULORI_BENZI[toleranta]?.toleranta ?? 5;

  const valoareFinalaOhmi = (b1Val * 10 + b2Val) * multVal;
  let textAfisajRezistenta = `${valoareFinalaOhmi} Ω`;
  if (valoareFinalaOhmi >= 1000000) {
    textAfisajRezistenta = `${(valoareFinalaOhmi / 1000000).toFixed(2)} MΩ`;
  } else if (valoareFinalaOhmi >= 1000) {
    textAfisajRezistenta = `${(valoareFinalaOhmi / 1000).toFixed(2)} kΩ`;
  }

  const calculateVoltageDivider = (e: React.FormEvent) => {
    e.preventDefault();
    const vin = parseFloat(vIn);
    const res1 = parseFloat(r1);
    const res2 = parseFloat(r2);

    if (isNaN(vin) || isNaN(res1) || isNaN(res2) || (res1 + res2) === 0) {
      setVOutResult("Eroare valori");
      return;
    }
    const vout = vin * (res2 / (res1 + res2));
    setVOutResult(`${vout.toFixed(3)} V`);
  };

  const calculateFrequency = (value: string) => {
    setFreqVal(value);
    const hz = parseFloat(value);
    if (isNaN(hz) || hz <= 0) {
      setPeriodResult(null);
      return;
    }
    const secunde = 1 / hz;
    if (secunde < 0.001) {
      setPeriodResult(`${(secunde * 1000000).toFixed(2)} µs`);
    } else if (secunde < 1) {
      setPeriodResult(`${(secunde * 1000).toFixed(2)} ms`);
    } else {
      setPeriodResult(`${secunde.toFixed(3)} s`);
    }
  };

  const calculateLedResistor = (e: React.FormEvent) => {
    e.preventDefault();
    const vin = parseFloat(vLedIn);
    const vfed = parseFloat(vLedFwd);
    const iled = parseFloat(iLed) / 1000;

    if (isNaN(vin) || isNaN(vfed) || isNaN(iled) || iled <= 0 || vin <= vfed) {
      setLedResult(null);
      return;
    }

    const r = (vin - vfed) / iled;
    const p = (vin - vfed) * iled;

    let rText = `${r.toFixed(1)} Ω`;
    if (r >= 1000) rText = `${(r / 1000).toFixed(2)} kΩ`;

    setLedResult({
      r: rText,
      p: `${(p * 1000).toFixed(1)} mW`
    });
  };

  const calculateRCFilter = (e: React.FormEvent) => {
    e.preventDefault();
    const r = parseFloat(rFilter);
    let c = parseFloat(cFilter);

    if (isNaN(r) || isNaN(c) || r <= 0 || c <= 0) {
      setFilterResult(null);
      return;
    }

    if (cFilterUnit === "uF") c *= 1e-6;
    if (cFilterUnit === "nF") c *= 1e-9;
    if (cFilterUnit === "pF") c *= 1e-12;

    const fc = 1 / (2 * Math.PI * r * c);

    if (fc >= 1e6) {
      setFilterResult(`${(fc / 1e6).toFixed(2)} MHz`);
    } else if (fc >= 1e3) {
      setFilterResult(`${(fc / 1e3).toFixed(2)} kHz`);
    } else {
      setFilterResult(`${fc.toFixed(2)} Hz`);
    }
  };

  const calculateBatteryLife = (e: React.FormEvent) => {
    e.preventDefault();
    const cap = parseFloat(batCapacity);
    const curr = parseFloat(batCurrent);
    const eff = parseFloat(batEfficiency) / 100;

    if (isNaN(cap) || isNaN(curr) || isNaN(eff) || curr <= 0 || cap <= 0) {
      setBatteryResult(null);
      return;
    }

    const hours = (cap / curr) * eff;
    const days = hours / 24;

    if (hours < 24) {
      setBatteryResult(`${hours.toFixed(1)} ore`);
    } else {
      setBatteryResult(`${hours.toFixed(1)} ore (~${days.toFixed(1)} zile)`);
    }
  };

  const handleCapConvert = (val: string, unit: "pF" | "nF" | "uF") => {
    setCapVal(val);
    setCapUnit(unit);
    const num = parseFloat(val);

    if (isNaN(num) || num <= 0) {
      setCapConv(null);
      return;
    }

    let pF = 0;
    if (unit === "pF") pF = num;
    if (unit === "nF") pF = num * 1000;
    if (unit === "uF") pF = num * 1000000;

    setCapConv({
      pF: `${pF.toLocaleString()} pF`,
      nF: `${(pF / 1000).toFixed(3)} nF`,
      uF: `${(pF / 1000000).toFixed(6)} µF`
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-lime-400 selection:text-slate-950 flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-x-hidden">
          
          {/* HERO SECTION - LIGHT LIQUID GLASS & PLUTIRE CONTINUĂ */}
          <div className="relative max-w-4xl mx-auto my-12">
            
            {/* PASTILA 1 - STÂNGA SUS */}
            <div className="absolute -top-6 -left-4 z-20 hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-lime-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-lime-500/20 border border-lime-300 animate-[bounce_3s_infinite]">
              <Zap className="h-4 w-4 fill-current text-slate-950" />
              <span>Calcul Rapid 0ms</span>
            </div>

            {/* PASTILA 2 - DREAPTA SUS (LIQUID GLASS) */}
            <div className="absolute -top-7 -right-4 z-20 hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 text-slate-800 border border-white/80 text-xs font-semibold backdrop-blur-xl shadow-xl shadow-slate-200/50 animate-[pulse_4s_infinite]">
              <Calculator className="h-4 w-4 text-lime-600" />
              <span>8 Unelte Tehnice</span>
            </div>

            {/* PASTILA 3 - STÂNGA JOS (LIQUID GLASS) */}
            <div className="absolute -bottom-6 -left-3 z-20 hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 text-slate-800 border border-white/80 text-xs font-semibold backdrop-blur-xl shadow-xl shadow-slate-200/50 animate-[pulse_5s_infinite]">
              <Battery className="h-4 w-4 text-emerald-600" />
              <span>Autonomie & Filtre</span>
            </div>

            {/* PASTILA 4 - DREAPTA JOS */}
            <div className="absolute -bottom-7 -right-3 z-20 hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold backdrop-blur-xl shadow-lg shadow-emerald-500/10 animate-[bounce_4s_infinite]">
              <Cpu className="h-4 w-4" />
              <span>Ghid Prototipare</span>
            </div>

            {/* CARD PRINCIPAL LIQUID GLASS LUMINOS */}
            <div className="relative rounded-3xl border border-white/80 bg-gradient-to-b from-white/90 via-white/70 to-slate-100/60 p-8 sm:p-12 text-center shadow-2xl shadow-slate-200/60 backdrop-blur-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-lime-400/10 via-transparent to-transparent pointer-events-none" />
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-mono text-lime-700 font-bold mb-4 tracking-wider uppercase shadow-inner">
                <Sliders className="h-3.5 w-3.5" />
                <span>Unelte Interactive Reznex</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 mb-4">
                Calculatoare & Convertoare Tehnice
              </h1>
              <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Unelte extrem de rapide pentru a elimina matematica repetitivă din proiectele tale de electronică și radioamatorism.
              </p>
            </div>
          </div>

          {/* GRID CARDURI DE CALCUL (LUMINOASE, LIQUID GLASS) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            
            {/* LEGEA LUI OHM */}
            <div className="rounded-3xl border border-white/80 bg-white/70 p-6 backdrop-blur-xl shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
                    <Zap className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-bold text-slate-900">Legea lui Ohm</h2>
                </div>

                <div className="flex rounded-xl bg-slate-100 p-1 mb-5 border border-slate-200">
                  {(["V", "I", "R"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setOhmTarget(t);
                        setOhmResult(null);
                        setVal1("");
                        setVal2("");
                      }}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        ohmTarget === t 
                          ? "bg-lime-400 text-slate-950 shadow-md font-bold" 
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Află {t}
                    </button>
                  ))}
                </div>

                <form onSubmit={calculateOhm} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">
                        {ohmTarget === "V" ? "Curent (I) - A" : "Tensiune (V) - V"}
                      </label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={val1}
                        onChange={(e) => setVal1(e.target.value)}
                        placeholder="Ex: 0.02"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">
                        {ohmTarget === "R" ? "Curent (I) - A" : "Rezistență (R) - Ω"}
                      </label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={val2}
                        onChange={(e) => setVal2(e.target.value)}
                        placeholder="Ex: 220"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-lime-500/20 hover:bg-lime-300 transition-all">
                    Calculează
                  </button>
                </form>
              </div>

              {ohmResult && (
                <div className="mt-5 rounded-xl bg-slate-100 p-3.5 border border-slate-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 font-medium">Rezultat:</span>
                  <span className="text-sm font-bold text-lime-700">{ohmResult}</span>
                </div>
              )}
            </div>

            {/* DIVIZOR DE TENSIUNE */}
            <div className="rounded-3xl border border-white/80 bg-white/70 p-6 backdrop-blur-xl shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                    <GitCommit className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-bold text-slate-900">Divizor de Tensiune</h2>
                </div>

                <form onSubmit={calculateVoltageDivider} className="space-y-4">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">V Input (V)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={vIn}
                        onChange={(e) => setVIn(e.target.value)}
                        placeholder="5"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">R1 (Ω)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={r1}
                        onChange={(e) => setR1(e.target.value)}
                        placeholder="1000"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">R2 (Ω)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={r2}
                        onChange={(e) => setR2(e.target.value)}
                        placeholder="2000"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-lime-500/20 hover:bg-lime-300 transition-all">
                    Calculează Vout
                  </button>
                </form>
              </div>

              {vOutResult && (
                <div className="mt-5 rounded-xl bg-slate-100 p-3.5 border border-slate-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 font-medium">Tensiune ieșire (Vout):</span>
                  <span className="text-sm font-bold text-lime-700">{vOutResult}</span>
                </div>
              )}
            </div>

            {/* REZISTENȚĂ LED */}
            <div className="rounded-3xl border border-white/80 bg-white/70 p-6 backdrop-blur-xl shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600 border border-rose-200">
                    <Lightbulb className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-bold text-slate-900">Rezistență Serie LED</h2>
                </div>

                <form onSubmit={calculateLedResistor} className="space-y-4">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">V Sursă (V)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={vLedIn}
                        onChange={(e) => setVLedIn(e.target.value)}
                        placeholder="5"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">V LED (V)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={vLedFwd}
                        onChange={(e) => setVLedFwd(e.target.value)}
                        placeholder="2"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">I LED (mA)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={iLed}
                        onChange={(e) => setILed(e.target.value)}
                        placeholder="20"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-lime-500/20 hover:bg-lime-300 transition-all">
                    Calculează Rezistență
                  </button>
                </form>
              </div>

              {ledResult && (
                <div className="mt-5 rounded-xl bg-slate-100 p-3.5 border border-slate-200 flex items-center justify-between text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-slate-500 font-medium block">Rezistență:</span>
                    <span className="text-sm font-bold text-lime-700">{ledResult.r}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-medium block">Putere disipată:</span>
                    <span className="text-xs font-semibold text-slate-700">{ledResult.p}</span>
                  </div>
                </div>
              )}
            </div>

            {/* FILTRU RC PASIV */}
            <div className="rounded-3xl border border-white/80 bg-white/70 p-6 backdrop-blur-xl shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-200">
                    <Filter className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-bold text-slate-900">Filtru RC Pasiv (Frecvență Tăiere)</h2>
                </div>

                <form onSubmit={calculateRCFilter} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Rezistență (Ω)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={rFilter}
                        onChange={(e) => setRFilter(e.target.value)}
                        placeholder="10000"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">Capacitate</label>
                        <select
                          value={cFilterUnit}
                          onChange={(e) => setCFilterUnit(e.target.value as any)}
                          className="text-[10px] bg-transparent font-bold text-lime-700 outline-none cursor-pointer"
                        >
                          <option value="uF">µF</option>
                          <option value="nF">nF</option>
                          <option value="pF">pF</option>
                        </select>
                      </div>
                      <input
                        type="number"
                        step="any"
                        required
                        value={cFilter}
                        onChange={(e) => setCFilter(e.target.value)}
                        placeholder="100"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-lime-500/20 hover:bg-lime-300 transition-all">
                    Calculează Cutoff
                  </button>
                </form>
              </div>

              {filterResult && (
                <div className="mt-5 rounded-xl bg-slate-100 p-3.5 border border-slate-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 font-medium">Frecvență tăiere (fc):</span>
                  <span className="text-sm font-bold text-lime-700">{filterResult}</span>
                </div>
              )}
            </div>

            {/* AUTONOMIE BATERIE */}
            <div className="rounded-3xl border border-white/80 bg-white/70 p-6 backdrop-blur-xl shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                    <Battery className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-bold text-slate-900">Autonomie Baterie</h2>
                </div>

                <form onSubmit={calculateBatteryLife} className="space-y-4">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Capacitate (mAh)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={batCapacity}
                        onChange={(e) => setBatCapacity(e.target.value)}
                        placeholder="2500"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Consum (mA)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={batCurrent}
                        onChange={(e) => setBatCurrent(e.target.value)}
                        placeholder="150"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Eficiență (%)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={batEfficiency}
                        onChange={(e) => setBatEfficiency(e.target.value)}
                        placeholder="80"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-lime-500/20 hover:bg-lime-300 transition-all">
                    Estimează Timp
                  </button>
                </form>
              </div>

              {batteryResult && (
                <div className="mt-5 rounded-xl bg-slate-100 p-3.5 border border-slate-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 font-medium">Autonomie:</span>
                  <span className="text-sm font-bold text-lime-700">{batteryResult}</span>
                </div>
              )}
            </div>

            {/* CONVERTOR CAPACITATE CONDENSATOARE */}
            <div className="rounded-3xl border border-white/80 bg-white/70 p-6 backdrop-blur-xl shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200">
                    <ArrowRightLeft className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-bold text-slate-900">Convertor Capacitate Condensatoare</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-2.5">
                    <div className="flex-1">
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Valoare Introduce</label>
                      <input
                        type="number"
                        step="any"
                        value={capVal}
                        onChange={(e) => handleCapConvert(e.target.value, capUnit)}
                        placeholder="Ex: 104 sau 100"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                      />
                    </div>
                    <div className="w-28">
                      <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Unitate</label>
                      <select
                        value={capUnit}
                        onChange={(e) => handleCapConvert(capVal, e.target.value as any)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-lime-500 h-[38px] cursor-pointer"
                      >
                        <option value="nF">nF</option>
                        <option value="uF">µF</option>
                        <option value="pF">pF</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {capConv && (
                <div className="mt-5 rounded-xl bg-slate-100 p-3.5 border border-slate-200 grid grid-cols-3 gap-2 text-center font-mono">
                  <div>
                    <span className="text-[10px] text-slate-500 font-medium block">picoFarazi</span>
                    <span className="text-xs font-bold text-lime-700">{capConv.pF}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-medium block">nanoFarazi</span>
                    <span className="text-xs font-bold text-lime-700">{capConv.nF}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-medium block">microFarazi</span>
                    <span className="text-xs font-bold text-lime-700">{capConv.uF}</span>
                  </div>
                </div>
              )}
            </div>

            {/* CODUL CULORILOR REZISTOARE (FULL WIDTH) */}
            <div className="md:col-span-2 rounded-3xl border border-white/80 bg-white/70 p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-slate-200/50 hover:border-slate-300 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                  <Layers className="h-4 w-4" />
                </div>
                <h2 className="text-base font-bold text-slate-900">Codul Culorilor Rezistoare (4 Benzi)</h2>
              </div>

              {/* BANDĂ REZISTENȚĂ VIZUALĂ */}
              <div className="mb-6 flex h-14 w-full items-center justify-center rounded-2xl bg-slate-100 border border-slate-200 relative">
                <div className="h-2 w-full bg-slate-300 rounded-full max-w-[280px] flex justify-between px-8 relative items-center">
                  <div className={`h-6 w-3 rounded-sm shadow-md transition-colors ${CULORI_BENZI[banda1]?.clasa}`} />
                  <div className={`h-6 w-3 rounded-sm shadow-md transition-colors ${CULORI_BENZI[banda2]?.clasa}`} />
                  <div className={`h-6 w-3 rounded-sm shadow-md transition-colors ${CULORI_BENZI[multiplicator]?.clasa}`} />
                  <div className={`h-6 w-3 rounded-sm shadow-md transition-colors ${CULORI_BENZI[toleranta]?.clasa}`} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Banda 1</label>
                  <select
                    value={banda1}
                    onChange={(e) => setBanda1(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 outline-none focus:border-lime-500 cursor-pointer"
                  >
                    {CULORI_BENZI.filter(c => c.valoare !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)}>{c.nume}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Banda 2</label>
                  <select
                    value={banda2}
                    onChange={(e) => setBanda2(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 outline-none focus:border-lime-500 cursor-pointer"
                  >
                    {CULORI_BENZI.filter(c => c.valoare !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)}>{c.nume}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Multiplicator</label>
                  <select
                    value={multiplicator}
                    onChange={(e) => setMultiplicator(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 outline-none focus:border-lime-500 cursor-pointer"
                  >
                    {CULORI_BENZI.filter(c => c.multiplicator !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)}>x {c.multiplicator}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Toleranță</label>
                  <select
                    value={toleranta}
                    onChange={(e) => setToleranta(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 outline-none focus:border-lime-500 cursor-pointer"
                  >
                    {CULORI_BENZI.filter(c => c.toleranta !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)}>±{c.toleranta}%</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-100 p-4 border border-slate-200 font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 font-medium block">Valoare calculată:</span>
                  <span className="text-lg font-bold text-lime-700">{textAfisajRezistenta}</span>
                </div>
                <div className="text-xs font-semibold text-slate-800 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                  Toleranță: ±{tolVal}%
                </div>
              </div>
            </div>

            {/* FRECVENȚĂ ÎN PERIOADĂ (FULL WIDTH) */}
            <div className="md:col-span-2 rounded-3xl border border-white/80 bg-white/70 p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-purple-600 border border-purple-200">
                    <Activity className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-bold text-slate-900">Conversie Frecvență în Perioadă (PWM / Semnal)</h2>
                </div>
                <p className="text-xs text-slate-600 mb-5 font-medium">Introduceți frecvența în Hz pentru a obține durata exactă a unui ciclu complet de ceas.</p>

                <div className="max-w-md">
                  <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5 font-bold">Frecvență (Hz)</label>
                  <input
                    type="number"
                    step="any"
                    value={freqVal}
                    onChange={(e) => calculateFrequency(e.target.value)}
                    placeholder="Ex: 1000 (pentru 1kHz)"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-lime-500 focus:bg-white focus:ring-2 focus:ring-lime-500/20 transition-all"
                  />
                </div>
              </div>

              {periodResult && (
                <div className="mt-5 rounded-xl bg-slate-100 p-3.5 border border-slate-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 font-medium">Durata perioadei (T):</span>
                  <span className="text-sm font-bold text-lime-700">{periodResult}</span>
                </div>
              )}
            </div>

          </div>
        </main>
      </div>

      {/* FOOTER IMPORTAT */}
      <Footer />
    </div>
  );
}