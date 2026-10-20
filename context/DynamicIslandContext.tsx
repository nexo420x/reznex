"use client";
import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from "react";
export type IslandType = "welcome" | "favorite" | "rezai" | "copy" | "search" | "wifi" | "custom";
export interface IslandPayload {
  id?: string; title: string; titleKey?: string; detail?: string; detailKey?: string;
  type?: IslandType; status?: "pending" | "success" | "warning" | "error";
  /** Zero keeps an activity until its producer updates it or the user dismisses it. */
  duration?: number;
}
type Activity = IslandPayload & { id: string; expiresAt: number | null };
interface IslandContext {
  isVisible: boolean; payload: Activity | null; secondary: Activity | null;
  showIsland: (payload: IslandPayload) => void; hideIsland: () => void;
  switchIsland: () => void; pauseIsland: (paused: boolean) => void;
}
const DynamicIslandContext = createContext<IslandContext>({
  isVisible: false, payload: null, secondary: null,
  showIsland: () => {}, hideIsland: () => {}, switchIsland: () => {}, pauseIsland: () => {},
});
export function DynamicIslandProvider({ children }: { children: React.ReactNode }) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const pausedAt = useRef<number | null>(null);
  const sequence = useRef(0);
  const showIsland = useCallback((next: IslandPayload) => {
    // Inline confirmations and navigation do not deserve a global interruption.
    if (["welcome", "favorite", "copy", "search"].includes(next.type ?? "custom")) return;
    const now = Date.now();
    const duration = next.duration ?? (next.status === "error" ? 8000 : 5000);
    const activity: Activity = { ...next, id: next.id ?? `activity-${++sequence.current}`,
      expiresAt: duration === 0 ? null : (pausedAt.current ?? now) + Math.max(duration, 2500) };
    setActivities(current => current.some(item => item.id === activity.id)
      ? current.map(item => item.id === activity.id ? activity : item)
      : [activity, ...current.filter(item => item.expiresAt === null || item.expiresAt > now)].slice(0, 3));
  }, []);
  const hideIsland = useCallback(() => setActivities(current => current.slice(1)), []);
  const switchIsland = useCallback(() => setActivities(current => current.length > 1 ? [...current.slice(1), current[0]] : current), []);
  const pauseIsland = useCallback((paused: boolean) => {
    if (paused) { pausedAt.current ??= Date.now(); return; }
    if (pausedAt.current === null) return;
    const elapsed = Date.now() - pausedAt.current;
    pausedAt.current = null;
    setActivities(current => current.map(item => ({ ...item, expiresAt: item.expiresAt === null ? null : item.expiresAt + elapsed })));
  }, []);
  useEffect(() => {
    if (!activities.length) return;
    const timer = window.setInterval(() => {
      if (pausedAt.current !== null || document.hidden) return;
      const now = Date.now();
      setActivities(current => current.some(item => item.expiresAt !== null && item.expiresAt <= now)
        ? current.filter(item => item.expiresAt === null || item.expiresAt > now) : current);
    }, 250);
    return () => window.clearInterval(timer);
  }, [activities.length]);
  useEffect(() => {
    let disconnected = false;
    const offline = () => {
      disconnected = true;
      showIsland({ id: "connection", type: "wifi", status: "warning", duration: 0,
        title: "Ești offline", titleKey: "island.offline",
        detail: "Verifică internetul înainte de a salva sau trimite ceva.", detailKey: "island.offlineDetail" });
    };
    const online = () => {
      if (!disconnected) return;
      disconnected = false;
      showIsland({ id: "connection", type: "wifi", status: "success",
        title: "Din nou online", titleKey: "island.online",
        detail: "Conexiunea la internet a revenit.", detailKey: "island.onlineDetail" });
    };
    window.addEventListener("offline", offline);
    window.addEventListener("online", online);
    if (!navigator.onLine) offline();
    return () => { window.removeEventListener("offline", offline); window.removeEventListener("online", online); };
  }, [showIsland]);
  return <DynamicIslandContext.Provider value={{ isVisible: activities.length > 0, payload: activities[0] ?? null,
    secondary: activities[1] ?? null, showIsland, hideIsland, switchIsland, pauseIsland }}>{children}</DynamicIslandContext.Provider>;
}
export const useDynamicIsland = () => useContext(DynamicIslandContext);
