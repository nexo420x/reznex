import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contul Meu | Reznex",
  description: "Gestionează setările contului tău, profilul și securitatea datelor.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}