import { localizedMetadata } from "@/lib/localized-metadata";

export async function generateMetadata() {
  return localizedMetadata("/radio/licenta-ancom", {
    title: "Școala de radio & pregătire examen ANCOM | Reznex",
    description: "Descoperă radioamatorismul cu lecții, întrebări explicate și simulări pentru clasele a III-a și a IV-a. Găsește-ți punctul de start pe Reznex.",
    keywords: ["radioamatorism", "pregătire examen ANCOM", "lecții radio", "simulare clasa IV", "simulare clasa III"],
    openGraph: {
      title: "Școala de radio & pregătire examen ANCOM | Reznex",
      description: "Din curiozitate, pe frecvență. Lecții, exerciții explicate și simulări pentru viitori radioamatori.",
      locale: "ro_RO",
      type: "website",
    },
  });
}

export default function LicentaAncomLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
