import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Înregistrare | Reznex",
  description: "Creează-ți un cont gratuit pe Reznex și alătură-te comunității de makeri din România. Începe să publici proiectele tale hardware și să colaborezi cu alți pasionați.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}