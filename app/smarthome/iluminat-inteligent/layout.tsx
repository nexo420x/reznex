import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Iluminat Inteligent | Becuri, Benzi LED și Întrerupătoare Smart | Reznex",
  description: "Află cum să creezi scenarii de iluminat inteligent în locuință. Ghid despre becuri smart, întrerupătoare cu nul / fără nul și relee pe spate.",
  keywords: ["iluminat inteligent", "becuri smart", "intrerupator smart fara nul", "benzi led automatizate", "scenarii lumina"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/iluminat-inteligent", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}