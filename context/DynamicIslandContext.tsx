"use client";

import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from "react";

export type IslandType =
  | "welcome"
  | "favorite"
  | "rezai"
  | "copy"
  | "search"
  | "wifi"
  | "custom";

export interface IslandPayload {
  title: string;
  detail?: string;
  type?: IslandType;
  duration?: number;
}

interface DynamicIslandContextType {
  isVisible: boolean;
  payload: IslandPayload | null;
  showIsland: (payload: IslandPayload) => void;
  hideIsland: () => void;
}

const DynamicIslandContext = createContext<DynamicIslandContextType>({
  isVisible: false,
  payload: null,
  showIsland: () => {},
  hideIsland: () => {},
});

export function DynamicIslandProvider({ children }: { children: React.ReactNode }) {
  const [isVisible, setIsVisible] = useState(false);
  const [payload, setPayload] = useState<IslandPayload | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const hideIsland = useCallback(() => {
    setIsVisible(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const showIsland = useCallback((newPayload: IslandPayload) => {
    if (timerRef.current) clearTimeout(timerRef.current);

    setPayload({
      type: "custom",
      duration: 3500,
      ...newPayload,
    });
    setIsVisible(true);

    const duration = newPayload.duration || 3500;
    timerRef.current = setTimeout(() => {
      setIsVisible(false);
    }, duration);
  }, []);

  // Detectăm când utilizatorul revine pe tab-ul browserului
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        showIsland({
          title: "Bine ai revenit pe Reznex!",
          detail: "Lecțiile tale sunt pregătite",
          type: "welcome",
          duration: 3000,
        });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <DynamicIslandContext.Provider
      value={{ isVisible, payload, showIsland, hideIsland }}
    >
      {children}
    </DynamicIslandContext.Provider>
  );
}

export const useDynamicIsland = () => useContext(DynamicIslandContext);

