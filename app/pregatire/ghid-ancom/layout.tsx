import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Ghid Examen Radioamator ANCOM | Sfaturi & Pași pe Reznex",
  description:
    "Află pe Reznex pașii necesari pentru înscriere, documentele solicitate și modul de desfășurare a examenului pentru certificatul de radioamator.",
  keywords: ["ghid examen ancom", "certificat radioamator", "inscriere examen radioamator", "reznex ghid ancom"],
  alternates: {
    canonical: "/pregatire/ghid-ancom",
  },
  openGraph: {
    title: "Ghid de Îndrumare Examen Radioamator | Reznex",
    description: "Informații utile și structurate pe Reznex pentru obținerea certificatului de radioamator.",
    type: "article",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pregatire/ghid-ancom", romanianMetadata);
}


export default function GhidAncomLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}