import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://reznex.ro";
  const currentDate = new Date();

  const lectii = [
    "cablaje",
    "condensator",
    "dioda",
    "esp32",
    "i2c",
    "microcontroller",
    "regulator",
    "releu",
    "rezistor",
    "senzordht",
    "spi",
    "tranzistor",
  ];

  const sitemapLectii = lectii.map((slug) => ({
    url: `${baseUrl}/learn/${slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const lectiiCybersecurity = [
    "badusb",
    "ddos",
    "deauth",
    "dns-http",
    "ghid-fortificare",
    "mitm",
    "phishing",
    "radio-signal",
    "wifi-router",
  ];

  const sitemapCybersecurity = lectiiCybersecurity.map((slug) => ({
    url: `${baseUrl}/cybersecurity/${slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const paginiPregatire = [
    "cod-q",
    "ghid-ancom",
    "grile-pe-capitole",
    "legislatie",
    "radiotehnica",
    "siguranta",
    "simulare",
    "simulare/clasa-4",
  ];

  const sitemapPregatire = paginiPregatire.map((slug) => ({
    url: `${baseUrl}/pregatire/${slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const paginiRadio = [
    "calculator-antene",
    "licenta-ancom",
    "proiecte-esp32",
    "repetoare",
    "rtl-sdr",
  ];

  const sitemapRadio = paginiRadio.map((slug) => ({
    url: `${baseUrl}/radio/${slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: `${baseUrl}`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/cybersecurity`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portofoliu`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/verify`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/invite`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/learn`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/articole`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resurse`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/dictionar`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pinouts`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/biblioteca`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/despre`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/parteneri`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/register`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/termeni`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    ...sitemapLectii,
    ...sitemapCybersecurity,
    ...sitemapPregatire,
    ...sitemapRadio,
  ];
}