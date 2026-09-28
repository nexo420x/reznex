import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Curs Gratuit Smart Home | Reznex Engineering",
  description: "Învață cum să îți transformi casa într-o casă inteligentă. Ghiduri complete despre automatizări, hub-uri, iluminat, senzori și securitate.",
  keywords: ["smart home romania", "casa inteligenta", "curs smart home", "automatizari locuinta", "reznex"],
  openGraph: {
    title: "Curs Gratuit Smart Home | Reznex Engineering",
    description: "Ghiduri practice pas cu pas pentru automatizarea casei tale.",
    url: "https://reznex.ro/smarthome",
    siteName: "Reznex Engineering Network",
    locale: "ro_RO",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome", romanianMetadata);
}


export default function SmartHomeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}