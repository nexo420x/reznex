import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Protecția Muncii & Siguranță RF | Reznex",
  description:
    "Norme de protecția muncii, electrosecuritate și siguranță RF pentru stațiile de radioamator. Teste de exersare pe Reznex.",
  keywords: ["protectia muncii radioamatori", "electrosecuritate radio", "siguranta emisie rf", "reznex siguranta"],
  alternates: {
    canonical: "/pregatire/siguranta",
  },
  openGraph: {
    title: "Protecția Muncii și Siguranță RF | Reznex",
    description: "Întrebări și răspunsuri pentru modulul de siguranță pe Reznex.",
    type: "article",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pregatire/siguranta", romanianMetadata);
}


export default function SigurantaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}