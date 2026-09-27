"use client";

import { use } from 'react';
import { notFound } from 'next/navigation';
import Navbar from '@/src/components/Navbar';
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
  // Despachetăm Promise-ul asincron conform cerințelor Next.js 15+
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const ActiveLessonComponent = COMPONENTS_MAP[slug];

  // Dacă slug-ul din URL nu există, aruncăm 404
  if (!ActiveLessonComponent) notFound();

  return (
    <div lang={locale} style={{ backgroundColor: '#ffffff', minHeight: '100vh', color: '#1f2937', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <ActiveLessonComponent />
    </div>
  );
}
