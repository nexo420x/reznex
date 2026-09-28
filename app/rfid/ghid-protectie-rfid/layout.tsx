import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Ghid de Protecție RFID & Generare Diplomă",
  description:
    "Măsuri practice de protecție împotriva skimming-ului, carduri de bruiaj activ și generarea diplomei oficiale de absolvire a cursului RFID Reznex.",
  openGraph: {
    title: "Protecție RFID & Generare Diplomă | Reznex",
    description: "Protejează-ți cardurile fizic și generează-ți diploma A4 de absolvire a cursului RFID.",
    url: "https://reznex.ro/rfid/ghid-protectie-rfid",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/rfid/ghid-protectie-rfid", romanianMetadata);
}


export default function GhidProtectieRfidLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}