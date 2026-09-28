import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Resurse pentru Makeri | Reznex",
  description: "Descarcă scheme electronice, librării utile, coduri sursă gata de pus pe plăcuțe și ghiduri de configurare pentru Arduino, ESP32 și Raspberry Pi.",
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/resurse", romanianMetadata);
}


export default function ResurseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}