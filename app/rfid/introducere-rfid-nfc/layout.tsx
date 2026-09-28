import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Lecția 01: Introducere în RFID și NFC",
  description:
    "Află ce înseamnă RFID și NFC, cum diferă frecvențele de 125kHz și 13.56MHz și care sunt fundamentele comunicării radio.",
  openGraph: {
    title: "Lecția 01: Introducere în RFID și NFC | Reznex",
    description: "Bazele tehnologiei RFID și NFC explicate pe înțelesul tuturor.",
    url: "https://reznex.ro/rfid/introducere-rfid-nfc",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/rfid/introducere-rfid-nfc", romanianMetadata);
}


export default function Lesson1Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}