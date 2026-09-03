import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Senzori de Siguranță Smart: Inundație, Gaz și Fum | Reznex",
  description: "Previno dezastrele casnice. Învață cum funcționează senzorii de scurgere de apă, detectoarele de gaz și electrovalvele inteligente.",
  keywords: ["senzor inundatie smart", "electrovalva gaz inteligenta", "detector fum smart home", "prevenire inundatie"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}