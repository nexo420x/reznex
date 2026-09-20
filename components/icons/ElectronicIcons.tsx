// components/icons/ElectronicIcons.tsx
import React from "react";

export interface IconProps {
  className?: string;
  size?: number;
}

// ─── 1-22. ICONIȚE EXISTENTE (ELECTRONICĂ & RADIO) ──────────────────────

export function ResistorIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M2 12h3.5l1.5-4.5 3 9 3-9 3 9 1.5-4.5H22" />
    </svg>
  );
}

export function AntennaTowerIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 2v20" />
      <path d="M7 22l5-16 5 16" />
      <path d="M9 14h6" />
      <path d="M10 10h4" />
      <path d="M11 6h2" />
      <path d="M5 6c.5-1.5 2-2.5 3.5-2.5" />
      <path d="M19 6c-.5-1.5-2-2.5-3.5-2.5" />
      <path d="M3 9c1-2.5 3.5-4 6.5-4" />
      <path d="M21 9c-1-2.5-3.5-4-6.5-4" />
    </svg>
  );
}

export function CapacitorIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} style={{ width: size, height: size }}>
      <path d="M2 12h7" />
      <path d="M15 12h7" />
      <path d="M9 5v14" />
      <path d="M15 5v14" />
    </svg>
  );
}

export function DiodeIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M2 12h6" />
      <path d="M18 12h4" />
      <polygon points="8,6 18,12 8,18" fill="currentColor" />
      <path d="M18 6v12" />
    </svg>
  );
}

export function TransistorIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h6" />
      <path d="M9 7v10" />
      <path d="M9 10l6-4" />
      <path d="M9 14l6 4" />
      <path d="M13 17.5l2.5 0.5v-2.5" />
    </svg>
  );
}

export function RelayIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="2" y="14" width="20" height="6" rx="1" />
      <path d="M6 14v-4" />
      <path d="M18 14v-4" />
      <path d="M6 6l10 4" />
      <circle cx="6" cy="6" r="1.5" fill="currentColor" />
      <circle cx="18" cy="6" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function VoltageRegulatorIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="4" y="3" width="16" height="11" rx="2" />
      <path d="M7 14v7" />
      <path d="M12 14v7" />
      <path d="M17 14v7" />
      <path d="M8 8h8" />
      <path d="M12 6v4" />
    </svg>
  );
}

export function MicrocontrollerIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="5" y="5" width="14" height="14" rx="2" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
      <circle cx="9" cy="9" r="1" fill="currentColor" />
    </svg>
  );
}

export function ESP32Icon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 6h8v3H8z" />
      <path d="M8 12h2M14 12h2M8 15h2M14 15h2M8 18h8" />
    </svg>
  );
}

export function DHTSensorIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="5" y="3" width="14" height="13" rx="2" />
      <path d="M8 16v5M12 16v5M16 16v5" />
      <path d="M8 7h8M8 10h8" />
    </svg>
  );
}

export function I2CIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M2 8h20" />
      <path d="M2 16h20" />
      <circle cx="7" cy="8" r="2" fill="currentColor" />
      <circle cx="17" cy="16" r="2" fill="currentColor" />
      <path d="M7 10v4M17 10v4" />
    </svg>
  );
}

export function SPIIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M3 6h18M3 10h18M3 14h18M3 18h18" />
      <path d="M7 4l3 4-3 4" />
      <path d="M17 12l-3 4 3 4" />
    </svg>
  );
}

export function PCBBoardIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="7" cy="7" r="1.5" fill="currentColor" />
      <circle cx="17" cy="7" r="1.5" fill="currentColor" />
      <circle cx="7" cy="17" r="1.5" fill="currentColor" />
      <circle cx="17" cy="17" r="1.5" fill="currentColor" />
      <path d="M7 7.5v5h5.5l3 3h1.5" />
    </svg>
  );
}

