"use client";

import React from "react";
import Link from "next/link";
import { Radio, CreditCard, Smartphone, Lock } from "lucide-react";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import LessonCatalog from "@/components/LessonCatalog";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white";

export interface RfidLesson {
  id: string;
  slug: string;
  title: string;
  category: "fundamente" | "clonare" | "nfc" | "securitate";
  categoryLabel: string;
  analogy: string;
  unlockedSkill: string;
  durationMinutes: number;
  difficulty: "Ușor" | "Mediu" | "Avansat";
}

export const RFID_LESSONS_DATA: RfidLesson[] = [
  {
    id: "1",
    slug: "introducere-rfid-nfc",
    title: "Ce este RFID vs. NFC?",
    category: "fundamente",
    categoryLabel: "Fundamente Radio",
    analogy: "RFID este ca un difuzor care strigă un cod, în timp ce NFC este o șoaptă secretă doar când ești lipit de receptor.",
    unlockedSkill: "Înțelegi frecvențele (125kHz vs 13.56MHz) și de ce cardul de interfon funcționează diferit de cel bancar.",
    durationMinutes: 5,
    difficulty: "Ușor",
  },
  {
    id: "2",
    slug: "cum-functioneaza-tagurile",
    title: "Cum funcționează o cartelă fără baterie?",
    category: "fundamente",
    categoryLabel: "Fundamente Radio",
    analogy: "O cartelă este un micro-sistem pasiv alimentat prin inducție magnetică – cititorul îi dă curent din aer.",
    unlockedSkill: "Descoperi antenele liniare, cipul intern și modul în care se transmit datele prin modulație de sarcină.",
    durationMinutes: 6,
    difficulty: "Ușor",
  },
  {
    id: "3",
    slug: "clonare-interfon-125khz",
    title: "Anatomia Clonării: Cartelele de Interfon (125kHz)",
    category: "clonare",
    categoryLabel: "Clonare & Atacuri",
    analogy: "Ca o cheie din plastilină: cipul EM4100 își strigă ID-ul necriptat oricui ascultă.",
    unlockedSkill: "Înveți cum funcționează cititoarele portabile, tagurile retransmisibile T5577 și de ce 125kHz nu oferă securitate.",
    durationMinutes: 7,
    difficulty: "Mediu",
  },
  {
    id: "4",
    slug: "mifare-classic-vulnerabilitati",
    title: "Mifare Classic & Atacul Nested/DarkSide",
    category: "clonare",
    categoryLabel: "Clonare & Atacuri",
    analogy: "Un seif cu un cifru vechi unde poți ghici combinația ascultând ticăitul mecanismului.",
    unlockedSkill: "Descoperi cum se sparg cheile Crypto1 utilizând vulnerabilitățile din RNG și autentificarea Mifare Classic.",
    durationMinutes: 8,
    difficulty: "Avansat",
  },
  {
    id: "5",
    slug: "flipper-zero-rfid",
    title: "Flipper Zero & Hardware-ul RFID Portabil",
    category: "clonare",
    categoryLabel: "Clonare & Atacuri",
    analogy: "Un briceag elvețian digital capabil să citească, să emuleze și să scrie semnale de înaltă și joasă frecvență.",
    unlockedSkill: "Înțelegi modul de emulare RFID/NFC, salvarea dump-urilor de date și capturarea de date din zbor.",
    durationMinutes: 6,
    difficulty: "Mediu",
  },
  {
    id: "6",
    slug: "nfc-plati-telefon",
    title: "Securitatea NFC la Plățile cu Telefonul",
    category: "nfc",
    categoryLabel: "Protocol NFC",
    analogy: "Google/Apple Pay creează o cartelă bancară unică de unică folosință (token) pentru fiecare atingere.",
    unlockedSkill: "Află cum funcționează Tokenizarea, Elementul Securizat (SE) și de ce nimeni nu îți poate fura banii doar trecând pe lângă tine.",
    durationMinutes: 5,
    difficulty: "Ușor",
  },
  {
    id: "7",
    slug: "relay-attack-automotive",
    title: "Atacul Relay pe Mașini Keyless Go",
    category: "securitate",
    categoryLabel: "Protecție Practică",
    analogy: "Doi hoți folosesc două stații radio ca să prelungească vocea cheii tale din casă până la mașina din parcare.",
    unlockedSkill: "Înțelegi atacurile de tip amplificare de semnal și de ce funcționează husele Faraday.",
    durationMinutes: 7,
    difficulty: "Mediu",
  },
  {
    id: "8",
    slug: "desfire-ultralight-securitate",
    title: "Mifare DESFire: Securitatea Modernă",
    category: "securitate",
    categoryLabel: "Protecție Practică",
    analogy: "O cartelă cu un microprocesor complet ce folosește criptare AES-128 – imposibil de duplicat simplu.",
    unlockedSkill: "Înveți diferența dintre cipuri ieftine necriptate și cipurile cu criptare hardware de nivel bancar.",
    durationMinutes: 6,
    difficulty: "Avansat",
  },
  {
    id: "9",
    slug: "ghid-protectie-rfid",
    title: "Cum îți protejezi Cardurile și Accesul",
    category: "securitate",
    categoryLabel: "Protecție Practică",
    analogy: "Schimbarea pachetului de cartele: blocarea citirilor neautorizate prin scuturi fizice și cripte moderne.",
    unlockedSkill: "5 metode practice pentru a bloca skimming-ul RFID și pentru a trece la control acces securizat.",
    durationMinutes: 5,
    difficulty: "Ușor",
  },
];

