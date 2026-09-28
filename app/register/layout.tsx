import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Înregistrare | Reznex",
  description: "Creează-ți un cont gratuit pe Reznex și alătură-te comunității de makeri din România. Începe să publici proiectele tale hardware și să colaborezi cu alți pasionați.",
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/register", romanianMetadata);
}


export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}