import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Grile Radiotehnică & Electronică | Reznex",
  description:
    "Teste grilă de radiotehnică, circuite, antene și electronice pentru pregătirea examenului de radioamator pe Reznex.",
  keywords: ["radiotehnica radioamatori", "grile electronica", "circuite radio", "reznex radiotehnica"],
  alternates: {
    canonical: "/pregatire/radiotehnica",
  },
  openGraph: {
    title: "Grile Radiotehnică & Electronică | Reznex",
    description: "Pregătire tehnică cu explicații detaliate pentru formule și circuite pe Reznex.",
    type: "article",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/pregatire/radiotehnica", romanianMetadata);
}


export default function RadiotehnicaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}