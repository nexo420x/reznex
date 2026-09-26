"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { syncNotes } from "@/lib/workshop-sync";
import { Capacitor } from "@capacitor/core";

type PWAState = { ready: boolean; installed: boolean; appMode: boolean; online: boolean; offlineReady: boolean; storageError: boolean; update: ServiceWorker | null };
const Context = createContext<PWAState>({ ready: false, installed: false, appMode: false, online: true, offlineReady: false, storageError: false, update: null });

export function PWAProvider({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { user, loading } = useAuth();
  const [state, setState] = useState<PWAState>({ ready: false, installed: false, appMode: false, online: true, offlineReady: false, storageError: false, update: null });
  useEffect(() => {
    const media = matchMedia("(display-mode: standalone)");
    const refresh = () => {
      let offlineReady = false;
      try { offlineReady = localStorage.getItem("reznex:offline-ready") === "1"; } catch { /* Storage optional. */ }
      setState(previous => ({ ...previous, ready: true, installed: Capacitor.isNativePlatform() || media.matches || (navigator as Navigator & { standalone?: boolean }).standalone === true, online: navigator.onLine, offlineReady }));
    };
    refresh();
    media.addEventListener("change", refresh);
    window.addEventListener("online", refresh); window.addEventListener("offline", refresh); window.addEventListener("reznex:workshop-change", refresh);
    // Development registration is opt-in; prevents stale Next dev chunks being cached.
    const enabled = process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_PWA_DEV === "true";
    if (enabled && "serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).then(reg => {
        if (reg.waiting) setState(previous => ({ ...previous, update: reg.waiting }));
        reg.addEventListener("updatefound", () => {
          const worker = reg.installing;
          worker?.addEventListener("statechange", () => {
            if (worker.state === "installed" && navigator.serviceWorker.controller) setState(previous => ({ ...previous, update: reg.waiting }));
          });
        });
      }).catch(() => setState(previous => ({ ...previous, storageError: true })));
    }
    return () => { media.removeEventListener("change", refresh); window.removeEventListener("online", refresh); window.removeEventListener("offline", refresh); window.removeEventListener("reznex:workshop-change", refresh); };
  }, []);
  const appMode = state.installed;
  useEffect(() => {
    if (!appMode || loading || !user?.id) return;
    const reconcile = () => {
      // The notebook owns synchronization while its editor is visible.
      if (!navigator.onLine || (location.pathname === "/atelier" && new URLSearchParams(location.search).get("tab") === "notebook")) return;
      void syncNotes(user.id).catch(() => { /* Local changes remain pending; notebook shows detailed errors. */ });
    };
    reconcile(); window.addEventListener("online", reconcile);
    return () => window.removeEventListener("online", reconcile);
  }, [appMode, loading, user?.id]);
  useEffect(() => {
    if (loading || !("serviceWorker" in navigator)) return;
    try { const owner = localStorage.getItem("reznex:push-owner"); if (owner && owner !== user?.id) {
      void navigator.serviceWorker.getRegistration().then(reg => reg?.pushManager?.getSubscription()).then(async subscription => { if (subscription) await subscription.unsubscribe(); localStorage.removeItem("reznex:push-owner"); }).catch(() => {});
    } } catch { /* Browser storage is optional. */ }
  }, [user?.id, loading]);
  useEffect(() => { document.documentElement.classList.toggle("reznex-app", appMode); return () => document.documentElement.classList.remove("reznex-app"); }, [appMode]);
  useEffect(() => {
    if (!state.installed || path !== "/") return;
    window.location.replace("/atelier");
  }, [state.installed, path]);
  return <Context.Provider value={{ ...state, appMode }}>{children}</Context.Provider>;
}
export const usePWA = () => useContext(Context);
