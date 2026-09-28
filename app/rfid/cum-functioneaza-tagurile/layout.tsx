import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Lecția 02: Cum Funcționează Tagurile RFID",
  description:
    "Descoperă structura internă a tagurilor RFID: antena, microcipul, modulația de sarcină și alimentarea prin câmp magnetic.",
  openGraph: {
    title: "Lecția 02: Cum Funcționează Tagurile RFID | Reznex",
    description: "Anatomia unui tag RFID: antene, cipuri pasive și transmisia datelor.",
    url: "https://reznex.ro/rfid/cum-functioneaza-tagurile",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/rfid/cum-functioneaza-tagurile", romanianMetadata);
}


export default function Lesson2Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}