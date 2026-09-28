import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Contact | Reznex",
  description: "Vrei să colaborezi cu noi sau ai propuneri pentru comunitate? Trimite-ne un mesaj și hai să dezvoltăm împreună scena de hardware și DIY din România.",
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/contact", romanianMetadata);
}


export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}