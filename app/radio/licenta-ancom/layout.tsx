import type { Metadata } from "next";
import { cookies } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const isEnglish = (await cookies()).get("NEXT_LOCALE")?.value === "en";
  return isEnglish ? {
    title: "Amateur Radio Licence Guide | Reznex",
    description: "Learn how to become a licensed amateur radio operator in Romania, with study resources and interactive tools from Reznex.",
    keywords: ["amateur radio licence Romania", "how to become a radio amateur", "Reznex ANCOM licence", "amateur radio exam prep"],
    alternates: { canonical: "/radio/licenta-ancom" },
    openGraph: {
      title: "Amateur Radio Learning Centre | Reznex",
      description: "A complete guide and study resources for the amateur radio exam in Romania.",
      locale: "en_US",
      type: "website",
    },
  } : {
    title: "Ghid Obținere Licență Radioamator | Reznex",
    description: "Află pe Reznex pașii de urmat pentru a deveni radioamator autorizat în România, materiale de studiu și unelte interactive.",
    keywords: ["licenta radioamator", "cum devii radioamator", "reznex licenta ancom", "pregatire radioamatori"],
    alternates: { canonical: "/radio/licenta-ancom" },
    openGraph: {
      title: "Centru de Învățare pentru Radioamatori | Reznex",
      description: "Ghid complet și resurse pe Reznex pentru susținerea examenului de radioamator.",
      locale: "ro_RO",
      type: "website",
    },
  };
}

export default function LicentaAncomLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
