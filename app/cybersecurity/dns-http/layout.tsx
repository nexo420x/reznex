import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ce se întâmplă când scrii google.com? DNS & HTTP",
  description: "Descoperă cum funcționează serverele DNS, diferența dintre HTTP și HTTPS și de ce lacătul din browser îți protejează parolele pe Reznex.",
  keywords: ["ce este dns", "diferenta http https", "agenda telefonica internet", "cum functioneaza domeniile web", "securitate browser reznex"],
  alternates: { canonical: "/cybersecurity/dns-http" },
};

export default function DnsHttpLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}