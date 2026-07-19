import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import CookieBanner from "../components/CookieBanner";
import AuthAuditListener from "@/components/AuthAuditListener";
import { Analytics } from "@vercel/analytics/react";
import AnalyticsTracker from "@/src/components/AnalyticsTracker"; // Importăm tracker-ul pentru Supabase Realtime

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

// Metadatele corecte, optimizate pentru comunitatea de hardware și electronică
export const metadata: Metadata = {
  title: "Reznex | Comunitatea Makerilor din România",
  description: "Locul de întâlnire pentru pasionații de electronică, Arduino, Raspberry Pi, ESP32, automatizări și proiecte DIY. Împărtășește-ți creațiile și colaborează cu alți makeri.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Reznex | Comunitatea Makerilor din România",
    description: "Locul de întâlnire pentru pasionații de electronică, Arduino, Raspberry Pi, ESP32, automatizări și proiecte DIY.",
    url: "https://www.reznex.ro",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
  },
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
          {/* ÎNREGISTREAZĂ VIZITELE ÎN TIMP REAL ÎN SUPABASE */}
          <AnalyticsTracker />

          {/* RULEAZĂ SILENȚIOS ÎN FUNDAL ȘI ÎNREGISTREAZĂ LOGĂRILE/SCHIMBĂRILE DE PAROLE */}
          <AuthAuditListener />

          {children}
          
          {/* ANALYTICS OFICIAL VERCEL */}
          <Analytics />
          
          {/* BANNER COOKIE CONFORM GDPR */}
          <CookieBanner />
        </AuthProvider>
      </body>
    </html>
  );
}