import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Politica de Confidențialitate | Reznex",
  description: "Află cum colectăm, utilizăm și protejăm datele tale cu caracter personal pe Reznex. Transparență totală conform normelor GDPR pentru comunitatea noastră.",
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/privacy", romanianMetadata);
}


export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}