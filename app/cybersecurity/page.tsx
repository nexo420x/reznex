"use client";

import React from "react";
import Link from "next/link";
import { Wifi, ShieldAlert, Cpu, ShieldCheck, Code2 } from "lucide-react";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import BookmarkButton from "@/components/BookmarkButton";
import LessonCatalog from "@/components/LessonCatalog";
import { NEW_CYBERSECURITY_LESSONS } from "@/data/cybersecurity-new-lessons";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white";

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  category: "retele" | "atacuri" | "hardware" | "securitate" | "software";
  categoryLabel: string;
  analogy: string;
  unlockedSkill: string;
  durationMinutes: number;
  difficulty: string;
  isNew?: boolean;
}

export const LESSONS_DATA: Lesson[] = [
  {
    id: "1",
    slug: "wifi-router",
    title: "Cum funcționează Wi-Fi-ul & Routerul?",
    category: "retele",
    categoryLabel: "Fundamente Rețele",
    analogy: "Routerul este ca un polițist de circulație care împarte scrisori numerotate (IP-uri) fiecărui telefon din casă.",
    unlockedSkill: "Înțelegi ce este o adresă IP, un MAC și de ce semnalul Wi-Fi sunt doar unde radio invizibile.",
    durationMinutes: 5,
    difficulty: "Ușor",
  },
  {
    id: "2",
    slug: "dns-http",
    title: "Ce se întâmplă când scrii 'google.com'?",
    category: "retele",
    categoryLabel: "Fundamente Rețele",
    analogy: "DNS-ul este 'Agenda Telefonică' a internetului: traduce numele site-ului în numere IP.",
    unlockedSkill: "Înțelegi cum funcționează DNS, HTTP vs HTTPS și de ce lacătul din browser îți protejează parolele.",
    durationMinutes: 6,
    difficulty: "Ușor",
  },
  {
    id: "3",
    slug: "mitm",
    title: "Atacul Man-in-the-Middle (MITM)",
    category: "atacuri",
    categoryLabel: "Atacuri Explicate",
    analogy: "Un poștaș răufăcător care deschide plicul tău, citește scrisoarea, o modifică și o trimite mai departe.",
    unlockedSkill: "Înțelegi de ce Wi-Fi-ul gratuit din cafenele este periculos și cum un ESP32 îți poate intercepta traficul.",
    durationMinutes: 7,
    difficulty: "Mediu",
  },
  {
    id: "4",
    slug: "phishing",
    title: "Phishing: Arta de a Păcăli Oamenii",
    category: "atacuri",
    categoryLabel: "Atacuri Explicate",
    analogy: "O momeală perfectă: un site identic cu cel al băncii care te roagă să-ți bagi parola.",
    unlockedSkill: "Află cum recunoști în 3 secunde un link fals și cum hackerii exploatează atenția oamenilor.",
    durationMinutes: 5,
    difficulty: "Ușor",
  },
  {
    id: "5",
    slug: "ddos",
    title: "Atacul DDoS: Cum dobori un Site",
    category: "atacuri",
    categoryLabel: "Atacuri Explicate",
    analogy: "10.000 de oameni care intră deodată într-un magazin mic doar ca să întrebe cât e ceasul.",
    unlockedSkill: "Înțelegi cum funcționează rețelele de boți (Botnets) și cum mici dispozitive pot bloca servere uriașe.",
    durationMinutes: 6,
    difficulty: "Mediu",
  },
  {
    id: "6",
    slug: "deauth",
    title: "ESP32 & Atacul de Deautentificare Wi-Fi",
    category: "hardware",
    categoryLabel: "Hardware & Gadgeturi",
    analogy: "O micro-piscă electronică de 20 lei care strigă în aer: 'Toată lumea să se deconecteze!'",
    unlockedSkill: "Înțelegi vulnerabilitatea de bază a protocolului Wi-Fi și de ce ESP32 este unealta perfectă de învățat.",
    durationMinutes: 8,
    difficulty: "Mediu",
  },
  {
    id: "7",
    slug: "badusb",
    title: "USB-ul 'Troian': Rubber Ducky & BadUSB",
    category: "hardware",
    categoryLabel: "Hardware & Gadgeturi",
    analogy: "Un stick USB care minte calculatorul că este o tastatură hiper-rapidă și scrie comenzi singur.",
    unlockedSkill: "Înțelegi de ce nu trebuie să bagi niciodată în laptop un stick găsit pe stradă.",
    durationMinutes: 6,
    difficulty: "Ușor",
  },
  {
    id: "8",
    slug: "radio-signal",
    title: "Semnale Radio: Garaje & Porți Automate",
    category: "hardware",
    categoryLabel: "Hardware & Gadgeturi",
    analogy: "Telecomanda de garaj strigă un cod secret prin aer pe care orice receptor îl poate auzi.",
    unlockedSkill: "Înțelegi diferența dintre codurile fixe și cele saritoare (Rolling Code) la mașini și garaje.",
    durationMinutes: 7,
    difficulty: "Avansat",
  },
  {
    id: "9",
    slug: "ghid-fortificare",
    title: "Ghid de Fortificare: Protejează-ți Casa",
    category: "securitate",
    categoryLabel: "Protecție Practică",
    analogy: "Schimbarea yalei: cum elimini parolele implicite și blochezi accesul neautorizat.",
    unlockedSkill: "Înveți 5 pași simpli prin care îți faci rețeaua de acasă imposibil de spart.",
    durationMinutes: 6,
    difficulty: "Ușor",
  },
];

