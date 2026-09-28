import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Securitatea Plăților NFC cu Telefonul",
  description:
    "Află cum funcționează tokenizarea plăților pe Apple Pay și Google Pay și de ce este imposibilă clonarea cardurilor bancare prin telefon.",
  openGraph: {
    title: "Securitatea Plăților NFC cu Telefonul | Reznex",
    description: "Tokenizarea plăților pe mobil și arhitectura EMV Contactless.",
    url: "https://reznex.ro/rfid/nfc-plati-telefon",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/rfid/nfc-plati-telefon", romanianMetadata);
}


export default function NfcPlatiTelefonLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}