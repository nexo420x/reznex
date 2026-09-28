import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Introducere în Smart Home | Ce este o Casă Inteligentă | Reznex",
  description: "Află elementele de bază ale unei case inteligente. Înțelege cum funcționează automatizările, protocoalele de comunicare și de unde să începi.",
  keywords: ["ce este smart home", "introducere casa inteligenta", "ghid incepatori smart home", "automatizari pas cu pas"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/introducere", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}