import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Grile Legislație Radioamatori | Pregătire pe Reznex",
  description:
    "Chestionare și grile de exersare din modulul de legislație pentru examenul de radioamator, disponibile pe Reznex.",
  keywords: ["legislatie radioamatori", "grile legislatie", "reglementari radioamatori romania", "reznex legislatie"],
  alternates: {
    canonical: "/pregatire/legislatie",
  },
  openGraph: {
    title: "Materia de Legislație Radio | Reznex",
    description: "Exersează întrebările din modulul de legislație pe Reznex.",
    type: "article",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pregatire/legislatie", romanianMetadata);
}


export default function LegislatieLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}