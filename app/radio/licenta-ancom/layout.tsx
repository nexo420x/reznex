import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ghid Obținere Licență Radioamator | Reznex",
  description:
    "Află pe Reznex pașii de urmat pentru a deveni radioamator autorizat în România, materiale de studiu și unelte interactive.",
  keywords: ["licenta radioamator", "cum devii radioamator", "reznex licenta ancom", "pregatire radioamatori"],
  alternates: {
    canonical: "/radio/licenta-ancom",
  },
  openGraph: {
    title: "Centru de Învățare pentru Radioamatori | Reznex",
    description: "Ghid complet și resurse pe Reznex pentru susținerea examenului de radioamator.",
    type: "website",
  },
};

export default function LicentaAncomLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}