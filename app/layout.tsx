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
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Reznex",
      "url": "https://www.reznex.ro",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "SiteNavigationElement",
          "position": 1,
          "name": "Învățare & Lecții",
          "description": "Lecții de electronică, microcontrollere și proiecte DIY",
          "url": "https://www.reznex.ro/learn",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 2,
          "name": "Proiecte Hardware",
          "description": "Proiecte reale, scheme electrice și cod sursă open source",
          "url": "https://www.reznex.ro/projects",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 3,
          "name": "Radioamatorism & ANCOM",
          "description": "Calculatoare de antene, repetoare și pregătire pentru licență",
          "url": "https://www.reznex.ro/radio",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 4,
          "name": "Articole & Știri",
          "description": "Articole tehnice și ghiduri de optimizare",
          "url": "https://www.reznex.ro/articole",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 5,
          "name": "Portofoliu Tehnic",
          "description": "Generare și verificare portofoliu tehnic PDF securizat",
          "url": "https://www.reznex.ro/portofoliu",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 6,
          "name": "Despre Reznex",
          "description": "Despre comunitatea makerilor și radioamatorilor din România",
          "url": "https://www.reznex.ro/despre",
        },
      ],
    },
  ];

  return (
    <html lang="ro">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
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