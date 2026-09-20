import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.reznex.ro";
  const buildDate = new Date("2026-09-02");

  const createSitemapEntries = (
    routes: string[],
    basePath: string,
    priority = 0.8,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly"
  ) =>
    routes.map((slug) => ({
      url: `${baseUrl}/${basePath}/${slug}`,
      lastModified: buildDate,
      changeFrequency,
      priority,
    }));

  const lectii = [
    "cablaje", "condensator", "dioda", "esp32", "i2c", "microcontroller",
    "regulator", "releu", "rezistor", "senzordht", "spi", "tranzistor",
  ];

  const lectiiRFID = [
    "introducere-rfid-nfc",
    "cum-functioneaza-tagurile",
    "clonare-interfon-125khz",
    "mifare-classic-vulnerabilitati",
    "desfire-ultralight-securitate",
    "flipper-zero-rfid",
    "nfc-plati-telefon",
    "relay-attack-automotive",
    "ghid-protectie-rfid",
  ];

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

  const lectiiCybersecurity = [
    "badusb", "ddos", "deauth", "dns-http", "ghid-fortificare",
    "mitm", "phishing", "radio-signal", "wifi-router",
  ];

  const paginiPregatire = [
    "cod-q", "ghid-ancom", "grile-pe-capitole", "legislatie",
    "radiotehnica", "siguranta", "simulare", "simulare/clasa-4",
  ];

  const paginiRadio = [
    "calculator-antene", "licenta-ancom", "proiecte-esp32",
    "repetoare", "rtl-sdr",
  ];

  const sitemapLectii = createSitemapEntries(lectii, "learn", 0.7);
  const sitemapRFID = createSitemapEntries(lectiiRFID, "rfid", 0.8);
  const sitemapSmartHome = createSitemapEntries(lectiiSmartHome, "smarthome", 0.8);
  const sitemapCybersecurity = createSitemapEntries(lectiiCybersecurity, "cybersecurity", 0.8);
  const sitemapPregatire = createSitemapEntries(paginiPregatire, "pregatire", 0.8);
  const sitemapRadio = createSitemapEntries(paginiRadio, "radio", 0.8);

  return [
    { url: `${baseUrl}`, lastModified: buildDate, changeFrequency: "daily", priority: 1.0 },

    // Hub-uri & Module Principale (Conținut actualizat frecvent)
    { url: `${baseUrl}/learn`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/rfid`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/smarthome`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/cybersecurity`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/radio`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/antene`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/projects`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/articole`, lastModified: buildDate, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/api-key`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/terminal`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.85 },

    // Pagini comunitate & vault
    { url: `${baseUrl}/portofoliu`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/resurse`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/memes`, lastModified: buildDate, changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/verify`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/vault`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.8 },

    // Utilitare & Referințe tehnice
    { url: `${baseUrl}/dictionar`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/pinouts`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/compare`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/biblioteca`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.7 },

    // Pagini administrative & suport
    { url: `${baseUrl}/parteneri`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/despre`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/sugestii`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.4 },

    // Rutere dinamice pe categorii
    ...sitemapLectii,
    ...sitemapRFID,
    ...sitemapSmartHome,
    ...sitemapCybersecurity,
    ...sitemapPregatire,
    ...sitemapRadio,
  ];
}