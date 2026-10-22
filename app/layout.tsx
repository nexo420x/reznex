import type { Metadata, Viewport } from "next";
import { FOUNDER_ID, REZNEX_ORGANIZATION_ID } from "@/lib/founder-identity";
import { cookies, headers } from 'next/headers';
import { PWAProvider } from "@/context/PWAContext";
import { AppPreferencesProvider } from "@/context/AppPreferencesContext";
import AppChrome from "@/components/pwa/AppChrome";
import "./workshop.css";
import { Inter } from "next/font/google";
import "./globals.css";
import "./halloween.css";
import { HalloweenProvider } from "@/components/seasonal/Halloween";
import { AuthProvider } from "@/context/AuthContext";
import CookieBanner from "../components/CookieBanner";
import ConsentAnalytics from "@/components/ConsentAnalytics";
import AuthAuditListener from "@/components/AuthAuditListener";
import RezAIWidget from "@/components/RezAIWidget";
import { ToastProvider } from "@/context/ToastContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import CommandPalette from "@/components/CommandPalette";
import RezAISelectionExplainer from "@/components/RezAISelectionExplainer";
import { DynamicIslandProvider } from "@/context/DynamicIslandContext";
import ReznexDynamicIsland from "@/components/ReznexDynamicIsland";
import { LocaleProvider } from "@/context/LocaleContext";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f7f7f5" };
const romanianMetadata: Metadata = {
  icons: {
    apple: "/icons/apple-180.png",
    icon: { url: "/logo-circle.png", type: "image/png" },
    shortcut: "/logo-circle.png",
  },
  metadataBase: new URL("https://www.reznex.ro"),
  title: {
    default: "Reznex | Comunitatea Makerilor & Electroniștilor din România",
    template: "%s | Reznex",
  },
  description: "Platformă educațională și comunitate pentru pasionații de electronică, Arduino, ESP32, Raspberry Pi, cybersecurity, radioamatorism și proiecte DIY.",
  keywords: [
    "electronica romania",
    "proiecte arduino",
    "tutoriale esp32",
    "cybersecurity romania",
    "radioamatorism ancom",
    "grile ancom",
    "proiecte diy",
    "microcontrollere",
    "automatizari",
    "makeri romania",
  ],
  authors: [{ name: "Reznex" }],
  creator: "Reznex",
  publisher: "Reznex",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.reznex.ro",
    languages: {
      ro: "https://www.reznex.ro",
      "x-default": "https://www.reznex.ro",
    },
  },
  openGraph: {
    title: "Reznex | Comunitatea Makerilor & Electroniștilor din România",
    description: "Lecții de electronică, cybersecurity, pregătire ANCOM, calculatoare radio și proiecte hardware open source.",
    url: "https://www.reznex.ro",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reznex | Comunitatea Makerilor din România",
    description: "Platformă dedicată electronicii, programării microcontrollere-lor și securității cibernetice.",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Reznex",
    statusBarStyle: "black-translucent",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await cookies()).get("NEXT_LOCALE")?.value;
  if (locale !== "en") return romanianMetadata;

  return {
    ...romanianMetadata,
    title: {
      default: "Reznex | Romania's Maker & Electronics Community",
      template: "%s | Reznex",
    },
    description: "A learning platform and community for electronics, Arduino, ESP32, Raspberry Pi, cybersecurity, amateur radio, and DIY hardware projects.",
    keywords: ["electronics projects", "Arduino projects", "ESP32 tutorials", "cybersecurity", "amateur radio", "hardware projects", "makers community", "DIY electronics"],
    openGraph: {
      ...romanianMetadata.openGraph,
      title: "Reznex | Romania's Maker & Electronics Community",
      description: "Learn electronics, explore cybersecurity, prepare for amateur radio exams, use RF tools, and share hardware projects.",
      locale: "en_US",
    },
    twitter: {
      ...romanianMetadata.twitter,
      title: "Reznex | Romania's Maker Community",
      description: "A community for electronics, embedded programming, cybersecurity, amateur radio, and DIY hardware.",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get('x-nonce') || undefined;
  const localeCookie = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = localeCookie === 'en' ? 'en' : 'ro';
  const seasonalDate = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Bucharest", month: "2-digit", day: "2-digit" }).format(new Date());
  const [seasonalDay, seasonalMonth] = seasonalDate.split("/").map(Number);
  const halloweenSeason = seasonalMonth === 10 && seasonalDay >= 14;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Reznex",
      "url": "https://www.reznex.ro",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.reznex.ro/dictionar?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": REZNEX_ORGANIZATION_ID,
      "founder": { "@id": FOUNDER_ID },
      "name": "Reznex",
      "url": "https://www.reznex.ro",
      "logo": "https://www.reznex.ro/logo-circle.png",
      "sameAs": [],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "SiteNavigationElement",
          "position": 1,
          "name": "Lecții Electronică",
          "description": "Lecții despre rezistoare, tranzistoare, senzori și microcontrollere",
          "url": "https://www.reznex.ro/learn",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 2,
          "name": "Cybersecurity",
          "description": "Ghiduri și lecții despre securitate cibernetică și fortificare",
          "url": "https://www.reznex.ro/cybersecurity",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 3,
          "name": "Radioamatorism & ANCOM",
          "description": "Pregătire examene ANCOM, grile și calculatoare antene",
          "url": "https://www.reznex.ro/radio",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 4,
          "name": "Articole & Ghiduri",
          "description": "Articole tehnice și noutăți din electronică",
          "url": "https://www.reznex.ro/articole",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 5,
          "name": "Portofoliu Tehnic",
          "description": "Generare și verificare portofoliu tehnic securizat",
          "url": "https://www.reznex.ro/portofoliu",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 6,
          "name": "Resurse & Pinouts",
          "description": "Pinout-uri componente, dicționar tehnic și comparatoare",
          "url": "https://www.reznex.ro/resurse",
        },
      ],
    },
  ];

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored;
                  try { stored = localStorage.getItem('reznex_theme'); } catch (e) {}
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var isDark = stored === 'dark' || (stored !== 'light' && prefersDark);
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <LocaleProvider initialLocale={locale}>
          <ThemeProvider>
            <HalloweenProvider season={halloweenSeason}>
            <AuthProvider>
              <ToastProvider>
                <FavoritesProvider>
                  <DynamicIslandProvider>
                  <PWAProvider>
                  <AppPreferencesProvider>
                  <AppChrome />
                  {/* REZNEX DYNAMIC ISLAND WIDGET */}
                  <ReznexDynamicIsland />


                  {/* QUICK COMMAND PALETTE (Cmd+K / Ctrl+K) */}
                  <CommandPalette />

                  {/* ANALYTICS SUPABASE (TIMP REAL) */}
                  <ConsentAnalytics nonce={nonce} />

                  {/* AUDIT AUTH (LOG-URI/SCHIMBĂRI) */}
                  <AuthAuditListener />

                  {children}


                  {/* BANNER COOKIE */}
                  <CookieBanner />

                  {/* REZAI WIDGET FLOTANT */}
                  <RezAIWidget />

                  {/* REZAI SELECTION EXPLAINER (EXPLICĂ CU REZAI LA SELECȚIE TEXT) */}
                  <RezAISelectionExplainer />
                  </AppPreferencesProvider>
                  </PWAProvider>
                  </DynamicIslandProvider>
                </FavoritesProvider>
              </ToastProvider>
            </AuthProvider>
            </HalloweenProvider>
          </ThemeProvider>
        </LocaleProvider>

      </body>
    </html>
  );
}