const LESSONS_EN: Record<string, { title: string; category: string; analogy: string; skill: string }> = {
  "wifi-router": { title: "How Do Wi-Fi and Routers Work?", category: "Network Basics", analogy: "A router is like a traffic officer, directing numbered letters (IP addresses) to every phone in your home.", skill: "You'll learn what IP and MAC addresses are, and why Wi-Fi signals are simply invisible radio waves." },
  "dns-http": { title: "What Happens When You Type “google.com”?", category: "Network Basics", analogy: "DNS is the internet's phone book: it turns a website name into an IP address.", skill: "You'll learn how DNS works, how HTTP differs from HTTPS, and how the padlock in your browser helps protect your passwords." },
  mitm: { title: "The Man-in-the-Middle (MITM) Attack", category: "Attacks, Explained", analogy: "Imagine a sneaky mail carrier opening your envelope, reading the letter, changing it, and sending it on.", skill: "You'll learn why public café Wi-Fi can be risky and how an ESP32 can be used to intercept traffic." },
  phishing: { title: "Phishing: How Scammers Trick People", category: "Attacks, Explained", analogy: "A convincing fake: a website that looks just like your bank and asks you to enter your password.", skill: "Learn to spot a fake link in seconds and understand how scammers exploit people's attention." },
  ddos: { title: "The DDoS Attack: How a Website Gets Flooded", category: "Attacks, Explained", analogy: "Picture 10,000 people entering a small shop at once just to ask what time it is.", skill: "You'll learn how botnets work and how small devices can overwhelm even large servers." },
  deauth: { title: "ESP32 and Wi-Fi Deauthentication Attacks", category: "Hardware & Gadgets", analogy: "A tiny $20 electronic megaphone shouting through the air: “Everyone, disconnect!”", skill: "You'll learn about a basic weakness in Wi-Fi and why the ESP32 is a useful tool for studying it." },
  badusb: { title: "The “Trojan” USB: Rubber Ducky and BadUSB", category: "Hardware & Gadgets", analogy: "A USB drive that pretends to be a super-fast keyboard and types commands on its own.", skill: "You'll learn why you should never plug an unknown USB drive into your laptop." },
  "radio-signal": { title: "Radio Signals: Garage Doors and Remote Controls", category: "Hardware & Gadgets", analogy: "A garage remote broadcasts a secret code through the air that nearby receivers can hear.", skill: "You'll learn the difference between fixed codes and rolling codes used by cars and garage doors." },
  "ghid-fortificare": { title: "A Practical Hardening Guide: Protect Your Home", category: "Practical Protection", analogy: "Like changing the locks: remove default passwords and block unwanted access.", skill: "Learn five simple steps to make your home network much harder to break into." },
};

