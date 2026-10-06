import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";
import WipShell from "@/components/wip/WipShell";

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/projects/wip", {
    title: "Proiecte în lucru | Reznex",
    description: "Documentează proiectele tale în lucru și împărtășește progresul cu membrii Reznex.",
    robots: { index: false, follow: false },
  });
}
export default function Layout({ children }: { children: React.ReactNode }) { return <WipShell>{children}</WipShell>; }
