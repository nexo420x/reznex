import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Atacul DDoS: Cum se doboară un site web?",
  description: "Află ce este un atac Denial of Service (DDoS), cum funcționează rețelele de boți (Botnets) și cum blochează acestea serverele. Explicații pe Reznex.",
  keywords: ["ce este atac ddos", "ce este un botnet", "cum se prabuseste un site", "vulnerabilitate ddos", "invata cibernetica reznex"],
  alternates: { canonical: "/cybersecurity/ddos" },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/cybersecurity/ddos", romanianMetadata);
}


export default function DdosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}