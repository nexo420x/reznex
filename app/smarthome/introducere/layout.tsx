import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Introducere în Smart Home | Ce este o Casă Inteligentă | Reznex",
  description: "Află elementele de bază ale unei case inteligente. Înțelege cum funcționează automatizările, protocoalele de comunicare și de unde să începi.",
  keywords: ["ce este smart home", "introducere casa inteligenta", "ghid incepatori smart home", "automatizari pas cu pas"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}