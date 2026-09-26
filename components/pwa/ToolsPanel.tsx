"use client";
import { useState } from "react";
import { Calculator, Radio, Zap } from "lucide-react";
import OfflinePinouts from "./OfflinePinouts";

const inputStyle = "mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-3 text-base font-bold outline-none focus:ring-2 focus:ring-[#ffb800]";
export default function ToolsPanel() {
  const [voltage, setVoltage] = useState("5"); const [resistance, setResistance] = useState("1000");
  const [r1, setR1] = useState("10000"); const [r2, setR2] = useState("10000");
  const [frequency, setFrequency] = useState("145");
  const v = Number(voltage), r = Number(resistance), a = Number(r1), b = Number(r2), f = Number(frequency);
  const validOhm = voltage !== "" && resistance !== "" && Number.isFinite(v) && Number.isFinite(r) && v >= 0 && r > 0;
  const validDivider = voltage !== "" && r1 !== "" && r2 !== "" && Number.isFinite(v + a + b) && v >= 0 && a > 0 && b > 0;
  return <div className="space-y-5">
    <div className="workshop-card"><span className="workshop-eyebrow"><Zap size={14}/>FĂRĂ INTERNET</span><h2 className="mt-3 text-2xl font-black tracking-tight">Trusa de pe bancul tău.</h2><p className="mt-2 text-sm text-zinc-500">Calcule locale, fără cont și fără așteptare.</p></div>
    <section className="workshop-card"><h3 className="flex items-center gap-2 text-lg font-black"><Calculator size={19}/>Legea lui Ohm</h3><div className="mt-4 grid grid-cols-2 gap-3"><label className="text-xs font-bold">Tensiune (V)<input className={inputStyle} type="number" min="0" step="any" value={voltage} onChange={e => setVoltage(e.target.value)}/></label><label className="text-xs font-bold">Rezistență (Ω)<input className={inputStyle} type="number" min="0.001" step="any" value={resistance} onChange={e => setResistance(e.target.value)}/></label></div><output aria-live="polite" className="mt-4 block rounded-2xl bg-[#ffb800] p-4 text-lg font-black">{validOhm ? `${(v / r * 1000).toFixed(3)} mA · ${(v * v / r).toFixed(4)} W` : "Introdu valori valide; R trebuie să fie pozitivă."}</output></section>
    <section className="workshop-card"><h3 className="text-lg font-black">Divizor de tensiune</h3><p className="mt-1 text-xs text-zinc-500">Folosește tensiunea introdusă mai sus. R1 spre sursă, R2 spre masă.</p><div className="mt-4 grid grid-cols-2 gap-3"><label className="text-xs font-bold">R1 (Ω)<input className={inputStyle} type="number" min="1" value={r1} onChange={e => setR1(e.target.value)}/></label><label className="text-xs font-bold">R2 (Ω)<input className={inputStyle} type="number" min="1" value={r2} onChange={e => setR2(e.target.value)}/></label></div><output aria-live="polite" className="mt-4 block rounded-xl bg-zinc-950 p-4 text-xl font-black text-white">{validDivider ? `${(v * b / (a + b)).toFixed(3)} V` : "Verifică valorile introduse."}</output><p className="mt-2 text-xs text-zinc-500">Calcul ideal, fără sarcină conectată la ieșire.</p></section>
    <section className="workshop-card"><h3 className="flex items-center gap-2 text-lg font-black"><Radio size={19}/>Lungime de undă</h3><label className="mt-4 block text-xs font-bold">Frecvență (MHz)<input className={inputStyle} type="number" min="0.001" step="any" value={frequency} onChange={e => setFrequency(e.target.value)}/></label><output aria-live="polite" className="mt-4 block text-2xl font-black">{Number.isFinite(f) && f > 0 ? `λ = ${(299.792458 / f).toFixed(3)} m` : "Introdu o frecvență pozitivă."}</output><p className="mt-2 text-xs text-zinc-500">Lungime de undă în vid. Pentru antene reale sunt necesare corecții de construcție.</p></section>
    <OfflinePinouts/>
  </div>;
}
