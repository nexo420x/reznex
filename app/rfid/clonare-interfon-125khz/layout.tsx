import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Lecția 03: Clonare Interfon 125kHz (EM4100 & T5577)",
  description:
    "Ghid tehnic privind vulnerabilitățile cartelelor de interfon necriptate pe 125kHz și scrierea pe cipuri rescriibile T5577.",
  openGraph: {
    title: "Lecția 03: Clonare Interfon 125kHz | Reznex",
    description: "Cum funcționează multiplicarea cartelelor de interfon 125kHz pe cipuri T5577.",
    url: "https://reznex.ro/rfid/clonare-interfon-125khz",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/rfid/clonare-interfon-125khz", romanianMetadata);
}


export default function Lesson3Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}