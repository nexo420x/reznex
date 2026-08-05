import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Harta & Lista Repetoarelor Radio din România | Reznex",
  description:
    "Listă și hartă interactivă pe Reznex cu repetoarele de radioamator (VHF, UHF, DMR, RoLink), frecvențe și subtonuri CTSS.",
  keywords: ["repetoare radio romania", "harta repetoare vhf uhf", "rolink frecvente", "reznex repetoare"],
  alternates: {
    canonical: "/radio/repetoare",
  },
  openGraph: {
    title: "Harta și Lista Repetoarelor Radio | Reznex",
    description: "Găsește repetoarele active și frecvențele de operare pe Reznex.",
    type: "website",
  },
};

export default function RepetoareLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}