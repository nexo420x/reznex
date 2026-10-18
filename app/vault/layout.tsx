import React from "react";
import { localizedMetadata } from "@/lib/localized-metadata";
import type { Metadata } from "next";

const romanianMetadata: Metadata = {
  title: "Reznex Vault | Resurse Open Source, Modele 3D & Cod ESP32",
  description:
    "Descarcă gratuit resurse hardware open source: schițe de cod C++ / MicroPython pentru ESP32 și Arduino, configurații ESPHome YAML și modele 3D (.STL & OpenSCAD) pentru carcase de microcontrollere.",
  keywords: [
    "reznex vault",
    "modele 3d stl",
    "carcase esp32 3d",
    "cod esp32",
    "schițe arduino",
    "esphome yaml",
    "micropython esp32",
    "imprimare 3d electronica",
    "openscad stl",
    "senzori esp32 code",
    "resurse makeri",
    "proiecte hardware romania",
  ],
  alternates: {
    canonical: "https://www.reznex.ro/vault",
  },
  openGraph: {
    title: "Reznex Vault | Resurse Open Source, Modele 3D & Cod ESP32",
    description:
      "Bibliotecă completă de resurse open source: cod C++, MicroPython, configurații ESPHome și carcase 3D imprimabile pentru ESP32, Arduino și senzori.",
    url: "https://www.reznex.ro/vault",
    siteName: "Reznex",
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reznex Vault | Resurse Open Source pentru Makeri",
    description:
      "Schițe de cod optimizate și modele 3D de carcase gata de descărcat gratuit pe Reznex.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata("/vault", romanianMetadata);
}


export default function VaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50/70 text-zinc-900 font-sans antialiased dark:bg-zinc-900/70 dark:text-zinc-100">
      {children}
    </div>
  );
}

