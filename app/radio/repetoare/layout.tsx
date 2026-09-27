import type { Metadata } from "next";
import { cookies } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const isEnglish = (await cookies()).get("NEXT_LOCALE")?.value === "en";
  return isEnglish ? {
    title: "Amateur Radio Repeaters in Romania: Map & Directory | Reznex",
    description: "Explore Reznex’s interactive directory and map of amateur radio repeaters in Romania, including VHF, UHF, DMR, RoLink, frequencies, and CTCSS tones.",
    keywords: ["Romania amateur radio repeaters", "VHF UHF repeater map", "RoLink frequencies", "Reznex repeaters"],
    alternates: { canonical: "/radio/repetoare" },
    openGraph: {
      title: "Romanian Amateur Radio Repeater Map & Directory | Reznex",
      description: "Find active repeaters and their operating frequencies on Reznex.",
      locale: "en_US",
      type: "website",
    },
  } : {
    title: "Harta & Lista Repetoarelor Radio din România | Reznex",
    description: "Listă și hartă interactivă pe Reznex cu repetoarele de radioamator (VHF, UHF, DMR, RoLink), frecvențe și subtonuri CTCSS.",
    keywords: ["repetoare radio romania", "harta repetoare vhf uhf", "rolink frecvente", "reznex repetoare"],
    alternates: { canonical: "/radio/repetoare" },
    openGraph: {
      title: "Harta și Lista Repetoarelor Radio | Reznex",
      description: "Găsește repetoarele active și frecvențele de operare pe Reznex.",
      locale: "ro_RO",
      type: "website",
    },
  };
}

export default function RepetoareLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
