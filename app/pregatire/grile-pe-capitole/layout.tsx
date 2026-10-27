import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Subiecte și Grile Examen Radioamator ANCOM pe Capitole | Reznex",
  description: "Recapitulează principalele subiecte pentru examenul de radioamator ANCOM prin grile pe capitole: legislație, proceduri de operare, radiotehnică și siguranță. Întrebările includ explicații; pentru programa și calendarul valabil în 2026, verifică informațiile oficiale ANCOM.",
  keywords: ["subiecte examen radioamator ANCOM 2026", "grile examen radioamator ANCOM", "întrebări examen radioamator", "grile radioamator pe capitole", "pregătire ANCOM"],
  alternates: { canonical: "/pregatire/grile-pe-capitole" },
  openGraph: {
    title: "Subiecte și Grile Examen Radioamator ANCOM | Reznex",
    description: "Întrebări de pregătire pe legislație, operare, radiotehnică și siguranță, cu explicații pentru răspunsuri.",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pregatire/grile-pe-capitole", romanianMetadata);
}

export default function GrilePeCapitoleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
