import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recuperare Parolă | Reznex",
  description: "Ai uitat parola contului tău? Introdu adresa de email pentru a primi un link securizat de resetare.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ForgotPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}