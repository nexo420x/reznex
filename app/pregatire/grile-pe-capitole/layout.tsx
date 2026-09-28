import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Grile pe Capitole | Exersare Interactive pe Reznex",
  description:
    "Exersează pe Reznex chestionarele de pregătire structurate pe categorii: legislație, proceduri de operare, radiotehnică și siguranță.",
  keywords: ["grile pe capitole", "chestionare radioamatori pe categorii", "teste invatare reznex"],
  alternates: {
    canonical: "/pregatire/grile-pe-capitole",
  },
  openGraph: {
    title: "Grile pe Capitole pentru Radioamatori | Reznex",
    description: "Fixează-ți cunoștințele pe domenii specifice cu ajutorul platformei Reznex.",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pregatire/grile-pe-capitole", romanianMetadata);
}


export default function GrilePeCapitoleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}