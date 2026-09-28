import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Sugestii & Feedback Platformă | Reznex Engineering Network",
  description:
    "Propune funcționalități noi, raportează bug-uri sau trimite idei pentru îmbunătățirea platformei Reznex. Comunitatea noastră de electronistică și radioamatorism evoluează prin feedback-ul tău!",
  keywords: [
    "sugestii reznex",
    "feedback reznex",
    "propune functionalitate",
    "raportare bug reznex",
    "comunitate makeri romania",
    "platforma radioamatori",
    "proiecte electronica",
    "idei reznex",
    "suport reznex",
  ],
  alternates: {
    canonical: "https://www.reznex.ro/sugestii",
  },
  openGraph: {
    title: "Sugestii & Feedback Platformă | Reznex",
    description:
      "Avem multe pe Reznex, dar vrem și mai mult! Lasă-ne ideile și sugestiile tale pentru a evolua împreună comunitatea.",
    url: "https://www.reznex.ro/sugestii",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sugestii & Feedback Platformă | Reznex",
    description:
      "Propune funcționalități noi și ajută la evoluția celei mai moderne comunități de makeri și radioamatori din România.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/sugestii", romanianMetadata);
}


export default function SugestiiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