export default function RfidLearnPage() {
  const t = useTranslations();
  const { locale } = useLocale(); const en = locale === "en";
  const lessonEnglish: Record<string, { title: string; categoryLabel: string; analogy: string; unlockedSkill: string; difficulty: string }> = {
    "introducere-rfid-nfc": { title: "RFID vs. NFC: what’s the difference?", categoryLabel: "Radio fundamentals", analogy: "RFID is like a loudspeaker broadcasting a code; NFC is a quiet whisper that works only at close range.", unlockedSkill: "Understand 125 kHz vs. 13.56 MHz, and why an access fob works differently from a bank card.", difficulty: "Beginner" },
    "cum-functioneaza-tagurile": { title: "How does a battery-free card work?", categoryLabel: "Radio fundamentals", analogy: "A card is a passive micro-system powered by magnetic induction: the reader sends it energy through the air.", unlockedSkill: "Learn about the antenna, chip, and how load modulation carries data.", difficulty: "Beginner" },
    "clonare-interfon-125khz": { title: "How 125 kHz access fobs can be copied", categoryLabel: "Cloning & attacks", analogy: "Like a key made of modelling clay: an EM4100 chip broadcasts its unencrypted ID to anyone listening.", unlockedSkill: "Learn how portable readers and T5577 tags work, and why 125 kHz systems offer little security.", difficulty: "Intermediate" },
    "mifare-classic-vulnerabilitati": { title: "MIFARE Classic and the Nested/DarkSide attacks", categoryLabel: "Cloning & attacks", analogy: "A safe with an old combination lock whose code can be guessed by listening to its mechanism.", unlockedSkill: "See how weaknesses in the RNG and authentication can expose Crypto1 keys.", difficulty: "Advanced" },
    "flipper-zero-rfid": { title: "Flipper Zero and portable RFID hardware", categoryLabel: "Cloning & attacks", analogy: "A digital Swiss Army knife that can read, emulate, and write low- and high-frequency signals.", unlockedSkill: "Understand RFID/NFC emulation, saving data dumps, and capturing signals in real time.", difficulty: "Intermediate" },
    "nfc-plati-telefon": { title: "NFC security in phone payments", categoryLabel: "NFC protocol", analogy: "Google Pay and Apple Pay use a one-time token instead of sharing your actual card number at every tap.", unlockedSkill: "Learn about tokenization and the Secure Element, and why a passer-by can’t simply steal your money.", difficulty: "Beginner" },
    "relay-attack-automotive": { title: "Relay attacks on keyless cars", categoryLabel: "Practical protection", analogy: "Two attackers use radio relays to extend the signal from your key inside the house to the car outside.", unlockedSkill: "Understand relay attacks and why a Faraday pouch can help protect your key.", difficulty: "Intermediate" },
    "desfire-ultralight-securitate": { title: "MIFARE DESFire: modern card security", categoryLabel: "Practical protection", analogy: "A card with a full microprocessor and AES-128 encryption—far harder to duplicate than a basic tag.", unlockedSkill: "Compare unencrypted low-cost chips with cards using bank-grade hardware encryption.", difficulty: "Advanced" },
    "ghid-protectie-rfid": { title: "Protect your cards and access credentials", categoryLabel: "Practical protection", analogy: "Protecting a set of keys means blocking unauthorized reads and replacing weak credentials with secure ones.", unlockedSkill: "Explore five practical ways to reduce RFID skimming risk and improve access security.", difficulty: "Beginner" },
  };
  const icons = { fundamente: Radio, clonare: CreditCard, nfc: Smartphone, securitate: Lock };
  const localizedLessons = RFID_LESSONS_DATA.map(lesson => ({ ...lesson, ...(en ? lessonEnglish[lesson.slug] : {}), icon: icons[lesson.category] }));
  const tabs = [
    { id: "all", label: t("rfid.all", "Toate lecțiile") },
    { id: "fundamente", label: t("rfid.fundamentals", "Fundamente RFID") },
    { id: "clonare", label: t("rfid.cloning", "Clonare & Vulnerabilități") },
    { id: "nfc", label: t("rfid.nfc", "Protocol & Tehnologie NFC") },
    { id: "securitate", label: t("rfid.protection", "Protecție & Securizare") },
  ];
  const rules = [
    { title: en ? "Article 360 – Unlawful access to a system" : "Art. 360 Cod Penal – Accesul ilegal la un sistem", desc: en ? "Entering a secured area or access-control system using duplicated RFID data without authorization." : "Pătrunderea într-un spațiu securizat sau sistem de control acces prin facilitarea de date RFID duplicate fără drept." },
    { title: en ? "Article 238 – Trespass" : "Art. 238 Cod Penal – Violarea sediului / spațiului privat", desc: en ? "Unauthorized entry into private or administrative premises by bypassing barriers or intercom systems." : "Pătrunderea neautorizată în spații private sau administrative prin fraudarea sistemelor de bariere ori interfoane." },
    { title: en ? "Article 249 – Computer fraud" : "Art. 249 Cod Penal – Frauda informatică", desc: en ? "Altering or using NFC/RFID identification data without authorization to obtain financial gain." : "Alterarea sau utilizarea neautorizată a datelor de identificare (NFC/RFID) pentru obținerea de beneficii materiale." },
    { title: en ? "Article 365 – Illegal devices" : "Art. 365 Cod Penal – Operațiuni cu dispozitive ilegale", desc: en ? "Making, importing, or possessing equipment designed specifically to forge or copy access credentials." : "Producerea, importul sau deținerea de echipamente create special pentru falsificarea sau clonarea mijloacelor de acces." },
  ];
  return <LessonCatalog
    basePath="/rfid"
    title={t("rfid.title", "RFID, NFC & Clonare.")}
    titleAccent={<>{t("catalog.explained", "Explicate")} {t("rfid.titleAccent", "pe românește.")}</>}
    description={t("rfid.description", "Vezi cum funcționează undele radio pasive, cum se sparg cartelele de interfon și ce securitate au plățile cu telefonul.")}
    searchPlaceholder={t("rfid.search", "Caută: NFC, interfon, Flipper Zero, Mifare")}
    lessons={localizedLessons} tabs={tabs}
    noticeTitle={t("rfid.legalTitle", "Avertisment Legal & Scop Educațional")}
    noticeBody={<>
                {en ? <>All information, hardware tools (Proxmark, Flipper Zero, T5577), and RFID/NFC procedures on <strong>Reznex</strong> are for <strong>education, research, and defensive auditing only</strong>. Reznex does not encourage or support unauthorized cloning or access to buildings and systems. Copying someone else’s access card without written permission may be a crime.</> : <>Toate informațiile, uneltele hardware (Proxmark, Flipper Zero, T5577) și procedurile RFID/NFC prezentate pe platforma <strong>Reznex</strong> au un scop <strong>strict educațional, de cercetare și audit defensiv</strong>. Reznex nu încurajează, nu susține și nu își asumă răspunderea pentru clonarea neautorizată sau accesul nepermis în clădiri și sisteme. Duplicarea cartelelor terților fără acord scris constituie infracțiune.</>}
              </>}
    noticeFooter={<>
                <span>{en ? "By accessing and reading these materials, you confirm that you agree to the " : "Prin accesarea și parcurgerea acestor materiale, confirmi că ești de acord cu "}</span>
                <Link 
                  href="/terms" 
                  className={`rounded-sm font-semibold underline decoration-amber-900/30 underline-offset-4 transition-colors hover:decoration-amber-950 ${FOCUS}`}
                >
                  {en ? "Reznex Terms and Conditions" : "Termenii și Condițiile Reznex"}
                </Link>.
              </>}
    rulesTitle={en ? "Romanian law on access control and NFC" : "Cadrul Legal privind Controlul Accesului și NFC în România"}
    rulesDescription={<>
              {en ? <>Using RFID/NFC emulation devices or unlawfully copying electronic keys may lead to criminal liability under the <strong>Romanian Criminal Code</strong> and related property and cybercrime laws:</> : <>Utilizarea dispozitivelor de emulare RFID/NFC sau clonarea neautorizată a cheilor electronice atrage răspunderea penală conform <strong>Codului Penal Român</strong> și legislației conexe privind proprietatea și securitatea informatică:</>}
            </>}
    rules={rules}
    rulesFooter={<>
      {en ? "Reznex supports defensive auditing and hardware security only. By using the platform, you agree to the full " : "Reznex promovează exclusiv auditul defensiv și securitatea hardware. Prin accesarea platformei, accepți integral "}
      <Link href="/terms" className="rounded-sm font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        {t("catalog.terms", "Termenii și Condițiile Reznex")}
      </Link>.
    </>}
  />;
}