export function RadioAntennaIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 22V10" />
      <path d="M12 10L5 3" />
      <path d="M12 10l7-7" />
      <path d="M5 3h14" />
      <path d="M8 7h8" />
    </svg>
  );
}

export function RadioRepeaterIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 18v4M9 22h6" />
      <path d="M12 14l-4 4h8l-4-4z" />
      <path d="M12 10v4" />
      <path d="M7 8a7 7 0 0110 0" />
      <path d="M4 5a11 11 0 0116 0" />
    </svg>
  );
}

export function RTLSDRIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="7" y="8" width="14" height="8" rx="2" />
      <path d="M3 10h4v4H3z" />
      <path d="M11 12h6" />
      <path d="M14 10v4" />
    </svg>
  );
}

export function InductorIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} style={{ width: size, height: size }}>
      <path d="M2 13c1.5 0 2.5-4 2.5-6s-1-2-2.5-2" />
      <path d="M4.5 13c1.5 0 2.5-4 2.5-6s-1-2-2.5-2" />
      <path d="M9.5 13c1.5 0 2.5-4 2.5-6s-1-2-2.5-2" />
      <path d="M14.5 13c1.5 0 2.5-4 2.5-6s-1-2-2.5-2" />
      <path d="M17 13h5" />
      <path d="M2 13h2.5" />
    </svg>
  );
}

export function AntennaCalculatorIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 22V10" />
      <path d="M12 10L6 4" />
      <path d="M12 10l6-6" />
      <rect x="4" y="14" width="6" height="7" rx="1" />
      <path d="M6 16h2M6 18h2" />
    </svg>
  );
}

export function QCodeIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M3 17h18" />
      <path d="M6 17l6-6" />
      <circle cx="12" cy="11" r="2" fill="currentColor" />
      <path d="M4 6h2M9 6h5M17 6h3" />
      <circle cx="4" cy="10" r="1" fill="currentColor" />
      <circle cx="8" cy="10" r="1" fill="currentColor" />
    </svg>
  );
}

export function RadiotechnicsIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M3 12h3c2 0 2-6 4-6s2 12 4 12 2-6 4-6h3" />
    </svg>
  );
}

export function RadioLegislationIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      <path d="M10 8a3 3 0 0 1 4 0" />
      <path d="M9 11a5 5 0 0 1 6 0" />
    </svg>
  );
}

export function RFSafetyIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 2L2 22h20L12 2z" />
      <circle cx="12" cy="15" r="1" fill="currentColor" />
      <path d="M9.5 12.5a3.5 3.5 0 0 1 5 0" />
      <path d="M8 10a6 6 0 0 1 8 0" />
    </svg>
  );
}

export function AncomBadgeIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 2l7 4v6c0 5.5-3.8 10.7-7 12-3.2-1.3-7-6.5-7-12V6l7-4z" />
      <path d="M12 8v5" />
      <circle cx="12" cy="16" r="1" fill="currentColor" />
    </svg>
  );
}

// ─── 23-29. ICONIȚE NOI NOI DE NAVIGAȚIE REZNEX (PREMIUM & INGINEERESC) ────

// 23. GENERARE PORTOFOLIU (Sistem de Module / Arhitectural)
export function PortfolioGenerateIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 3v6M9 6h6" />
      <rect x="3" y="10" width="8" height="11" rx="2" />
      <rect x="13" y="10" width="8" height="11" rx="2" />
      <path d="M6 14h2M6 17h2M16 14h2M16 17h2" />
    </svg>
  );
}

// 24. VERIFICARE PORTOFOLIU (Scut Tehnologic & Verificare Bifa)
export function PortfolioVerifyIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 3l8 4v5c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V7l8-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

// 25. INVITĂ UN PRIETEN (Rețea de Noduri Ingenioasă / Share Tehnologic)
export function ShareNodesIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M8.6 10.7l6.8-4.4M8.6 13.3l6.8 4.4" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

