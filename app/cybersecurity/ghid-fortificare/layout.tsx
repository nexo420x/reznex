import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Ghid de Fortificare: Securizează-ți Rețeaua",
  description: "Ghid practic pas cu pas: eliminarea parolelor implicite, configurarea routerului de acasă și blocarea accesului neautorizat. Învață pe Reznex.",
  keywords: ["cum securizezi routerul", "ghid securitate wifi acasa", "fortificare retea", "protectie atacuri cibernetice", "securitate reznex"],
  alternates: { canonical: "/cybersecurity/ghid-fortificare" },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/cybersecurity/ghid-fortificare", romanianMetadata);
}


export default function GhidFortificareLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}