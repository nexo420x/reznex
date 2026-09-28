import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Lecția 04: Mifare Classic & Vulnerabilitățile Crypto1",
  description:
    "Analiza algoritmului proprietar Crypto1 de pe cardurile Mifare Classic (13.56MHz) și atacurile de tip Nested & DarkSide.",
  openGraph: {
    title: "Lecția 04: Mifare Classic & Vulnerabilități | Reznex",
    description: "Criptoanaliza Crypto1 și atacurile pe cardurile de acces Mifare Classic.",
    url: "https://reznex.ro/rfid/mifare-classic-vulnerabilitati",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/rfid/mifare-classic-vulnerabilitati", romanianMetadata);
}


export default function Lesson4Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}