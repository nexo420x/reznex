import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Despre Reznex | Comunitatea Makerilor",
  description: "Află mai multe despre misiunea Reznex. Construim cel mai mare ecosistem din România dedicat ingineriei, electronicii aplicate și proiectelor cu microcontrolere.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function DespreLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}