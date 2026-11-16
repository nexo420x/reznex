import type { MetadataRoute } from "next";
import { publicContentSitemap, SITEMAP_ORIGIN } from "@/lib/sitemap-content";
import { NEW_CYBERSECURITY_LESSONS } from "@/data/cybersecurity-new-lessons";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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
    "calculator-antene", "licenta-ancom", "proiecte-esp32", "propagare",
    "repetoare", "rtl-sdr",
  ];

  const lectiiPropagareRadio = [
    "undele-radio-pe-inteles", "benzi-hf-vhf-uhf", "cum-ajunge-semnalu-la-receptor",
    "propagare-vhf-uhf", "ionosfera-si-hf", "antene-polarizare-si-directivitate",
    "cablu-pierderi-si-swr", "db-si-bugetul-legaturii", "propagari-speciale-vhf-uhf",
    "planificarea-unei-legaturi-radio", "squelch-ctcss-dcs",
    "cum-functioneaza-un-repetor", "receptie-zgomot-si-sensibilitate",
    "diagnosticarea-unei-legaturi-slabe", "termeni-esentiali-de-radio",
  ];

  const paths = [
    "",
    "/learn",
    "/rfid",
    "/smarthome",
    "/cybersecurity",
    "/radio",
    "/antene",
    "/projects",
    "/projects/wip",
    "/articole",
    "/terminal",
    "/portofoliu",
    "/resurse",
    "/memes",
    "/vault",
    "/dictionar",
    "/pinouts",
    "/compare",
    "/biblioteca",
    "/parteneri",
    "/media",
    "/despre",
    "/sugestii",
    "/contact",
    "/privacy",
    "/terms",
    ...lectii.map((slug) => `/learn/${slug}`),
    ...lectiiRFID.map((slug) => `/rfid/${slug}`),
    ...lectiiSmartHome.map((slug) => `/smarthome/${slug}`),
    ...lectiiCybersecurity.map((slug) => `/cybersecurity/${slug}`),
    ...NEW_CYBERSECURITY_LESSONS.map(({ slug }) => `/cybersecurity/${slug}`),
    ...paginiPregatire.map((slug) => `/pregatire/${slug}`),
    ...paginiRadio.map((slug) => `/radio/${slug}`),
    ...lectiiPropagareRadio.map((slug) => `/radio/propagare/${slug}`),
  ];
  const entries = [
    ...paths.map((path) => ({ url: `${SITEMAP_ORIGIN}${path}` })),
    ...await publicContentSitemap(),
  ];
  const unique = [...new Map(entries.map((entry) => [entry.url, entry])).values()];
  if (unique.length > 50000) throw new Error("Sitemap exceeds the 50,000 URL limit");
  return unique;
}
