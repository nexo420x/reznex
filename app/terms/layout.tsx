import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Termeni și Condiții | Reznex",
  description: "Regulile oficiale și condițiile de utilizare a platformei Reznex. Află care sunt drepturile și obligațiile tale ca membru al comunității de makeri.",
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/terms", romanianMetadata);
}


export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}