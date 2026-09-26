"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { usePWA } from "./PWAContext";
import { DEFAULT_APP_PREFERENCES, parseAppPreferences, type AppPreferences } from "@/lib/app-preferences";

const Context = createContext<{ preferences: AppPreferences; ready: boolean; error: string; update: (change: Partial<AppPreferences>) => void; reset: () => void }>({ preferences: DEFAULT_APP_PREFERENCES, ready: false, error: "", update: () => {}, reset: () => {} });
export function AppPreferencesProvider({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth(); const { appMode } = usePWA();
  const key = `reznex:app-preferences:${user?.id || "guest"}`;
  const [stored, setStored] = useState<{ key: string; value: AppPreferences }>({ key: "", value: DEFAULT_APP_PREFERENCES });
  const [error, setError] = useState("");
  const ready = !loading && stored.key === key;
  const preferences = ready ? stored.value : DEFAULT_APP_PREFERENCES;
  useEffect(() => {
    if (loading) return;
    const read = () => { try { setStored({ key, value: parseAppPreferences(JSON.parse(localStorage.getItem(key) || "null")) }); } catch { setStored({ key, value: DEFAULT_APP_PREFERENCES }); setError("Setările nu pot fi păstrate în acest browser."); } };
    read(); const changed = (event: StorageEvent) => { if (event.key === key || event.key === null) read(); };
    window.addEventListener("storage", changed); return () => window.removeEventListener("storage", changed);
  }, [key, loading]);
  function update(change: Partial<AppPreferences>) {
    if (!ready) return;
    const value = parseAppPreferences({ ...preferences, ...change }); setStored({ key, value });
    try { localStorage.setItem(key, JSON.stringify(value)); setError(""); } catch { setError("Modificarea este activă, dar nu a putut fi salvată pe dispozitiv."); }
  }
  useEffect(() => {
    if (!appMode) return;
    const html = document.documentElement;
    html.dataset.appAccent = preferences.accent; html.dataset.appDensity = preferences.density;
    html.dataset.appText = preferences.textSize; html.dataset.appMotion = preferences.motion;
    return () => { delete html.dataset.appAccent; delete html.dataset.appDensity; delete html.dataset.appText; delete html.dataset.appMotion; };
  }, [appMode, preferences]);
  useEffect(() => {
    if (!appMode || preferences.haptics === "off" || !("vibrate" in navigator)) return;
    let last = 0;
    const tap = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest("button,a,input[type=checkbox],summary") : null;
      if (!event.isTrusted || !target || target.hasAttribute("disabled") || target.closest('[data-haptic="off"]') || Date.now() - last < 80) return;
      last = Date.now(); try { navigator.vibrate(preferences.haptics === "medium" ? 14 : 7); } catch { /* Unsupported hardware is silent. */ }
    };
    document.addEventListener("click", tap, true); return () => document.removeEventListener("click", tap, true);
  }, [appMode, preferences.haptics]);
  return <Context.Provider value={{ preferences, ready, error, update, reset: () => update(DEFAULT_APP_PREFERENCES) }}>{children}</Context.Provider>;
}
export const useAppPreferences = () => useContext(Context);
