import { localizedMetadata } from "@/lib/localized-metadata";

export async function generateMetadata() {
  return localizedMetadata("/radio/licenta-ancom", {
    title: "Examen Radioamator ANCOM: Subiecte, Grile și Simulare | Reznex",
    description: "Pregătește examenul de radioamator ANCOM cu întrebări explicate pe capitole, lecții de radiotehnică și simulatoare pentru clasele a III-a și a IV-a. Consultă ANCOM pentru programa și calendarul oficial.",
    keywords: ["examen radioamator ANCOM", "subiecte examen radioamator", "grile ANCOM", "simulare examen radioamator", "pregătire radioamator"],
    openGraph: {
      title: "Examen Radioamator ANCOM: Practice Questions & Mock Tests | Reznex",
      description: "Prepare for the Romanian amateur radio exam with explained topic questions, radio technology lessons, and Class III and IV practice simulators. Check ANCOM for the official syllabus and schedule.",
      locale: "ro_RO",
      type: "website",
    },
  });
}

export default function LicentaAncomLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
