"use client";

import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/src/components/Navbar';

function Footer() {
  const footerLinks = [
    { label: "Despre", href: "/despre" },
    { label: "Proiecte", href: "/projects" },
    { label: "Resurse", href: "/resurse" },
    { label: "Contact", href: "/contact" },
    { label: "Confidențialitate", href: "/privacy" },
    { label: "Termeni", href: "/terms" },
  ];

  return (
    <footer className="py-12 px-4 sm:px-6" style={{ borderTop: "1px solid #E4E6EA" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div className="relative w-44 h-11">
            <Image src="/logo.png" alt="Reznex" fill className="object-contain" />
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2.5">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-[#9BA0A8] hover:text-[#15161A] transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-8" style={{ borderTop: "1px solid #ECEDF1" }}>
          <p className="text-xs text-[#9BA0A8]">© 2026 Reznex. Construit pentru makerii din România.</p>
        </div>
      </div>
    </footer>
  );
}

interface LectieIndex {
  slug: string;
  titlu: string;
  descriere: string;
  categorie: string;
  data: string;
  timpCitire: string;
}

const LECTII: LectieIndex[] = [
  {
    slug: "dioda",
    titlu: "Dioda – Supapa de Sens a Curentului",
    descriere: "Cea mai simplă supapă electrică dintr-un circuit. Vezi ce face, de ce apare aproape peste tot și cum o recunoști rapid pe orice placă.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min"
  },
  {
    slug: "tranzistor",
    titlu: "Tranzistorul – Robinetul Controlat Electric",
    descriere: "Piesa care a schimbat totul: un comutator minuscul, controlat electric, care stă la baza oricărui calculator. Iată cum funcționează, pe scurt.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min"
  },
  {
    slug: "rezistor",
    titlu: "Rezistența Electrică și Divizorul de Tensiune",
    descriere: "Cum controlezi câți electroni trec printr-un fir și cum folosești un divizor de tensiune ca să citești în siguranță un senzor cu pinii sensibili ai unui Arduino.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min"
  },
  {
    slug: "condensator",
    titlu: "Condensatorul – Stocarea Energiei Electrice",
    descriere: "Componenta care stochează energie și o eliberează exact când ai nevoie. Vezi rolul ei în filtrarea semnalelor și câteva utilizări practice.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "4 min"
  },
  {
    slug: "releu",
    titlu: "Releul – Puntea dintre Semnal Mic și Curent Mare",
    descriere: "Cum aprinzi un dispozitiv de 230V folosind un semnal minuscul de la Arduino, în siguranță, cu izolare galvanică între cele două lumi.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "4 min"
  },
  {
    slug: "i2c",
    titlu: "I2C – Protocolul de Comunicare Serială",
    descriere: "Protocolul care lasă mai multe module să vorbească pe același fir. Cum funcționează, de ce e atât de popular și cum îl folosești într-un proiect real.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min"
  },
  {
    slug: "regulator",
    titlu: "Regulatorul de Tensiune – Controlul Precis al Energiei",
    descriere: "Cum ții o tensiune stabilă indiferent ce se întâmplă în restul circuitului, ca să nu-ți arzi componentele sensibile.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min"
  },
  {
    slug: "senzordht",
    titlu: "Senzorul DHT – Măsurarea Temperaturii și Umidității",
    descriere: "Un ghid pe scurt despre senzorul DHT: cum citește temperatura și umiditatea și cum îl integrezi rapid într-un proiect de monitorizare.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "4 min"
  },
  {
    slug: "cablaje",
    titlu: "Cablaj și Conectivitate – Cum să Conectezi Corect Componentele",
    descriere: "Cablajul e adesea locul unde apar cele mai multe probleme. Iată cum conectezi corect componentele și cum eviți contactele proaste.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min"
  },
  {
    slug: "microcontroller",
    titlu: "Microcontrolerul – Creierul Proiectelor Tale",
    descriere: "Cum funcționează un microcontroler, de ce e esențial în proiectele DIY și cum să-l alegi pe cel potrivit pentru nevoile tale.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "6 min"
  },
  {
    slug: "esp32",
    titlu: "ESP32 – Puterea și Versatilitatea în Proiectele IoT",
    descriere: "Descoperă ESP32, un microcontroler puternic cu Wi-Fi și Bluetooth, ideal pentru proiecte IoT și aplicații inteligente.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "6 min"
  },
  {
    slug: "spi",
    titlu: "SPI – Protocolul de Comunicare Serială Rapidă",
    descriere: "Cum funcționează protocolul SPI, de ce e preferat pentru viteze mari și cum să-l implementezi în proiectele tale.",
    categorie: "Electronică",
    data: "20 iulie 2026",
    timpCitire: "5 min"
  }
];

// Culoare + iconiță dedicate fiecărei lecții, în stilul iconițelor colorate
// folosite deja pe pagina de calculatoare (bold, cu accent de culoare).
// Cheile trebuie să corespundă exact slug-ului din LECTII.
const LECTIE_STYLE: Record<string, { culoare: string; icon: React.ReactNode }> = {
  dioda: {
    culoare: "#F59E0B",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h6" />
        <path d="M9 6l8 6-8 6z" />
        <path d="M17 6v12" />
        <path d="M17 12h4" />
      </svg>
    ),
  },
  tranzistor: {
    culoare: "#3B82F6",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h4" />
        <path d="M9 9l6-3" />
        <path d="M9 15l6 3" />
        <path d="M15 6v-3" />
        <path d="M15 18v3" />
      </svg>
    ),
  },
  rezistor: {
    culoare: "#8B5CF6",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h3l2-4 3 8 3-8 3 8 2-4h3" />
      </svg>
    ),
  },
  condensator: {
    culoare: "#10B981",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h7" />
        <path d="M9 5v14" />
        <path d="M15 5v14" />
        <path d="M15 12h7" />
      </svg>
    ),
  },
  releu: {
    culoare: "#EF4444",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="10" rx="2" />
        <path d="M7 12h3" />
        <path d="M10 12l4-3" />
        <path d="M14 12h3" />
      </svg>
    ),
  },
  i2c: {
    culoare: "#6366F1",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="7" r="2.5" />
        <circle cx="18" cy="17" r="2.5" />
        <path d="M8.2 11l7.6-3.3" />
        <path d="M8.2 13l7.6 3.3" />
      </svg>
    ),
  },
  regulator: {
    culoare: "#14B8A6",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15a8 8 0 1116 0" />
        <path d="M12 15l3.5-4.5" />
        <path d="M12 15h.01" />
      </svg>
    ),
  },
  senzordht: {
    culoare: "#EC4899",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13.5V4a2 2 0 114 0v9.5a4 4 0 11-4 0z" />
      </svg>
    ),
  },
  cablaje: {
    culoare: "#64748B",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 2v4" />
        <path d="M15 2v4" />
        <path d="M7 6h10v4a5 5 0 01-10 0V6z" />
        <path d="M12 15v3" />
        <path d="M9 20h6" />
      </svg>
    ),
  },
  microcontroller: {
    culoare: "#F97316",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="12" height="12" rx="1.5" />
        <path d="M9 2v4M12 2v4M15 2v4M9 18v4M12 18v4M15 18v4M2 9h4M2 12h4M2 15h4M18 9h4M18 12h4M18 15h4" />
      </svg>
    ),
  },
  esp32: {
    culoare: "#0EA5E9",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="8" width="10" height="10" rx="1.5" />
        <path d="M6 21v-3M10 21v-3M18 9a3 3 0 010 6" />
        <path d="M18 6a6 6 0 010 12" />
      </svg>
    ),
  },
  spi: {
    culoare: "#A855F7",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h16" />
        <path d="M8 6l-2 3 2 3" />
        <path d="M16 12l2 3-2 3" />
      </svg>
    ),
  },
};

