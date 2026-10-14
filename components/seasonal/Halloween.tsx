"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "@/context/LocaleContext";

const KEY = "reznex:halloween";
const EVENT = "reznex:halloween-change";
const HalloweenContext = createContext({ available: false, enabled: false });
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}
let sessionEnabled = true;
function readPreference() {
  try { return localStorage.getItem(KEY) !== "off"; } catch { return sessionEnabled; }
}

export function HalloweenProvider({ season, children }: { season: boolean; children: ReactNode }) {
  const preference = useSyncExternalStore(subscribe, readPreference, () => true);
  const pathname = usePathname();
  // Keep focused and administrative workflows free of seasonal decoration.
  const available = season && !/^\/(admin|pregatire\/simulare|terminal)(\/|$)/.test(pathname);
  const enabled = available && preference;
  useEffect(() => {
    document.documentElement.dataset.halloween = enabled ? "on" : "off";
    return () => { delete document.documentElement.dataset.halloween; };
  }, [enabled]);
  return <HalloweenContext.Provider value={{ available, enabled }}>
    {children}
    {enabled && <div className="halloween-edges" aria-hidden="true">
      <div className="halloween-corner halloween-corner-left"><SilkWeb /></div>
      <div className="halloween-corner halloween-corner-right"><SilkWeb /></div>
      <div className="halloween-drop halloween-drop-left"><SilkSpider /></div>
      <div className="halloween-drop halloween-drop-right"><SilkSpider /></div>
    </div>}
  </HalloweenContext.Provider>;
}

export function Pumpkin({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M16 9c-1-4 1-6 4-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M16 10C5 3 0 24 11 27c2 .6 3 .1 5-.5 2 .6 3 1.1 5 .5C32 24 27 3 16 10Z" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="1.3" />
    <ellipse cx="16" cy="18.5" rx="5" ry="9" stroke="currentColor" strokeWidth="1.1" />
    <path d="m9 17 3-1m8 0 3 1m-10 5c2 1 4 1 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>;
}

export function HalloweenToggle() {
  const { available, enabled } = useContext(HalloweenContext);
  const t = useTranslations();
  if (!available) return null;
  const label = t("halloween.toggle", "Decorațiuni Halloween");
  return <button type="button" className="halloween-toggle" aria-label={label} aria-pressed={enabled}
    title={enabled ? t("halloween.disable", "Dezactivează decorațiunile Halloween") : t("halloween.enable", "Activează decorațiunile Halloween")}
    onClick={() => {
      sessionEnabled = !enabled;
      try { localStorage.setItem(KEY, enabled ? "off" : "on"); } catch { /* Still works for this session. */ }
      window.dispatchEvent(new Event(EVENT));
    }}><Pumpkin /></button>;
}

function SilkWeb() {
  return <svg viewBox="0 0 180 180" fill="none">
    <g stroke="currentColor" strokeWidth=".65">
      <path d="M0 0 176 14M0 0 164 66M0 0 128 128M0 0 66 164M0 0 14 176" />
      {[.24, .45, .69, .94].map(scale => <path key={scale} transform={`scale(${scale})`}
        d="M176 14Q147 36 164 66Q126 77 128 128Q77 126 66 164Q36 147 14 176" />)}
    </g>
    <g fill="currentColor"><circle cx="113" cy="45.5" r="1.4" /><circle cx="57.6" cy="57.6" r="1.2" /><circle cx="45.5" cy="113" r="1.4" /></g>
  </svg>;
}

function SilkSpider() {
  return <svg viewBox="0 0 32 240" fill="none">
    <path d="M16 0v208" stroke="currentColor" strokeOpacity=".4" strokeWidth=".7" />
    <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="m13 213-5-5-2-5m7 12-7-1-3-4m10 8-7 2-2 5m10-4-4 6v4m9-18 5-5 2-5m-7 12 7-1 3-4m-10 8 7 2 2 5m-10-4 4 6v4" />
      <ellipse cx="16" cy="218" rx="3.4" ry="5" fill="currentColor" /><circle cx="16" cy="211" r="2" fill="currentColor" />
    </g>
  </svg>;
}

export function HalloweenHero() {
  const { enabled } = useContext(HalloweenContext);
  if (!enabled) return null;
  return <div className="halloween-hero-art" aria-hidden="true">
      <div className="halloween-moon" />
    </div>;
}
