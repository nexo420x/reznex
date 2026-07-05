import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termeni și Condiții | Reznex",
  description: "Regulile oficiale și condițiile de utilizare a platformei Reznex. Află care sunt drepturile și obligațiile tale ca membru al comunității de makeri.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}