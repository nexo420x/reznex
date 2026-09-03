import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Securitate Smart Home | Camere, Yale Inteligente și Alarme | Reznex",
  description: "Protejează-ți casa cu sisteme de securitate smart. Ghid despre yale biometrice, senzori de efracție și camere IP cu stocare locală.",
  keywords: ["securitate casa inteligenta", "yala inteligenta amprenta", "camere supraveghere smart", "sistem alarma zigbee"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}