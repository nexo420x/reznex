import { OG_SIZE, renderReznexOgCard } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Calculator Antene RF | Reznex";

export default function OpenGraphImage() {
  return renderReznexOgCard({
    badge: "Instrument RF",
    title: "Calculator Antene RF",
    subtitle:
      "Dimensionează instantaneu antene Dipol, Yagi, Slim Jim și J-Pole pornind de la frecvența de lucru.",
    meta: ["Dipol", "Yagi", "Slim Jim", "J-Pole"],
  });
}
