"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { MotionConfig } from "framer-motion";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "reznex_theme";

const ThemeContext = createContext<ThemeContextType>({
  theme: "system",
  resolvedTheme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
});

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light");
  const [mounted, setMounted] = useState(false);
  const preference = useRef<Theme>("system");
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Funcție de aplicare a temei pe elementul <html>
  const applyTheme = useCallback((targetTheme: Theme, animate = false) => {
    if (typeof window === "undefined") return;

    const resolved: ResolvedTheme =
      targetTheme === "system" ? getSystemTheme() : targetTheme;

    setResolvedTheme(resolved);

    const root = document.documentElement;
    if (animate && root.classList.contains("dark") !== (resolved === "dark")) {
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
      root.classList.add("theme-transitioning");
      transitionTimer.current = setTimeout(() => root.classList.remove("theme-transitioning"), 360);
    }
    if (resolved === "dark") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", resolved === "dark" ? "#09090b" : "#fcfcfd");
  }, []);

  // Inițializare la montare
  useEffect(() => {
    setMounted(true);
    let initialTheme: Theme = "system";
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
      if (stored === "light" || stored === "dark" || stored === "system") {
        initialTheme = stored;
      }
    } catch {}

    setThemeState(initialTheme);
    preference.current = initialTheme;
    applyTheme(initialTheme);

    // Ascultător pentru schimbarea preferinței din sistemul de operare
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = () => {
      if (preference.current === "system") {
        applyTheme("system", true);
      }
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      const next = event.newValue === "light" || event.newValue === "dark" ? event.newValue : "system";
      preference.current = next;
      setThemeState(next);
      applyTheme(next, true);
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleStorage);
    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
      window.removeEventListener("storage", handleStorage);
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
      document.documentElement.classList.remove("theme-transitioning");
    };
  }, [applyTheme]);

  const setTheme = useCallback(
    (newTheme: Theme) => {
      setThemeState(newTheme);
      preference.current = newTheme;
      try {
        localStorage.setItem(STORAGE_KEY, newTheme);
      } catch {}
      applyTheme(newTheme, true);
    },
    [applyTheme]
  );

  const toggleTheme = useCallback(() => {
    const nextTheme: Theme = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }, [resolvedTheme, setTheme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme: mounted ? resolvedTheme : "light",
        setTheme,
        toggleTheme,
      }}
    >
      <MotionConfig reducedMotion="user" transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </MotionConfig>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

