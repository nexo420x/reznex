import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Senzori de Siguranță Smart: Inundație, Gaz și Fum | Reznex",
  description: "Previno dezastrele casnice. Învață cum funcționează senzorii de scurgere de apă, detectoarele de gaz și electrovalvele inteligente.",
  keywords: ["senzor inundatie smart", "electrovalva gaz inteligenta", "detector fum smart home", "prevenire inundatie"],
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/smarthome/siguranta", romanianMetadata);
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}