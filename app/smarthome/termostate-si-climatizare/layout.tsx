import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termostate Inteligente și Climatizare Smart Home | Reznex",
  description: "Cum să controlezi temperatura din casă și să reduci facturile la gaz și energie. Ghid despre termostate smart și robinete termostatice (TRV).",
  keywords: ["termostat inteligent", "control centrala termica smart", "robinet termostatic zigbee", "economisire energie gaz"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}