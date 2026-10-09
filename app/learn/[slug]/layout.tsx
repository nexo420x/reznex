import { Metadata } from 'next';
import { cookies } from 'next/headers';


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const canonical = `https://www.reznex.ro/learn/${encodeURIComponent(slug)}`;
  const titlu = slug.charAt(0).toUpperCase() + slug.slice(1);
  const locale = (await cookies()).get('NEXT_LOCALE')?.value;

  if (locale === 'en') {
    const lessonNames: Record<string, string> = {
      cablaje: 'Wiring Projects',
      condensator: 'Capacitor',
      dioda: 'Diode',
      i2c: 'I2C Protocol',
      regulator: 'Voltage Regulator',
      releu: 'Relay',
      rezistor: 'Resistor',
      senzordht: 'DHT Sensor',
      tranzistor: 'Transistor',
      microcontroller: 'Microcontroller',
      esp32: 'ESP32',
      spi: 'SPI Protocol',
    };
    const lessonName = lessonNames[slug] || titlu;
    return {
      alternates: { canonical },
      title: `${lessonName} | Reznex – Learn Electronics`,
      description: `A practical guide to ${lessonName}. Learn how to use it in your electronics projects with Reznex.`,
      openGraph: {
        title: `${lessonName} | Reznex`,
        description: `A practical ${lessonName} guide for electronics enthusiasts.`,
        type: 'article',
      },
    };
  }

  return {
    alternates: { canonical },
    title: `${titlu} | Reznex - Învață Electronică`,
    description: `Ghid practic despre ${titlu}. Învață cum să îl folosești corect în proiectele tale de electronică pe Reznex.`,
    openGraph: {
      title: `${titlu} | Reznex`,
      description: `Ghid detaliat despre ${titlu} pentru pasionații de electronică.`,
      type: 'article',
    },
  };
}


export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
