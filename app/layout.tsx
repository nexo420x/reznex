import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import CookieBanner from "../components/CookieBanner";
import AuthAuditListener from "@/components/AuthAuditListener";
import { Analytics } from "@vercel/analytics/react";
import AnalyticsTracker from "@/src/components/AnalyticsTracker"; 
import { GoogleAnalytics } from '@next/third-parties/google'; // Import oficial
import RezAIWidget from "@/components/RezAIWidget";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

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
          {/* ANALYTICS SUPABASE (TIMP REAL) */}
          <AnalyticsTracker />

          {/* AUDIT AUTH (LOG-URI/SCHIMBĂRI) */}
          <AuthAuditListener />

          {children}
          
          {/* ANALYTICS OFICIAL VERCEL */}
          <Analytics />
          
          {/* BANNER COOKIE */}
          <CookieBanner />

          {/* REZAI WIDGET FLOTANT */}
          <RezAIWidget />
        </AuthProvider>

        {/* GOOGLE ANALYTICS (G-LJSVHQP016) */}
        <GoogleAnalytics gaId="G-LJSVHQP016" />
      </body>
    </html>
  );
}