export default function LearnIndex() {
  return (
    <div className="min-h-screen bg-white text-[#1f2937] flex flex-col">
      <Navbar />

      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-8 sm:pt-16 flex-1 box-border">

        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center justify-center border border-[#e5e7eb] rounded-xl p-2 sm:p-2.5 text-[#6b7280]">
            <svg width="18" height="18" className="sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
            </svg>
          </div>
        </div>

        <div className="text-center mb-10 sm:mb-14">
          <h1 className="text-2xl sm:text-4xl font-bold text-[#111827] mb-3 tracking-tight px-2">
            Module de Învățare &amp; Ghiduri
          </h1>
          <p className="text-[#6b7280] text-sm sm:text-lg max-w-xl mx-auto leading-relaxed px-2">
            Explicații clare, pas cu pas, ca să înțelegi cu adevărat electronica din spatele proiectelor tale. Nu doar să copiezi o schemă.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-16 sm:mb-20">
          {LECTII.map((lectie) => {
            const stil = LECTIE_STYLE[lectie.slug];
            return (
              <Link
                key={lectie.slug}
                href={`/learn/${lectie.slug}`}
                className="group block no-underline text-inherit"
              >
                <div className="relative h-full bg-white border border-[#f3f4f6] rounded-2xl p-5 sm:p-7 transition-all duration-200 shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:border-[#e5e7eb]">

                  <div className="absolute right-5 top-5 sm:right-7 sm:top-7 text-[#d1d5db] opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>

                  <div className="flex items-center gap-2.5 mb-3 pr-6">
                    <span
                      className="flex-shrink-0 inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg"
                      style={{ color: stil?.culoare, backgroundColor: `${stil?.culoare}14` }}
                    >
                      {stil?.icon}
                    </span>
                    <h2 className="text-base sm:text-lg font-semibold text-[#111827] m-0 leading-snug">
                      {lectie.titlu}
                    </h2>
                  </div>

                  <p className="text-[#4b5563] text-sm sm:text-[0.95rem] leading-relaxed mb-4 sm:mb-5 pr-0 sm:pr-2">
                    {lectie.descriere}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-[#f3f4f6]">
                    <span className="text-xs font-medium text-[#6b7280] bg-[#f9fafb] px-2.5 py-1 rounded-md">
                      {lectie.categorie}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-[#9ca3af] whitespace-nowrap">
                      <span>{lectie.data}</span>
                      <span className="flex items-center gap-1">
                        <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {lectie.timpCitire}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}