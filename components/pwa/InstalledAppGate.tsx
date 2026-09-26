"use client";
import { useEffect } from "react";
import { usePWA } from "@/context/PWAContext";
import AppLogo from "./AppLogo";
export default function InstalledAppGate({ children }: { children: React.ReactNode }) {
  const { ready, installed, online } = usePWA();
  useEffect(() => { if (ready && !installed && online) location.replace("/"); }, [ready, installed, online]);
  if (!ready || !installed) return <main className="app-launch-screen"><AppLogo/><p role="status">{ready && !online ? "Deschide Reznex din aplicația instalată pe dispozitiv." : "Se deschide Reznex…"}</p></main>;
  return children;
}
