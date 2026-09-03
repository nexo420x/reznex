import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Iluminat Inteligent | Becuri, Benzi LED și Întrerupătoare Smart | Reznex",
  description: "Află cum să creezi scenarii de iluminat inteligent în locuință. Ghid despre becuri smart, întrerupătoare cu nul / fără nul și relee pe spate.",
  keywords: ["iluminat inteligent", "becuri smart", "intrerupator smart fara nul", "benzi led automatizate", "scenarii lumina"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}