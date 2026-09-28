import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Cum funcționează Wi-Fi-ul & Routerul?",
  description: "Înțelege ce este o adresă IP, adresa MAC și de ce semnalul Wi-Fi reprezintă undele radio invizibile ale rețelei tale. Ghid explicat simplu pe Reznex.",
  keywords: ["ce este adresa ip", "cum functioneaza routerul", "ce este mac address", "semnal wifi unde radio", "fundamente retele reznex"],
  alternates: { canonical: "/cybersecurity/wifi-router" },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/cybersecurity/wifi-router", romanianMetadata);
}


export default function WifiRouterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}