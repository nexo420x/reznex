import { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-metadata";

const romanianMetadata: Metadata = {
  title: "Despre Reznex | Comunitatea Makerilor",
  description: "Află mai multe despre misiunea Reznex. Construim cel mai mare ecosistem din România dedicat ingineriei, electronicii aplicate și proiectelor cu microcontrolere.",
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/despre", romanianMetadata);
}


export default function DespreLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}