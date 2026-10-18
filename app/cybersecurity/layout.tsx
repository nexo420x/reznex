import React from "react";
import { localizedMetadata } from "@/lib/localized-metadata";
import type { Metadata } from "next";

const romanianMetadata: Metadata = {
  title: "Securitate Cibernetică & Rețele | Reznex Knowledge Base",
  description:
    "Învață fundamentele securității cibernetice, rețelistică și hardware. Ghiduri practice despre atacuri Wi-Fi, MITM, DDoS, Phishing și ESP32 explicate pe românește.",
  keywords: [
    "securitate cibernetica",
    "cybersecurity romania",
    "retele wi-fi",
    "esp32 deauth",
    "badusb",
    "phishing",
    "ddos",
    "mitm",
    "ethical hacking",
  ],
  openGraph: {
    title: "Securitate Cibernetică & Rețele | Reznex Knowledge Base",
    description:
      "Află cum funcționează atacurile cibernetice în lumea reală și cum te poți proteja eficient.",
    url: "https://reznex.ro/cybersecurity",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Securitate Cibernetică & Rețele | Reznex Knowledge Base",
    description:
      "Ghiduri practice de securitate cibernetică și hardware pe românește.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/cybersecurity", romanianMetadata);
}


export default function CybersecurityLayout({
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