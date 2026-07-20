"use client";

import { use } from 'react';
import { notFound } from 'next/navigation';
import Navbar from '@/src/components/Navbar';
import DiodaPage from './lectii/Dioda';
import TranzistorPage from './lectii/Tranzistor';
import RezistorPage from './lectii/Rezistor';
import CondensatorPage from './lectii/Condensator';
import ReleuPage from './lectii/Releu';
import I2CPage from './lectii/I2C';
import RegulatorPage from './lectii/Regulator';
import SenzorPage from './lectii/SenzorDHT';
import CablajePage from './lectii/Cablaje';

// Aici facem "legătura" între textul din URL (slug) și fișierul fizic .tsx din folderul lectii/
const COMPONENTS_MAP: Record<string, React.ComponentType> = {
  dioda: DiodaPage,
  tranzistor: TranzistorPage,
  rezistenta: RezistorPage, // URL-ul va fi /learn/rezistenta
  condensator: CondensatorPage, // URL-ul va fi /learn/condensator
    releu: ReleuPage, // URL-ul va fi /learn/releu
    i2c: I2CPage, // URL-ul va fi /learn/i2c
    regulator: RegulatorPage, // URL-ul va fi /learn/regulator
    senzor: SenzorPage, // URL-ul va fi /learn/senzor
    cablaje: CablajePage, // URL-ul va fi /learn/cablaje
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function LessonRouter({ params }: PageProps) {
  // Despachetăm Promise-ul asincron conform cerințelor Next.js 15+
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const ActiveLessonComponent = COMPONENTS_MAP[slug];

  // Dacă slug-ul din URL nu există în obiectul COMPONENTS_MAP de mai sus, dă 404
  if (!ActiveLessonComponent) notFound();

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', color: '#1f2937', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <ActiveLessonComponent />
    </div>
  );
}