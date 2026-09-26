"use client";

import { useEffect, useRef, useState } from "react";

/** Text drafts survive restarts on this device, scoped to the author. No publication. */
export function useSessionDraft<T>(key: string, value: T, restore: (value: T) => void) {
  const [ready, setReady] = useState(false);
  const [restored, setRestored] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const cleared = useRef(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key) || sessionStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          restore(parsed);
          // Client-only storage is read after hydration to keep server markup stable.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setRestored(true);
        }
      }
    } catch { setStorageError(true); }
    setReady(true);
  }, [key, restore]);

  useEffect(() => {
    if (!ready || cleared.current) return;
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch {
      // Reflect an external storage failure in the draft status shown to the author.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStorageError(true);
    }
  }, [key, value, ready]);

  function clear() {
    cleared.current = true;
    try { localStorage.removeItem(key); sessionStorage.removeItem(key); } catch { /* Optional storage. */ }
  }
  return { restored, storageError, clear };
}
