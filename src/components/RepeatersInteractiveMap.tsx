"use client";

import React, { useState } from "react";
import {
  MapPin,
  Radio,
  Signal,
  CheckCircle2,
  Sliders,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useTranslations } from "@/context/LocaleContext";

export interface RepeaterItem {
  id?: string;
  callsign: string;
  city: string;
  county: string;
  freq_rx: string;
  freq_tx: string | null;
  ctcss: string;
  type: string;
  status: string;
}

interface RepeatersInteractiveMapProps {
  repeaters: RepeaterItem[];
  selectedCounty: string;
  onSelectCounty: (county: string) => void;
  selectedType: string;
  onSelectType: (type: string) => void;
}

const REGIONS: Record<string, string[]> = {
  all: [],
  muntenia: ["București", "Prahova", "Argeș", "Dâmbovița", "Buzău"],
  transylvania: ["Brașov", "Cluj", "Sibiu", "Timiș", "Arad", "Bihor", "Maramureș"],
  moldova: ["Iași", "Neamț", "Suceava", "Bacău", "Galați"],
  dobrogea: ["Constanța", "Tulcea", "Dolj", "Gorj"],
};

export default function RepeatersInteractiveMap({
  repeaters,
  selectedCounty,
  onSelectCounty,
  selectedType,
  onSelectType,
}: RepeatersInteractiveMapProps) {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [activeRepeaterModal, setActiveRepeaterModal] = useState<RepeaterItem | null>(null);
  const t = useTranslations();
  const regionLabels: Record<string, string> = {
    all: t("repeaters.allRegions", "Toate Regiunile"),
    muntenia: t("repeaters.muntenia", "București & Muntenia"),
    transylvania: t("repeaters.transylvania", "Transilvania & Banat"),
    moldova: t("repeaters.moldova", "Moldova"),
    dobrogea: t("repeaters.dobrogea", "Dobrogea & Oltenia"),
  };

  // Extragere județe unice ordonate alfabetic
  const allCounties = Array.from(
    new Set(repeaters.map((r) => r.county).filter(Boolean))
  ).sort();

  // Filtrare județe în funcție de regiunea selectată
  const availableCounties =
    selectedRegion === "all"
      ? allCounties
      : allCounties.filter((c) => REGIONS[selectedRegion]?.includes(c));

  // Calcul statistici
  const totalCount = repeaters.length;
  const rolinkCount = repeaters.filter((r) => r.type === "RoLink").length;
  const dmrCount = repeaters.filter((r) => r.type === "DMR").length;
  const analogCount = repeaters.filter((r) => r.type === "Analog" || r.type === "C4FM").length;

  return (
    <div className="space-y-6">
      {/* CARD INTERACTIV PRINCIPAL - STIL REZNEX DARK/GLASS */}
      <div className="relative rounded-3xl bg-zinc-950 p-6 sm:p-8 text-white border border-zinc-800/90 shadow-xl overflow-hidden space-y-6">
        {/* GLOW DECORATIV PURPLE & LIME */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/15 blur-[100px] pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#c8f044]/10 blur-[90px] pointer-events-none rounded-full" />

        {/* HEADER HARTA & CONFIDENȚIALITATE SAFE */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[11px] font-black uppercase tracking-wider">
              <ShieldCheck className="h-3.5 w-3.5 text-purple-400" />
              <span>{t("repeaters.safeSearch", "Căutare Safe & Protejată — Fără GPS sau Urmărire")}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <Signal className="h-6 w-6 text-[#c8f044]" />
              <span>Harta &amp; Registrul Interactiv al Repetoarelor</span>
            </h2>
            <p className="text-xs font-semibold text-zinc-400">
              {t("repeaters.description", "Selectează regiunea sau județul pentru a vedea repetoarele din zona ta și parametrii tehnici de emisie.")}
            </p>
          </div>

          {/* BADGE TOTAL REPETOARE */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 text-right">
              <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Noduri RoLink</span>
              <span className="text-lg font-black font-mono text-[#c8f044]">{rolinkCount}</span>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 text-right">
              <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">DMR Digital</span>
              <span className="text-lg font-black font-mono text-sky-400">{dmrCount}</span>
            </div>
          </div>
        </div>

        {/* CONTROALE SELECȚIE REGIUNI (PILLS) */}
        <div className="relative z-10 space-y-3">
          <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">
            {t("repeaters.regionFilter", "1. Selectează Regiunea Geografică")}
          </label>

          <div className="flex flex-wrap gap-2">
            {Object.keys(REGIONS).map((regionName) => {
              const isSelected = selectedRegion === regionName;
              return (
                <button
                  key={regionName}
                  onClick={() => {
                    setSelectedRegion(regionName);
                    onSelectCounty("all");
                  }}
                  className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-[#c8f044] text-black border-[#c8f044] shadow-[0_0_15px_rgba(200,240,68,0.3)] scale-105"
                      : "bg-zinc-900/80 text-zinc-300 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900"
                  }`}
                >
                  {regionLabels[regionName]}
                </button>
              );
            })}
          </div>
        </div>

        {/* CONTROALE SELECȚIE JUDEȚ (DROPDOWN / GRID SAFE) */}
        <div className="relative z-10 space-y-3 pt-2 border-t border-zinc-800/80">
          <div className="flex items-center justify-between">
            <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest">
              {t("repeaters.countyFilter", "2. Filtrează după Județ")} ({availableCounties.length} {t("repeaters.countiesRegistered", "Județe Înregistrate")})
            </label>
            {selectedCounty !== "all" && (
              <button
                onClick={() => onSelectCounty("all")}
                className="text-[11px] font-bold text-[#c8f044] hover:underline cursor-pointer"
              >
                {t("repeaters.resetCounties", "Resetează la Toate Județele")}
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-1">
            <button
              onClick={() => onSelectCounty("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedCounty === "all"
                  ? "bg-purple-600 text-white border-purple-400"
                  : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              {t("repeaters.allCounties", "Toate Județele")}
            </button>

            {availableCounties.map((county) => {
              const isSelected = selectedCounty === county;
              const countyRepeatersCount = repeaters.filter((r) => r.county === county).length;

              return (
                <button
                  key={county}
                  onClick={() => onSelectCounty(county)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-purple-600 text-white border-purple-400 shadow-md"
                      : "bg-zinc-900/90 border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800"
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5 text-purple-400" />
                  <span>{county}</span>
                  <span className="px-1.5 py-0.2 rounded-md bg-zinc-800 text-[10px] text-zinc-400 font-mono">
                    {countyRepeatersCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MODAL PROGRAMARE RAPIDĂ STAȚIE */}
      {activeRepeaterModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/70 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl bg-white border border-zinc-200 p-6 space-y-5 shadow-2xl animate-in fade-in dark:bg-zinc-900 dark:border-white/10">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Radio className="h-5 w-5 text-purple-600 dark:text-purple-300 " />
                <h3 className="text-base font-black text-zinc-950 dark:text-zinc-100">
                  Ghid Programare: {activeRepeaterModal.callsign}
                </h3>
              </div>
              <button
                onClick={() => setActiveRepeaterModal(null)}
                className="p-1.5 rounded-xl text-zinc-400 hover:bg-zinc-100 text-xs font-bold dark:hover:bg-zinc-800"
              >
                {t("common.close", "Închide")}
              </button>
            </div>

            <div className="space-y-3 text-xs font-semibold text-zinc-700 dark:text-zinc-200">
              <p className="text-zinc-500 dark:text-zinc-400">
                {t("repeaters.programmingDescription", "Setările exacte de introdus în meniul stației tale (Baofeng, Quansheng, Yaesu, Icom, Anytone):")}
              </p>

              <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-200 space-y-2 font-mono text-xs dark:bg-zinc-900 dark:border-white/10">
                <div className="flex justify-between">
                  <span className="text-zinc-500 dark:text-zinc-400">{t("repeaters.rxFrequency", "Frecvență RX (Recepție)") }:</span>
                  <strong className="text-purple-700 dark:text-purple-300 ">{activeRepeaterModal.freq_rx} MHz</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 dark:text-zinc-400">{t("repeaters.txFrequency", "Frecvență TX (Emisie)") }:</span>
                  <strong className="text-zinc-900 dark:text-zinc-100">{activeRepeaterModal.freq_tx || activeRepeaterModal.freq_rx} MHz</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 dark:text-zinc-400">{t("repeaters.ctcss", "Subton CTCSS (T-CTCS)") }:</span>
                  <strong className="text-emerald-600 dark:text-emerald-300 ">{activeRepeaterModal.ctcss || t("repeaters.noTone", "Fără subton")}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 dark:text-zinc-400">{t("repeaters.networkMode", "Rețea / Mod")}:</span>
                  <strong className="text-purple-900 dark:text-purple-300 ">{activeRepeaterModal.type}</strong>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] space-y-1 dark:bg-amber-950/30 dark:border-amber-400/25 dark:text-amber-300 ">
                <strong>{t("repeaters.ancomNote", "Notă de Siguranță ANCOM")}:</strong>
                <p>{t("repeaters.authorizationWarning", "Asigură-te că deții o autorizație de stație radioamator validă înainte de a emite pe acest repetor.")}</p>
              </div>
            </div>

            <button
              onClick={() => setActiveRepeaterModal(null)}
              className="w-full py-3 rounded-2xl bg-zinc-950 text-white text-xs font-black hover:bg-zinc-800 transition"
            >
              {t("common.done", "Gata / Am Înțeles")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
