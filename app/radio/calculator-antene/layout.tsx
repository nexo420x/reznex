import type { Metadata } from "next";

export const metadata: Metadata = {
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

export default function CalculatorAnteneLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}