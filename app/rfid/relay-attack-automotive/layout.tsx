import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Relay Attacks în Sistemele Keyless Go",
  description:
    "Cum funcționează atacul prin releu (Relay Attack) asupra mașinilor cu cheie Keyless Go și cum te poți proteja cu huse Faraday.",
  openGraph: {
    title: "Relay Attacks în Automotive | Reznex",
    description: "Analiza atacurilor prin releu asupra autoturismelor Keyless Go și scuturile Faraday.",
    url: "https://reznex.ro/rfid/relay-attack-automotive",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/rfid/relay-attack-automotive", romanianMetadata);
}


export default function RelayAttackAutomotiveLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}