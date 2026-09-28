import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Securitate Smart Home | Camere, Yale Inteligente și Alarme | Reznex",
  description: "Protejează-ți casa cu sisteme de securitate smart. Ghid despre yale biometrice, senzori de efracție și camere IP cu stocare locală.",
  keywords: ["securitate casa inteligenta", "yala inteligenta amprenta", "camere supraveghere smart", "sistem alarma zigbee"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/securitate-smart-home", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}