import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: {
    default: "Curs RFID & NFC Architecture | Reznex",
    template: "%s | Reznex RFID Course",
  },
  description:
    "Ghid complet și aplicat de securitate cibernetică, analiză de semnal radio, clonare și protocoale criptografice RFID / NFC.",
  openGraph: {
    title: "Curs RFID & NFC Architecture | Reznex",
    description:
      "Învață totul despre RFID 125kHz, Mifare Classic, DESFire, Flipper Zero și atacuri de tip Relay pe Reznex.",
    url: "https://reznex.ro/rfid",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Curs RFID & NFC Architecture | Reznex",
    description: "Ghid practic și aplicat de securitate hardware și protocoale radio.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/rfid", romanianMetadata);
}


export default function RfidLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}