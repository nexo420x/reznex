import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Publică un proiect | Reznex",
  description: "Împărtășește proiectul tău de electronică sau hardware cu comunitatea Reznex.",
  robots: { index: false, follow: true },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/projects/new", romanianMetadata);
}

export default function NewProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
