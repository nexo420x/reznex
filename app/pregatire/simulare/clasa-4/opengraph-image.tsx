import { OG_SIZE, renderReznexOgCard } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Simulare Examen ANCOM Clasa a IV-a | Reznex";

export default function OpenGraphImage() {
  return renderReznexOgCard({
    badge: "ANCOM · Clasa IV",
    title: "Simulare Examen Radioamator Clasa a IV-a",
    subtitle:
      "Testează-ți cunoștințele în condiții reale: 40 de întrebări, cronometru de 45 minute, salvare automată și explicații tehnice.",
    meta: ["40 întrebări", "45 minute", "24 Reguli + 16 Radiotehnică"],
  });
}
