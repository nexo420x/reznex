import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Semnale Radio: Garaje & Porți Automate",
  description: "Explicarea semnalelor RF (Radio Frecvență), diferența dintre codurile fixe și codurile săritoare (Rolling Codes) folosite la mașini și porți pe Reznex.",
  keywords: ["cum functioneaza rolling code", "semnal radio garaj", "clonare telecomanda garaj", "sub-ghz radio frequency", "cybersecurity radio reznex"],
  alternates: { canonical: "/cybersecurity/radio-signal" },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/cybersecurity/radio-signal", romanianMetadata);
}


export default function RadioSignalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}