import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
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

export default function AnteneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#fcfcfd] text-zinc-950 font-sans antialiased">
      {children}
    </div>
  );
}

