import { OG_SIZE, renderReznexOgCard } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Hartă Repetoare Radio România | Reznex";

export default function OpenGraphImage() {
  return renderReznexOgCard({
    badge: "Hartă Live",
    title: "Hartă Repetoare Radio România",
    subtitle:
      "Explorează repetoarele VHF/UHF din România: frecvențe TX/RX, tonuri CTCSS, shift și moduri de lucru.",
    meta: ["VHF / UHF", "FM · DMR · C4FM", "Tonuri CTCSS"],
  });
}