export default function LearnPage() {
  const t = useTranslations();
  const { locale } = useLocale();
  const isEnglish = locale === "en";

  const icons = { retele: Wifi, atacuri: ShieldAlert, hardware: Cpu, securitate: ShieldCheck, software: Code2 };
  const localizedLessons = [
    ...LESSONS_DATA.map((lesson) => {
    const icon = icons[lesson.category];
    const english = LESSONS_EN[lesson.slug];
    if (!isEnglish || !english) return { ...lesson, icon };
    return {
      ...lesson,
      icon,
      title: english.title,
      categoryLabel: english.category,
      analogy: english.analogy,
      unlockedSkill: english.skill,
      difficulty: (lesson.difficulty === "Ușor" ? "Beginner" : lesson.difficulty === "Mediu" ? "Intermediate" : "Advanced") as string,
    };
    }),
    ...NEW_CYBERSECURITY_LESSONS.map((lesson) => ({
      ...lesson,
      title: isEnglish ? lesson.titleEn : lesson.title,
      categoryLabel: isEnglish ? lesson.categoryLabelEn : lesson.categoryLabel,
      analogy: isEnglish ? lesson.analogyEn : lesson.analogy,
      unlockedSkill: isEnglish ? lesson.unlockedSkillEn : lesson.unlockedSkill,
      difficulty: isEnglish ? lesson.difficultyEn : lesson.difficulty,
      icon: icons[lesson.category],
      isNew: true,
    })),
  ];

  const tabs = [
    { id: "all", label: isEnglish ? "All lessons" : "Toate lecțiile" },
    { id: "retele", label: isEnglish ? "How networks work" : "Cum funcționează rețelele" },
    { id: "atacuri", label: isEnglish ? "Types of attacks" : "Tipuri de atacuri" },
    { id: "hardware", label: "Hardware & ESP32" },
    { id: "software", label: t("cyber.software", "Securitate software") },
    { id: "securitate", label: isEnglish ? "How to stay safe" : "Cum te protejezi" },
  ];

  const laws = isEnglish
    ? [
        { title: "Criminal Code Art. 360 — Illegal access", text: "Unauthorized access to a computer system is punishable by 3 months to 3 years in prison or a fine." },
        { title: "Criminal Code Art. 361 — Illegal interception", text: "Unauthorized interception of a data transmission (for example, a Wi-Fi MITM attack) is punishable by 1 to 5 years in prison." },
        { title: "Criminal Code Art. 362 — Data interference", text: "Unauthorized alteration, deletion, or blocking of data is punishable by 1 to 5 years in prison." },
        { title: "Criminal Code Art. 363 — System disruption", text: "Seriously disrupting a system’s operation (for example, through DDoS or deauthentication attacks) is punishable by 2 to 7 years in prison." },
      ]
    : [
        { title: "Art. 360 Cod Penal – Accesul ilegal", text: "Accesul fără drept la un sistem informatic se pedepsește cu închisoare de la 3 luni la 3 ani sau cu amendă." },
        { title: "Art. 361 Cod Penal – Interceptarea ilegală", text: "Interceptarea neautorizată a unei transmisii de date (ex: atacuri MITM pe Wi-Fi) se pedepsește cu închisoare de la 1 la 5 ani." },
        { title: "Art. 362 Cod Penal – Alterarea datelor", text: "Modificarea, ștergerea sau blocarea accesului la date fără drept se pedepsește cu închisoare de la 1 la 5 ani." },
        { title: "Art. 363 Cod Penal – Perturbarea sistemelor", text: "Fapta de a perturba grav funcționarea unui sistem (ex: atacuri DDoS sau Deauth) se pedepsește cu închisoare de la 2 la 7 ani." },
      ];

  return <LessonCatalog
    basePath="/cybersecurity"
    title={t("cyber.title", "Atacuri & Rețele.")}
    titleAccent={t("cyber.titleAccent", "Explicate pe românește.")}
    description={t("cyber.description", "Vezi cum se sparg rețelele în lumea reală și ce legătură are un cip de 20 lei cu securitatea ta.")}
    searchPlaceholder={t("cyber.search", "Caută o lecție (ex: Wi-Fi, Phishing, ESP32)")}
    newLessonNotice={{
      eyebrow: t("cyber.newLessons.eyebrow", "NOU · CYBERSECURITY REZNEX"),
      title: t("cyber.newLessons.title", "7 lecții noi, mult mai aprofundate"),
      description: t("cyber.newLessons.description", "Un traseu extins de securitate cibernetică, cu scenarii reale, exerciții practice și teste de verificare."),
      href: "#new-lessons",
      action: t("cyber.newLessons.action", "Vezi lecțiile noi"),
    }}
    lessons={localizedLessons} tabs={tabs}
    noticeTitle={t("cyber.legalTitle", "Avertisment Legal & Scop Educațional")}
    noticeBody={<>
                  {isEnglish ? <>All information, hardware concepts (ESP32, BadUSB), and technical demonstrations on <strong className="font-semibold text-amber-950 dark:text-amber-200">Reznex</strong> are provided for <strong className="font-semibold text-amber-950 dark:text-amber-200">strictly educational and preventive purposes</strong>. Reznex does not encourage or support illegal use of this material. Testing or attacking networks and devices without the owner’s prior written permission is a serious offence.</> : <>Toate informațiile, conceptele hardware (ESP32, BadUSB) și demonstrațiile tehnice prezentate pe platforma <strong className="font-semibold text-amber-950 dark:text-amber-200">Reznex</strong> au un scop <strong className="font-semibold text-amber-950 dark:text-amber-200">strict educațional și preventiv</strong>. Reznex nu încurajează, nu susține și nu își asumă răspunderea pentru utilizarea acestor noțiuni în scopuri ilegale. Testarea sau atacarea rețelelor și echipamentelor fără acordul prealabil și scris al proprietarului constituie infracțiune gravă.</>}
                </>}
    noticeFooter={<>
                  {isEnglish ? "By accessing and reading these materials, you agree to the " : "Prin accesarea și parcurgerea acestor materiale, confirmi că ești de acord cu "}
                  <Link href="/terms" className={`rounded-sm font-semibold underline decoration-amber-900/30 underline-offset-4 transition-colors hover:decoration-amber-950 ${FOCUS}`}>
                    {isEnglish ? "Reznex Terms and Conditions" : "Termenii și Condițiile Reznex"}
                  </Link>.
                </>}
    rulesTitle={isEnglish ? "Romanian Legal Framework (Criminal Code)" : "Cadrul legal din România (Codul Penal)"}
    rulesDescription={<>
              {isEnglish ? <>Unauthorized hacking can lead to criminal liability under <strong className="font-semibold text-white">Law No. 161/2003</strong> and the <strong className="font-semibold text-white">Romanian Criminal Code</strong> (Title VII — Computer-related offences):</> : <>Practicarea hacking-ului neautorizat atrage răspunderea penală conform <strong className="font-semibold text-white">Legii nr. 161/2003</strong> și <strong className="font-semibold text-white">Codului Penal Român</strong> (Titlul VII - Infracțiuni informatice):</>}
            </>}
    rules={laws.map(law => ({ title: law.title, desc: law.text }))}
    rulesFooter={<>
      {isEnglish ? "Reznex promotes defensive security only. By using the platform, you fully agree to the " : "Reznex promovează exclusiv securitatea defensivă. Prin accesarea platformei, accepți integral "}
      <Link href="/terms" className="rounded-sm font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        {t("catalog.terms", "Termenii și Condițiile Reznex")}
      </Link>.
      <span className="mt-4 block">
        <BookmarkButton variant="badge" item={{ id: "cybersecurity-hub", title: isEnglish ? "Cybersecurity & Hacking Guides" : "Ghiduri Cybersecurity & Hackers", category: "Cybersecurity", url: "/cybersecurity" }} />
      </span>
    </>}
    renderLessonAction={lesson => <BookmarkButton variant="icon" item={{ id: `cyber-${lesson.slug}`, title: lesson.title, category: "Cybersecurity", url: `/cybersecurity/${lesson.slug}` }} />}
  />;
}
