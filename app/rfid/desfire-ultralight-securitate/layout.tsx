import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Securitate Modernă - Mifare DESFire & Ultralight",
  description:
    "Studiu privind sistemele de acces securizate hardware cu criptare AES-128, 3DES și protocoalele Mifare DESFire EV2/EV3.",
  openGraph: {
    title: "Mifare DESFire & Ultralight | Reznex",
    description: "Securitatea modernă în controlul de acces: criptare hardware AES și protecție anti-clonare.",
    url: "https://reznex.ro/rfid/desfire-ultralight-securitate",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/rfid/desfire-ultralight-securitate", romanianMetadata);
}


export default function DesfireUltralightSecuritateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}