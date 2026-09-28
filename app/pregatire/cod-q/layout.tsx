import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Codul Q și Codul Fonetic Radio | Ghid Pregătire pe Reznex",
  description:
    "Exersează pe Reznex codul Q (QTH, QSL, QRM, QRN) și alfabetul fonetic ICAO pentru pregătirea examenului de radioamator.",
  keywords: ["cod q radioamatori", "qth", "qsl", "alfabet fonetic radio", "reznex cod q"],
  alternates: {
    canonical: "/pregatire/cod-q",
  },
  openGraph: {
    title: "Codul Q și Codul Fonetic Radio | Reznex",
    description: "Tabel interactiv și ghid de învățare pentru codurile Q folosite în traficul radio.",
    type: "article",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pregatire/cod-q", romanianMetadata);
}


export default function CodQLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}