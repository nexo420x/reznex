import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Reznex",
  description: "Vrei să colaborezi cu noi sau ai propuneri pentru comunitate? Trimite-ne un mesaj și hai să dezvoltăm împreună scena de hardware și DIY din România.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}