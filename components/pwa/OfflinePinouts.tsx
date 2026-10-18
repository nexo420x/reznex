"use client";
import { useState } from "react";
import { BOARDS, type BoardType } from "@/lib/pinout-data";
import { useLocale } from "@/context/LocaleContext";
import { useContentTranslations } from "@/lib/use-content-translations";
export default function OfflinePinouts() {
  const [selected, setSelected] = useState<BoardType>("esp32");
  const { locale } = useLocale();
  const translations = useContentTranslations("pinouts", [selected], locale);
  const sourceBoard = BOARDS[selected];
  const translated = translations[selected] || {};
  const pins = sourceBoard.pins.left.concat(sourceBoard.pins.right).map((pin, index) => ({
    ...pin,
    simpleTitle: translated[`pin_${index}_simpleTitle`] || pin.simpleTitle,
    description: translated[`pin_${index}_description`] || pin.description,
    warning: translated[`pin_${index}_warning`] || pin.warning,
  }));
  const board = locale === "en" ? {
    ...sourceBoard,
    subTitle: translated.subTitle || sourceBoard.subTitle,
    description: translated.description || sourceBoard.description,
    warningNotice: translated.warningNotice || sourceBoard.warningNotice,
    pins: { left: pins.slice(0, sourceBoard.pins.left.length), right: pins.slice(sourceBoard.pins.left.length) },
  } : sourceBoard;
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;

  return (
    <section className="workshop-card">
      <p className="workshop-eyebrow">{tr("REFERINȚĂ LOCALĂ", "OFFLINE REFERENCE")}</p>
      <h3 className="mt-2 text-xl font-black">{tr("Pinout pe bancul de lucru.", "Pinouts for your workbench.")}</h3>
      <label className="mt-4 block text-xs font-bold">
        {tr("Placa ta", "Your board")}
        <select className="workshop-input mt-2" value={selected} onChange={event => setSelected(event.target.value as BoardType)}>
          {Object.values(BOARDS).map(value => <option key={value.id} value={value.id}>{value.name}</option>)}
        </select>
      </label>
      <p className="my-4 text-xs leading-5 text-zinc-500 dark:text-zinc-400">{board.subTitle} · {board.voltage}<br />{board.warningNotice}</p>
      <p className="mb-3 text-xs font-bold">{tr("Verifică modelul și orientarea plăcii înainte de conectare.", "Check the board model and orientation before wiring it.")}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {(["left", "right"] as const).map(side => (
          <div key={side}>
            <p className="mb-2 text-[10px] font-black uppercase tracking-wider text-zinc-400">{side === "left" ? tr("Rând stânga", "Left row") : tr("Rând dreapta", "Right row")}</p>
            {board.pins[side].map(pin => (
              <details key={pin.pinNumber} className="border-b border-zinc-100 py-2 dark:border-white/10">
                <summary className="cursor-pointer text-xs font-bold">{pin.label} — {pin.simpleTitle}</summary>
                <p className="mt-2 text-xs leading-5 text-zinc-500 dark:text-zinc-400">{pin.description}</p>
                {pin.warning && <p className="mt-2 text-xs font-semibold text-amber-800 dark:text-amber-300 ">{pin.warning}</p>}
                {pin.codeSnippet && <pre className="mt-2 overflow-x-auto rounded-lg bg-zinc-100 p-2 text-[10px] dark:bg-zinc-800">{pin.codeSnippet}</pre>}
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
