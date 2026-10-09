import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/radio", {
    title: "Radioamatorism: ghiduri și instrumente | Reznex",
    description: "Descoperă ghiduri de radioamatorism, calculatoare pentru antene, repetoare și proiecte radio din comunitatea Reznex.",
  });
}

export default function RadioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
