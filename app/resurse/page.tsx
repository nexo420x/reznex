"use client";

/**
 * app/resources/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Pagina de Resurse și Calculatoare Tehnice pentru Reznex.
 * Design premium, complet interactiv, layout aerisit.
 * Include: 
 *  1. Calculator Legea lui Ohm
 *  2. Calculator Codul Culorilor (4 benzi)
 *  3. Calculator Divizor de Tensiune
 *  4. Calculator Semnal (Frecvență / Perioadă)
 * ─────────────────────────────────────────────────────────────────────────
 */

import React, { useState } from "react";
import Navbar from "@/src/components/Navbar";
import { 
  Zap, 
  Layers, 
  Sliders,
  Activity,
  GitCommit
} from "lucide-react";

// Date pentru codul culorilor la rezistoare (4 benzi)
const CULORI_BENZI = [
  { nume: "Negru", clasa: "bg-black text-white", valoare: 0, multiplicator: 1, toleranta: null },
  { nume: "Maro", clasa: "bg-amber-900 text-white", valoare: 1, multiplicator: 10, toleranta: 1 },
  { nume: "Roșu", clasa: "bg-red-600 text-white", valoare: 2, multiplicator: 100, toleranta: 2 },
  { nume: "Portocaliu", clasa: "bg-orange-500 text-white", valoare: 3, multiplicator: 1000, toleranta: null },
  { nume: "Galben", clasa: "bg-yellow-400 text-gray-900", valoare: 4, multiplicator: 10000, toleranta: null },
  { nume: "Verde", clasa: "bg-green-600 text-white", valoare: 5, multiplicator: 100000, toleranta: 0.5 },
  { nume: "Albastru", clasa: "bg-blue-600 text-white", valoare: 6, multiplicator: 1000000, toleranta: 0.25 },
  { nume: "Violet", clasa: "bg-purple-600 text-white", valoare: 7, multiplicator: 10000000, toleranta: 0.1 },
  { nume: "Gri", clasa: "bg-gray-500 text-white", valoare: 8, multiplicator: null, toleranta: 0.05 },
  { nume: "Alb", clasa: "bg-white text-gray-900 border border-gray-200", valoare: 9, multiplicator: null, toleranta: null },
  { nume: "Auriu", clasa: "bg-yellow-600 text-white", valoare: null, multiplicator: 0.1, toleranta: 5 },
  { nume: "Argintiu", clasa: "bg-gray-400 text-white", valoare: null, multiplicator: 0.01, toleranta: 10 },
];

