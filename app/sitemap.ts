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
    routes.flatMap((slug) =>
      [{
        url: `${baseUrl}/${basePath}/${slug}`,
        lastModified: buildDate,
        changeFrequency,
        priority,
      }]
    );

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

  const localized = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly") =>
    [{
      url: `${baseUrl}${path}`,
      lastModified: buildDate,
      changeFrequency,
      priority,
    }]

  return [
    ...localized("", 1.0, "daily"),

    // Hub-uri & Module Principale (Conținut actualizat frecvent)
    ...localized("/learn", 0.9, "daily"),
    ...localized("/rfid", 0.9, "daily"),
    ...localized("/smarthome", 0.9, "daily"),
    ...localized("/cybersecurity", 0.9, "daily"),
    ...localized("/radio", 0.9, "daily"),
    ...localized("/antene", 0.9, "daily"),
    ...localized("/projects", 0.9, "daily"),
    ...localized("/articole", 0.9, "daily"),
    ...localized("/api-key", 0.85),
    ...localized("/terminal", 0.85),

    // Pagini comunitate & vault
    ...localized("/portofoliu", 0.8),
    ...localized("/resurse", 0.8),
    ...localized("/memes", 0.8, "daily"),
    ...localized("/verify", 0.8, "monthly"),
    ...localized("/vault", 0.8),

    // Utilitare & Referințe tehnice
    ...localized("/dictionar", 0.7),
    ...localized("/pinouts", 0.7),
    ...localized("/compare", 0.7),
    ...localized("/biblioteca", 0.7),

    // Pagini administrative & suport
    ...localized("/parteneri", 0.5, "monthly"),
    ...localized("/despre", 0.5, "monthly"),
    ...localized("/sugestii", 0.8),
    ...localized("/contact", 0.4, "monthly"),

    // Rutere dinamice pe categorii
    ...sitemapLectii,
    ...sitemapRFID,
    ...sitemapSmartHome,
    ...sitemapCybersecurity,
    ...sitemapPregatire,
    ...sitemapRadio,
  ];
}