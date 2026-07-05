import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Autentificare | Reznex",
  description: "Conectează-te în contul tău Reznex pentru a accesa platforma.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}