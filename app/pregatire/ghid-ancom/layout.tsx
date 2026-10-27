import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Înscriere la Examenul ANCOM pentru Radioamatori: Ghid | Reznex",
  description: "Ghid practic pentru înscrierea la examenul de radioamator ANCOM: documente, pașii de pregătire și ce să verifici înainte de examen. Pentru subiecte, exersează grilele pe capitole și consultă sursele oficiale ANCOM pentru cerințele actuale.",
  keywords: ["înscriere examen radioamator", "acte examen ANCOM", "ghid examen ANCOM", "certificat radioamator"],
  alternates: { canonical: "/pregatire/ghid-ancom" },
  openGraph: {
    title: "Înscriere la Examenul ANCOM pentru Radioamatori | Reznex",
    description: "Documente și pași pentru înscriere, cu trimiteri către grilele de pregătire și informațiile oficiale ANCOM.",
    type: "article",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pregatire/ghid-ancom", romanianMetadata);
}

export default function GhidAncomLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
