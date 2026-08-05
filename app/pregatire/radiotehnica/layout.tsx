import type { Metadata } from "next";

export const metadata: Metadata = {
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

export default function RadiotehnicaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}