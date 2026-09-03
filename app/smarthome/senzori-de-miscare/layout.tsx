import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Senzori de Mișcare și Prezență Umand (PIR & radar mmWave) | Reznex",
  description: "Ghid complet despre senzorii de mișcare PIR și senzorii de prezență mmWave radar. Automatizează lumina și securitatea cu precizie.",
  keywords: ["senzor de miscare smart", "mmwave radar prezență", "senzor pir zigbee", "automatizare lumina miscare"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}