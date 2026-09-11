import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flipper Zero în Securitatea RFID & NFC",
  description:
    "Cum se utilizează Flipper Zero ca unealtă de audit hardware pentru citirea, emularea și analiza semnalelor radio 125kHz și 13.56MHz.",
  openGraph: {
    title: "Flipper Zero RFID & NFC | Reznex",
    description: "Audit hardware și emulare de cartele cu Flipper Zero în scop educațional.",
    url: "https://reznex.ro/rfid/flipper-zero-rfid",
  },
};

export default function FlipperZeroRfidLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}