import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import CookieBanner from "../components/CookieBanner";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reznex",
  description: "Comunitatea makerilor din România",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body className={inter.className}>
        <AuthProvider>
          {children}
          
          {/* BANNER COOKIE CONFORM GDPR */}
          <CookieBanner />
        </AuthProvider>
      </body>
    </html>
  );
}