// 26. ARTICOLE (Jurnal Tehnic / Documentație cu linii de cod)
export function TechArticlesIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M4 4h16v16H4z" rx="2" />
      <path d="M8 8h8M8 12h5M8 16h8" />
      <path d="M16 12l2 2-2 2" />
    </svg>
  );
}

// 27. DESPRE REZNEX (Compass Ingineresc & Nucleu Reznex)
export function AboutReznexIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" fill="currentColor" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    </svg>
  );
}

// 28. PARTENERI (Alianță / Conexiune Chip-to-Chip)
export function PartnersIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="2" y="6" width="8" height="12" rx="2" />
      <rect x="14" y="6" width="8" height="12" rx="2" />
      <path d="M10 10h4M10 14h4" />
      <circle cx="6" cy="12" r="1" fill="currentColor" />
      <circle cx="18" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

// 29. CONTACT (Terminal de Comunicație / Mesaj Terminal)
export function ContactTerminalIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M7 9l3 3-3 3M13 15h4" />
    </svg>
  );
}

// ─── 30-39. ICONIȚE CYBERSECURITY & HARDWARE SECURITY (PREMIUM) ─────────

// 30. DOMENIUL CYBERSECURITY (Scut Cibernetic cu Cipat-Circuit & Nod Central)
export function CybersecurityDomainIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-5.45 9-12V7l-9-5z" />
      <path d="M12 8v4" />
      <circle cx="12" cy="14.5" r="1.5" fill="currentColor" />
      <path d="M9 11h6" />
    </svg>
  );
}

// 31. LECȚIA 1: Wi-Fi & Router (Unde Radio Securizate & Router Access Point)
export function WifiRouterLessonIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="2" y="14" width="20" height="6" rx="2" />
      <path d="M6 18h.01M10 18h.01" />
      <path d="M18 14v-3" />
      <path d="M15 8a4 4 0 016 0" />
      <path d="M13 5a7 7 0 0110 0" />
    </svg>
  );
}

// 32. LECȚIA 2: DNS & HTTP/HTTPS (Resolve Nume & Lacăt SSL)
export function DnsHttpLessonIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8" />
      <path d="M11.5 3a17 17 0 000 18M12.5 3a17 17 0 010 18" />
      <rect x="14" y="13" width="7" height="5" rx="1" fill="currentColor" />
      <path d="M16 13v-2a1.5 1.5 0 013 0v2" strokeWidth="1.5" />
    </svg>
  );
}

// 33. LECȚIA 3: Atacul Man-in-the-Middle (Interceptare pachete între noduri)
export function MitmLessonIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <circle cx="4" cy="12" r="2" fill="currentColor" />
      <circle cx="20" cy="12" r="2" fill="currentColor" />
      <path d="M6 12h3M15 12h3" />
      <path d="M12 6l3 6-3 6-3-6z" fill="currentColor" />
    </svg>
  );
}

// 34. LECȚIA 4: Phishing (Cârlig de Pescuit & Plic/Momeală)
export function PhishingLessonIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M18 2v8a5 5 0 01-5 5h-1a3 3 0 01-3-3V9l3 3" />
      <rect x="2" y="5" width="10" height="7" rx="1" />
      <path d="M2 5l5 4 5-4" />
    </svg>
  );
}

// 35. LECȚIA 5: Atacul DDoS (Suprasolicitare Server din Noduri Multiple)
export function DdosLessonIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      <path d="M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );
}

// 36. LECȚIA 6: ESP32 Deauth (Chip de 20 Lei & Deconectare Radio)
export function Esp32DeauthLessonIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="3" y="6" width="10" height="12" rx="2" />
      <path d="M5 9h6M5 12h6M5 15h3" />
      <path d="M16 8a5 5 0 015 5" />
      <path d="M18 11a2 2 0 012 2" />
      <line x1="15" y1="19" x2="21" y2="13" strokeWidth="2.5" />
    </svg>
  );
}