export default function ResourcesPage() {
  // 1. STATE: Legea lui Ohm
  const [ohmTarget, setOhmTarget] = useState<"V" | "I" | "R">("V");
  const [val1, setVal1] = useState("");
  const [val2, setVal2] = useState("");
  const [ohmResult, setOhmResult] = useState<string | null>(null);

  // 2. STATE: Codul Culorilor
  const [banda1, setBanda1] = useState(1); // Maro (1)
  const [banda2, setBanda2] = useState(0); // Negru (0)
  const [multiplicator, setMultiplicator] = useState(2); // Roșu (x100)
  const [toleranta, setToleranta] = useState(10); // Auriu (5%)

  // 3. STATE: Divizor de Tensiune
  const [vIn, setVIn] = useState("");
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [vOutResult, setVOutResult] = useState<string | null>(null);

  // 4. STATE: Frecvență / Perioadă
  const [freqVal, setFreqVal] = useState("");
  const [periodResult, setPeriodResult] = useState<string | null>(null);

  // CALCULE
  // 1. Legea lui Ohm
  const calculateOhm = (e: React.FormEvent) => {
    e.preventDefault();
    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);
    if (isNaN(n1) || n2 <= 0) return;

    if (ohmTarget === "V") {
      setOhmResult(`${(n1 * n2).toFixed(2)} V`);
    } else if (ohmTarget === "I") {
      setOhmResult(`${(n1 / n2).toFixed(4)} A`);
    } else {
      setOhmResult(`${(n1 / n2).toFixed(2)} Ω`);
    }
  };

  // 2. Codul Culorilor Rezistoare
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

  // 3. Divizor de Tensiune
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

  // 4. Frecvență în Perioadă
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

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white text-gray-900 selection:bg-gray-100">
        
        {/* HERO */}
        <section 
          className="relative px-6 pt-20 pb-12 text-center lg:px-8"
          style={{ animation: "fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both" }}
        >
          <div className="mx-auto max-w-[1100px]">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-50 text-gray-400 mb-4 ring-1 ring-gray-100">
              <Sliders className="h-4 w-4 text-gray-600" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Calculatoare Tehnice
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-base text-gray-500">
              Unelte interactive curate și rapide pentru a elimina matematica repetitivă din sesiunile tale de prototipare.
            </p>
          </div>
        </section>

        {/* SECTION DE CALCULATOARE GRID */}
        <div className="mx-auto max-w-[1100px] px-6 pb-24 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            
            {/* 1. CALCULATOR: LEGEA LUI OHM */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.01)] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                    <Zap className="h-4 w-4 text-amber-500" />
                  </div>
                  <h2 className="text-base font-bold text-gray-900">Legea lui Ohm</h2>
                </div>

                <div className="flex rounded-xl bg-gray-50 p-1 mb-6 max-w-xs">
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
                      className={`w-full rounded-lg py-1 text-xs font-semibold transition-all ${
                        ohmTarget === t 
                          ? "bg-white text-gray-900 shadow-sm ring-1 ring-gray-100" 
                          : "text-gray-500 hover:text-gray-900"
                      }`}
                    >
                      Află {t}
                    </button>
                  ))}
                </div>

                <form onSubmit={calculateOhm} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                        {ohmTarget === "V" ? "Curent (I) - A" : "Tensiune (V) - V"}
                      </label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={val1}
                        onChange={(e) => setVal1(e.target.value)}
                        placeholder="Ex: 0.02"
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                        {ohmTarget === "R" ? "Curent (I) - A" : "Rezistență (R) - Ω"}
                      </label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={val2}
                        onChange={(e) => setVal2(e.target.value)}
                        placeholder="Ex: 220"
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-gray-400"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-gray-950 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-gray-800">
                    Calculează
                  </button>
                </form>
              </div>

              {ohmResult && (
                <div className="mt-6 rounded-xl bg-gray-50 p-3 border border-gray-100 flex items-center justify-between animate-[scaleIn_0.2s_ease-out]">
                  <span className="text-xs font-medium text-gray-400">Valoare rezultată:</span>
                  <span className="text-sm font-bold text-gray-950 font-mono">{ohmResult}</span>
                </div>
              )}
            </div>

            {/* 2. CALCULATOR: DIVIZOR DE TENSIUNE */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.01)] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                    <GitCommit className="h-4 w-4 text-emerald-500" />
                  </div>
                  <h2 className="text-base font-bold text-gray-900">Divizor de Tensiune</h2>
                </div>

                <form onSubmit={calculateVoltageDivider} className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">V Input (V)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={vIn}
                        onChange={(e) => setVIn(e.target.value)}
                        placeholder="5"
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">R1 (Ω)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={r1}
                        onChange={(e) => setR1(e.target.value)}
                        placeholder="1000"
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">R2 (Ω)</label>
                      <input
                        type="number"
                        step="any"
                        required
                        value={r2}
                        onChange={(e) => setR2(e.target.value)}
                        placeholder="2000"
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-gray-400"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full rounded-xl bg-gray-950 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-gray-800">
                    Calculează Vout
                  </button>
                </form>
              </div>

              {vOutResult && (
                <div className="mt-6 rounded-xl bg-gray-50 p-3 border border-gray-100 flex items-center justify-between animate-[scaleIn_0.2s_ease-out]">
                  <span className="text-xs font-medium text-gray-400">Tensiune de ieșire (Vout):</span>
                  <span className="text-sm font-bold text-gray-950 font-mono">{vOutResult}</span>
                </div>
              )}
            </div>

            {/* 3. CALCULATOR: CODUL CULORILOR LA REZISTOARE */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.01)] md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                  <Layers className="h-4 w-4 text-blue-500" />
                </div>
                <h2 className="text-base font-bold text-gray-900">Codul Culorilor Rezistoare (4 Benzi)</h2>
              </div>

              {/* Corp Rezistor Grafic */}
              <div className="mb-6 flex h-12 w-full items-center justify-center rounded-xl bg-gray-50 border border-gray-100/70 relative">
                <div className="h-1.5 w-full bg-gray-200 rounded-full max-w-[240px] flex justify-between px-6 relative items-center">
                  <div className={`h-5 w-2 rounded-sm shadow-sm transition-colors ${CULORI_BENZI[banda1]?.clasa}`} />
                  <div className={`h-5 w-2 rounded-sm shadow-sm transition-colors ${CULORI_BENZI[banda2]?.clasa}`} />
                  <div className={`h-5 w-2 rounded-sm shadow-sm transition-colors ${CULORI_BENZI[multiplicator]?.clasa}`} />
                  <div className={`h-5 w-2 rounded-sm shadow-sm transition-colors ${CULORI_BENZI[toleranta]?.clasa}`} />
                </div>
              </div>

              {/* Selectori Dropdown */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Banda 1</label>
                  <select
                    value={banda1}
                    onChange={(e) => setBanda1(Number(e.target.value))}
                    className="w-full rounded-xl border border-gray-200 bg-white p-2 text-xs outline-none focus:border-gray-400"
                  >
                    {CULORI_BENZI.filter(c => c.valoare !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)}>{c.nume}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Banda 2</label>
                  <select
                    value={banda2}
                    onChange={(e) => setBanda2(Number(e.target.value))}
                    className="w-full rounded-xl border border-gray-200 bg-white p-2 text-xs outline-none focus:border-gray-400"
                  >
                    {CULORI_BENZI.filter(c => c.valoare !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)}>{c.nume}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Multiplicator</label>
                  <select
                    value={multiplicator}
                    onChange={(e) => setMultiplicator(Number(e.target.value))}
                    className="w-full rounded-xl border border-gray-200 bg-white p-2 text-xs outline-none focus:border-gray-400"
                  >
                    {CULORI_BENZI.filter(c => c.multiplicator !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)}>x {c.multiplicator}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Toleranță</label>
                  <select
                    value={toleranta}
                    onChange={(e) => setToleranta(Number(e.target.value))}
                    className="w-full rounded-xl border border-gray-200 bg-white p-2 text-xs outline-none focus:border-gray-400"
                  >
                    {CULORI_BENZI.filter(c => c.toleranta !== null).map((c) => (
                      <option key={c.nume} value={CULORI_BENZI.indexOf(c)}>±{c.toleranta}%</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Rezultat Scurt */}
              <div className="mt-6 flex items-center justify-between rounded-xl bg-gray-50 p-3 border border-gray-100">
                <div>
                  <span className="text-[11px] font-medium text-gray-400 block">Valoare calculată</span>
                  <span className="text-base font-bold text-gray-950 font-mono">{textAfisajRezistenta}</span>
                </div>
                <div className="text-xs font-semibold text-gray-500 bg-white px-2.5 py-1 rounded-lg border border-gray-200/50 shadow-sm">
                  Toleranță: ±{tolVal}%
                </div>
              </div>
            </div>

            {/* 4. CALCULATOR: FRECVENȚĂ / PERIOADĂ */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.01)] md:col-span-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-50 text-gray-700 ring-1 ring-gray-100">
                    <Activity className="h-4 w-4 text-purple-500" />
                  </div>
                  <h2 className="text-base font-bold text-gray-900">Conversie Frecvență în Perioadă (PWM / Semnal)</h2>
                </div>
                <p className="text-xs text-gray-400 mb-4">Introduceți frecvența în Hz pentru a obține durata exactă a unui ciclu complet de ceas.</p>

                <div className="max-w-md">
                  <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Frecvență (Hz)</label>
                  <input
                    type="number"
                    step="any"
                    value={freqVal}
                    onChange={(e) => calculateFrequency(e.target.value)}
                    placeholder="Ex: 1000 (pentru 1kHz)"
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-gray-400"
                  />
                </div>
              </div>

              {periodResult && (
                <div className="mt-6 rounded-xl bg-gray-50 p-3 border border-gray-100 flex items-center justify-between animate-[scaleIn_0.2s_ease-out]">
                  <span className="text-xs font-medium text-gray-400">Durata perioadei (T):</span>
                  <span className="text-sm font-bold text-gray-950 font-mono">{periodResult}</span>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
}