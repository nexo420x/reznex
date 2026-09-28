import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Ce se întâmplă când scrii google.com? DNS & HTTP",
  description: "Descoperă cum funcționează serverele DNS, diferența dintre HTTP și HTTPS și de ce lacătul din browser îți protejează parolele pe Reznex.",
  keywords: ["ce este dns", "diferenta http https", "agenda telefonica internet", "cum functioneaza domeniile web", "securitate browser reznex"],
  alternates: { canonical: "/cybersecurity/dns-http" },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/cybersecurity/dns-http", romanianMetadata);
}


export default function DnsHttpLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}