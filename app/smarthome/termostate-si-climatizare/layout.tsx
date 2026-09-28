import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Termostate Inteligente și Climatizare Smart Home | Reznex",
  description: "Cum să controlezi temperatura din casă și să reduci facturile la gaz și energie. Ghid despre termostate smart și robinete termostatice (TRV).",
  keywords: ["termostat inteligent", "control centrala termica smart", "robinet termostatic zigbee", "economisire energie gaz"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/termostate-si-climatizare", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}