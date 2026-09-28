import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Calculator Antene Radio | Reznex Tools",
  description:
    "Unealtă oferită de Reznex pentru calcularea rapidă a lungimilor de antenă (Dipol, V-Invers, Long Wire) pe benzi HF, VHF și UHF.",
  keywords: ["calculator antene radio", "calcul dipol", "lungime unda antena", "reznex calculator antene"],
  alternates: {
    canonical: "/radio/calculator-antene",
  },
  openGraph: {
    title: "Calculator de Antene Radioamatori | Reznex",
    description: "Calculează rapid dimensiunile antenei tale pe Reznex.",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/radio/calculator-antene", romanianMetadata);
}


export default function CalculatorAnteneLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}