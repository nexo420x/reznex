"use client";

import { useEffect } from "react";
import { usePWA } from "@/context/PWAContext";
import { useLocale } from "@/context/LocaleContext";
import AppLogo from "./AppLogo";

export default function InstalledAppGate({ children }: { children: React.ReactNode }) {
  const { ready, installed, online } = usePWA();
  const { locale } = useLocale();
  const en = locale === "en";
  useEffect(() => { if (ready && !installed && online) location.replace("/"); }, [ready, installed, online]);
  if (!ready || !installed) return <main className="app-launch-screen"><AppLogo/><p role="status">{ready && !online ? en ? "Open Reznex from the app installed on your device." : "Deschide Reznex din aplicația instalată pe dispozitiv." : en ? "Opening Reznex…" : "Se deschide Reznex…"}</p></main>;
  return children;
}
