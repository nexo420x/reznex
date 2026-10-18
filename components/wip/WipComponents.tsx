"use client";

import { Plus, X } from "lucide-react";
import { useWipCopy } from "@/lib/wip-copy";
import { wipMaterials } from "@/lib/wip";
import { WIP_INPUT } from "./WipShell";

export default function WipComponents({ values, pending, onPending, onChange }: {
  values: string[]; pending: string; onPending: (value: string) => void; onChange: (values: string[]) => void;
}) {
  const c = useWipCopy();
  const merged = wipMaterials([...values, pending].join("\n"));
  const tooLong = merged.join("\n").length > 1500;
  function add(value = pending) {
    const next = wipMaterials([...values, value].join("\n"));
    if (next.join("\n").length > 1500) return;
    onChange(next); onPending("");
  }
  return <div>
    <label htmlFor="wip-components" className="text-sm font-semibold">{c("materials")} <span className="font-normal text-zinc-400">· {c("optional")}</span></label>
    <div className="mt-2 flex gap-2">
      <input id="wip-components" value={pending} maxLength={1500} onChange={event => onPending(event.target.value)} onKeyDown={event => { if (event.key === "Enter" && !event.nativeEvent.isComposing) { event.preventDefault(); add(); } }} placeholder={c("materialsHint")} aria-describedby="wip-components-hint" aria-invalid={tooLong || undefined} className={`${WIP_INPUT} !mt-0 min-w-0`} />
      <button type="button" disabled={!pending.trim() || tooLong} onClick={() => add()} aria-label={c("addComponent")} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 transition-colors hover:bg-zinc-800 dark:hover:bg-zinc-200 active:bg-zinc-700 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4"><Plus size={19} /></button>
    </div>
    <p id="wip-components-hint" className={`mt-2 text-xs leading-relaxed ${tooLong ? "text-rose-700 dark:text-rose-300 " : "text-zinc-500 dark:text-zinc-400 "}`}>{c(tooLong ? "materialsLimit" : "componentsHint")}</p>
    {!!values.length && <ul className="mt-4 flex flex-wrap gap-2">{values.map((value, index) => <li key={value} className="inline-flex max-w-full items-center gap-1 rounded-2xl bg-[#f5f5f7] dark:bg-[#18181b] dark:border dark:border-white/[0.08] pl-3.5 pr-1 text-sm font-medium"><span className="min-w-0 break-words">{value}</span><button type="button" onClick={() => onChange(values.filter((_, i) => i !== index))} aria-label={`${c("removeComponent")}: ${value}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-200 focus-visible:outline-2 dark:text-zinc-400 dark:hover:bg-zinc-800"><X size={15} /></button></li>)}</ul>}
    <div className="mt-3 flex flex-wrap gap-2" aria-label={c("componentSuggestions")}>{["ESP32", "Arduino Nano", "BME280", "Raspberry Pi", "Breadboard", "Home Assistant"].filter(value => !values.some(item => item.toLowerCase() === value.toLowerCase())).map(value => <button type="button" key={value} disabled={wipMaterials([...values, value].join("\n")).join("\n").length > 1500} onClick={() => { const next = wipMaterials([...values, value].join("\n")); onChange(next); }} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-xs text-zinc-500 transition-colors hover:bg-zinc-100 dark:hover:bg-white/[0.06] hover:text-zinc-900 dark:hover:text-white disabled:opacity-40 focus-visible:outline-2 dark:text-zinc-400"><Plus size={12} />{value}</button>)}</div>
  </div>;
}
