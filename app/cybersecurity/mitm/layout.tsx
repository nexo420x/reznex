import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Atacul Man-in-the-Middle (MITM) Explicat",
  description: "Află de ce rețelele Wi-Fi publice nesecurizate sunt periculoase și cum un atac Man-in-the-Middle poate intercepta datele personale. Ghid practic pe Reznex.",
  keywords: ["atac man in the middle", "ce este atac mitm", "pericole wifi public", "interceptare trafic date", "securitate retea reznex"],
  alternates: { canonical: "/cybersecurity/mitm" },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/cybersecurity/mitm", romanianMetadata);
}


export default function MitmLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}