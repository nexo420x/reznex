import { Metadata } from 'next';
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Biblioteca de Lecții | Reznex - Învață Electronică",
  description: "Explorează biblioteca noastră de lecții practice de electronică, de la componente de bază la proiecte complexe.",
  openGraph: {
    title: "Biblioteca de Lecții | Reznex",
    description: "Învață electronică pas cu pas. Accesează ghidurile noastre complete.",
    url: "https://reznex.ro/learn",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/learn", romanianMetadata);
}


export default function LearnRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}