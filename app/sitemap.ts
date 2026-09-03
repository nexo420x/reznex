import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.reznex.ro"; 
  const buildDate = new Date("2026-09-02"); 

  const lectii = [
    "cablaje", "condensator", "dioda", "esp32", "i2c", "microcontroller",
    "regulator", "releu", "rezistor", "senzordht", "spi", "tranzistor",
  ];

  const sitemapLectii = lectii.map((slug) => ({
    url: `${baseUrl}/learn/${slug}`,
    lastModified: buildDate,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const lectiiSmartHome = [
    "introducere",
    "ecosisteme-si-hub-uri",
    "wifi-zigbee",
    "iluminat-inteligent",
    "prize-si-aparate-clasice",
    "senzori-de-miscare",
    "termostate-si-climatizare",
    "asistenti-vocali-si-rutine",
    "securitate-smart-home",
    "siguranta",
  ];

  const sitemapSmartHome = lectiiSmartHome.map((slug) => ({
    url: `${baseUrl}/smarthome/${slug}`,
    lastModified: buildDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const lectiiCybersecurity = [
    "badusb", "ddos", "deauth", "dns-http", "ghid-fortificare",
    "mitm", "phishing", "radio-signal", "wifi-router",
  ];

  const sitemapCybersecurity = lectiiCybersecurity.map((slug) => ({
    url: `${baseUrl}/cybersecurity/${slug}`,
    lastModified: buildDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const paginiPregatire = [
    "cod-q", "ghid-ancom", "grile-pe-capitole", "legislatie",
    "radiotehnica", "siguranta", "simulare", "simulare/clasa-4",
  ];

  const sitemapPregatire = paginiPregatire.map((slug) => ({
    url: `${baseUrl}/pregatire/${slug}`,
    lastModified: buildDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const paginiRadio = [
    "calculator-antene", "licenta-ancom", "proiecte-esp32",
    "repetoare", "rtl-sdr",
  ];

  const sitemapRadio = paginiRadio.map((slug) => ({
    url: `${baseUrl}/radio/${slug}`,
    lastModified: buildDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    { url: `${baseUrl}`, lastModified: buildDate, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/learn`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/smarthome`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/cybersecurity`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/radio`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/articole`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/portofoliu`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/resurse`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/memes`, lastModified: buildDate, changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/dictionar`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/pinouts`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/compare`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/biblioteca`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/parteneri`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/despre`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.4 },

    ...sitemapLectii,
    ...sitemapSmartHome,
    ...sitemapCybersecurity,
    ...sitemapPregatire,
    ...sitemapRadio,
  ];
}