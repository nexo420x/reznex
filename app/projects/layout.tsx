import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Proiecte Hardware și Electronice DIY | Reznex",
  description: "Proiectele comunității Reznex. Descoperă proiecte interactive, roboți, stații meteo, dispozitive IoT și automatizări create de makeri din România. Inspiră-te și încarcă-ți propriul proiect!",
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/projects", romanianMetadata);
}


export default function ProiecteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}