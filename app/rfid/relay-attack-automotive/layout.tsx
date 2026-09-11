import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Relay Attacks în Sistemele Keyless Go",
  description:
    "Cum funcționează atacul prin releu (Relay Attack) asupra mașinilor cu cheie Keyless Go și cum te poți proteja cu huse Faraday.",
  openGraph: {
    title: "Relay Attacks în Automotive | Reznex",
    description: "Analiza atacurilor prin releu asupra autoturismelor Keyless Go și scuturile Faraday.",
    url: "https://reznex.ro/rfid/relay-attack-automotive",
  },
};

export default function RelayAttackAutomotiveLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}