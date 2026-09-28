import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Simulare Examen Radioamator | Simulator Reznex",
  description:
    "Testează-ți cunoștințele pe Reznex folosind simulatorul nostru cronometrat, cu punctaj și evaluare automată pe categorii.",
  keywords: ["simulare examen radioamatori", "test radioamatori cronometrat", "simulator reznex"],
  alternates: {
    canonical: "/pregatire/simulare",
  },
  openGraph: {
    title: "Simulator de Examen Radioamatori | Reznex",
    description: "Exersează în condiții similare celor de examen pe Reznex (45 min, evaluare rapidă).",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pregatire/simulare", romanianMetadata);
}


export default function SimulareLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}