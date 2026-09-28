import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Simulare Examen Clasa a IV-a (Debutanți) | Reznex",
  description:
    "Simulator Reznex dedicat celor care se pregătesc pentru Clasa a IV-a. Conține grile din legislație, operare și siguranță.",
  keywords: ["simulare clasa 4", "examen debutanti radioamatori", "test clasa iv reznex"],
  alternates: {
    canonical: "/pregatire/simulare/clasa-4",
  },
  openGraph: {
    title: "Simulare Examen Clasa a IV-a | Reznex",
    description: "Simulator dezvoltat de Reznex pentru debutanți (fără proba tehnică avansată).",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pregatire/simulare/clasa-4", romanianMetadata);
}


export default function SimulareClasa4Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}