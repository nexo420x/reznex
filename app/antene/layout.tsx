import React from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";

const romanianMetadata: Metadata = {
  title: "Catalog Antene & Stații Radio România | Reznex Community",
  description:
    "Catalog comunitar de antene directive Yagi, dipoli HF, piloni radioamatori și antene satelit din România și din lume. Vezi specificații, frecvențe de operare și amplasare.",
  keywords: [
    "antene radioamatori",
    "statii radio romania",
    "antene yagi vhf uhf",
    "dipol hf",
    "frecvente ancom",
    "piloni radio",
    "antene satelit qo100",
    "magnetic loop qrp",
    "radioamatorism romania",
  ],
  alternates: {
    canonical: "https://www.reznex.ro/antene",
  },
  openGraph: {
    title: "Catalog Antene & Stații Radio | Reznex Community",
    description:
      "Descoperă și publică antene radio, piloni și sisteme RF din România. Imagini, specificații tehnice și locații.",
    url: "https://www.reznex.ro/antene",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Catalog Antene & Stații Radio | Reznex",
    description:
      "Publică și explorează antenele radio din comunitatea makerilor și radioamatorilor din România.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await cookies()).get("NEXT_LOCALE")?.value;
  if (locale !== "en") return romanianMetadata;

  return {
    ...romanianMetadata,
    title: "Antennas & Radio Stations in Romania | Reznex Community",
    description: "Explore and share Yagi antennas, HF dipoles, amateur radio masts, and satellite antennas. Browse technical specs, operating frequencies, and locations.",
    keywords: ["amateur radio antennas", "radio stations Romania", "Yagi antennas", "HF dipole", "ANCOM frequencies", "radio masts", "QO-100 satellite antennas", "magnetic loop QRP"],
    openGraph: {
      ...romanianMetadata.openGraph,
      title: "Antennas & Radio Stations | Reznex Community",
      description: "Explore and share radio antennas, masts, and RF systems with the Reznex maker and amateur radio community.",
      locale: "en_US",
    },
    twitter: {
      ...romanianMetadata.twitter,
      title: "Antennas & Radio Stations | Reznex",
      description: "Explore and share radio antennas with the Reznex maker and amateur radio community.",
    },
  };
}

export default function AnteneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans antialiased dark:bg-zinc-900 dark:text-zinc-100">
      {children}
    </div>
  );
}
