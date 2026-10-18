"use client";

import { use } from 'react';
import { notFound } from 'next/navigation';
import { Inter } from "next/font/google";
import Navbar from '@/src/components/Navbar';
import Footer from '@/components/Footer';
import { useLocale } from '@/context/LocaleContext';
import DiodaPage from './lectii/Dioda';
import TranzistorPage from './lectii/Tranzistor';
import RezistorPage from './lectii/Rezistor';
import CondensatorPage from './lectii/Condensator';
import ReleuPage from './lectii/Releu';
import I2CPage from './lectii/I2C';
import RegulatorPage from './lectii/Regulator';
import SenzorPage from './lectii/SenzorDHT';
import CablajePage from './lectii/Cablaje';
import MicrocontrollerPage from './lectii/Microcontroller';
import esp32Page from './lectii/esp32';
import spiPage from './lectii/spi';

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

const COMPONENTS_MAP: Record<string, React.ComponentType> = {
  cablaje: CablajePage,
  condensator: CondensatorPage,
  dioda: DiodaPage,
  i2c: I2CPage,
  regulator: RegulatorPage,
  releu: ReleuPage,
  rezistor: RezistorPage,
  senzordht: SenzorPage,
  tranzistor: TranzistorPage,
  microcontroller: MicrocontrollerPage,
  esp32: esp32Page,
  spi: spiPage,
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function LessonRouter({ params }: PageProps) {
  const { locale } = useLocale();
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const ActiveLessonComponent = COMPONENTS_MAP[slug];

  if (!ActiveLessonComponent) notFound();

  return (
    <div
      lang={locale}
      className={`${inter.variable} min-h-screen flex flex-col bg-[#fcfcfd] dark:bg-[#09090b] text-zinc-950 dark:text-white font-sans selection:bg-[#facc15] selection:text-black relative overflow-x-hidden`}
    >
      {/* Background subtil de inginerie */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none">
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(#000 1.2px, transparent 1.2px)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#facc15]/10 blur-[140px] rounded-full pointer-events-none" />
      </div>

      <Navbar />

      <div className="flex-1 relative z-10 pt-24 sm:pt-28 pb-16">
        <ActiveLessonComponent />
      </div>

      <Footer />
    </div>
  );
}
