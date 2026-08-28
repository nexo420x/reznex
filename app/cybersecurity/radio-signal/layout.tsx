import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Semnale Radio: Garaje & Porți Automate",
  description: "Explicarea semnalelor RF (Radio Frecvență), diferența dintre codurile fixe și codurile săritoare (Rolling Codes) folosite la mașini și porți pe Reznex.",
  keywords: ["cum functioneaza rolling code", "semnal radio garaj", "clonare telecomanda garaj", "sub-ghz radio frequency", "cybersecurity radio reznex"],
  alternates: { canonical: "/cybersecurity/radio-signal" },
};

export default function RadioSignalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}