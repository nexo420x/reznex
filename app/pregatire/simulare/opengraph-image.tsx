import { OG_SIZE, renderReznexOgCard } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Simulare Examen Radioamator ANCOM | Reznex";

export default function OpenGraphImage() {
  return renderReznexOgCard({
    badge: "Examen ANCOM",
    title: "Simulator Examen Radioamator",
    subtitle:
      "Pregătire completă pentru Clasa a III-a și Clasa a IV-a cu praguri oficiale, salvare progres și explicații detaliate.",
    meta: ["Clasa III & IV", "40 întrebări", "Explicații incluse"],
  });
}