// 37. LECȚIA 7: Rubber Ducky & BadUSB (Stick USB + Simulare Tastatură)
export function BadUsbLessonIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="7" y="8" width="10" height="12" rx="2" />
      <path d="M9 4h6v4H9z" />
      <path d="M10 2v2M14 2v2" />
      <path d="M10 12h4M12 10v4" />
      <path d="M10 16h4" />
    </svg>
  );
}

// 38. LECȚIA 8: Semnale Radio Garaje & Porți (Undă Radio RF & Cod Saritor)
export function RadioSignalLessonIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <rect x="7" y="11" width="10" height="10" rx="2" />
      <circle cx="12" cy="15" r="1" fill="currentColor" />
      <path d="M10 18h4" />
      <path d="M12 11V7" />
      <path d="M8 5a6 6 0 018 0" />
      <path d="M5 2a11 11 0 0114 0" />
    </svg>
  );
}

// 39. LECȚIA 9: Ghid Fortificare (Scut de Protecție & Cheie de Securizare)
export function FortificationGhidLessonIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <circle cx="12" cy="10" r="2" />
      <path d="M12 12v4" />
      <path d="M10 14h4" />
    </svg>
  );
}

// 40. DISCLAIMER: Interzis Obiective Strategice / Militare (Cameră Foto Tăiată & Scut)
export function StrategicDefenseProhibitedIcon({ className = "w-5 h-5", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M14.5 4h-5L8 7H5a2 2 0 00-2 2v8a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3l-1.5-3z" />
      <line x1="3" y1="3" x2="21" y2="21" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

// 41. DISCLAIMER: Antene Civile Permise (Turn RF & Bifa Verificat)
export function CivilianRadioAllowedIcon({ className = "w-5 h-5", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M12 2v14" />
      <path d="M7 16l5-12 5 12" />
      <path d="M8 12h8" />
      <path d="M9 8h6" />
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
      <path d="M22 4L12 14.01l-3-3" />
    </svg>
  );
}

// 42. DISCLAIMER: Termeni & Legislație (Document & Scut Juridic)
export function LegalTermsShieldIcon({ className = "w-5 h-5", size }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ width: size, height: size }}>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M12 18s4-2 4-5v-3.5L12 8l-4 1.5V13c0 3 4 5 4 5z" />
    </svg>
  );
  
}
export function AntennaRfIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Pilonul/Turnul central al antenei */}
      <path 
        d="M12 21V9M12 9L8 15M12 9L16 15M10 18H14" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      {/* Vârful antenei (punctul de emisie) */}
      <circle cx="12" cy="7" r="1.5" fill="currentColor" />
      
      {/* Undele RF Stânga */}
      <path 
        d="M7.5 4.5C6 6 6 8 7.5 9.5" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
      />
      <path 
        d="M4.5 2C2 4.5 2 9.5 4.5 12" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
      />

      {/* Undele RF Dreapta */}
      <path 
        d="M16.5 4.5C18 6 18 8 16.5 9.5" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
      />
      <path 
        d="M19.5 2C22 4.5 22 9.5 19.5 12" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
      />
    </svg>
  );
}

export function TerminalCliIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className} 
      style={{ width: size, height: size }}
    >
      <rect x="2" y="3" width="20" height="18" rx="4" />
      <path d="M7 9l4 3-4 3" />
      <line x1="13" y1="15" x2="17" y2="15" />
      <circle cx="6" cy="6" r="0.5" fill="currentColor" />
    </svg>
  );
}

export function ApiKeySyncIcon({ className = "w-4 h-4", size }: IconProps) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className} 
      style={{ width: size, height: size }}
    >
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="M10.7 12.3L19 4" />
      <path d="M15.5 7.5l2 2" />
      <path d="M18.5 4.5l2 2" />
      <path d="M19 14a5 5 0 0 1-5 5" />
      <polyline points="15 19 19 19 19 15" />
    </svg>
  );
}