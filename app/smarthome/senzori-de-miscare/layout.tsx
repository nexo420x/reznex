import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Senzori de Mișcare și Prezență Umand (PIR & radar mmWave) | Reznex",
  description: "Ghid complet despre senzorii de mișcare PIR și senzorii de prezență mmWave radar. Automatizează lumina și securitatea cu precizie.",
  keywords: ["senzor de miscare smart", "mmwave radar prezență", "senzor pir zigbee", "automatizare lumina miscare"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/senzori-de-miscare", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}