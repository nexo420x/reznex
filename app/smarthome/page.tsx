"use client";

import React from "react";
import Link from "next/link";
import { Home, Wifi, Lightbulb, Zap, Activity, ShieldCheck, KeyRound, Thermometer, Mic, Cpu } from "lucide-react";
import { useLocale, useTranslations } from "@/context/LocaleContext";
import LessonCatalog from "@/components/LessonCatalog";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white";

export interface SmartHomeLesson {
  id: string;
  slug: string;
  title: string;
  category: "baza" | "confort" | "siguranta" | "eficienta" | "avansati";
  categoryLabel: string;
  analogy: string;
  unlockedSkill: string;
  durationMinutes: number;
  difficulty: "Începător" | "Intermediar" | "Avansat";
  icon: React.ElementType;
}

export const SMARTHOME_LESSONS: SmartHomeLesson[] = [
  {
    id: "1",
    slug: "introducere",
    title: "Ce înseamnă cu adevărat o casă inteligentă?",
    category: "baza",
    categoryLabel: "Concepte De Bază",
    analogy: "O casă clasică așteaptă să apeși pe întrerupător. O casă inteligentă știe deja că ai intrat în cameră.",
    unlockedSkill: "Înțelegi diferența dintre control din aplicație și automatizări autonome reale.",
    durationMinutes: 5,
    difficulty: "Începător",
    icon: Home,
  },
  {
    id: "2",
    slug: "wifi-zigbee",
    title: "Wi-Fi, Zigbee sau Matter: Cum alegi?",
    category: "baza",
    categoryLabel: "Concepte De Bază",
    analogy: "Wi-Fi-ul este ca o autostradă aglomerată, în timp ce Zigbee este o rețea de piste speciale pentru biciclete.",
    unlockedSkill: "Află ce protocol să alegi pentru ca senzori să nu îți blocheze rețeaua de internet din casă.",
    durationMinutes: 6,
    difficulty: "Începător",
    icon: Wifi,
  },
  {
    id: "3",
    slug: "iluminat-inteligent",
    title: "Becuri, Benzi LED și Întrerupătoare Smart",
    category: "confort",
    categoryLabel: "Confort & Ambianță",
    analogy: "O întrerupere inteligentă oferă creier becului tău vechi, în timp ce un bec smart își schimbă culoarea.",
    unlockedSkill: "Înveți când să schimbi becul și când să schimbi întrerupătorul din perete.",
    durationMinutes: 7,
    difficulty: "Începător",
    icon: Lightbulb,
  },
  {
    id: "4",
    slug: "prize-si-aparate-clasice",
    title: "Transformă aparatele vechi în echipamente Smart",
    category: "confort",
    categoryLabel: "Confort & Ambianță",
    analogy: "Priza inteligentă este un portar electronic care oprește sau pornește curentul când îi ceri tu.",
    unlockedSkill: "Automatizezi espressoarele, radiatoarele sau purificatoarele clasice fără să le înlocuiești.",
    durationMinutes: 5,
    difficulty: "Începător",
    icon: Zap,
  },
  {
    id: "5",
    slug: "senzori-de-miscare",
    title: "Casa care știe când ești în cameră",
    category: "confort",
    categoryLabel: "Confort & Ambianță",
    analogy: "Senzorul PIR vede când te miști, iar senzorul de prezență îți simțește chiar și respirația când stai nemișcat.",
    unlockedSkill: "Setezi lumini automate care se sting doar după ce ai părăsit cu adevărat încăperea.",
    durationMinutes: 6,
    difficulty: "Intermediar",
    icon: Activity,
  },
  {
    id: "6",
    slug: "siguranta",
    title: "Senzori anti-inundație, gaz și fum",
    category: "siguranta",
    categoryLabel: "Siguranță & Protecție",
    analogy: "Un detectiv invizibil care oprește apa de la magistrală înainte ca picătura să strice parchetul.",
    unlockedSkill: "Creezi un sistem automat de protecție la scurgeri de apă și scapări de gaz cu notificări push.",
    durationMinutes: 8,
    difficulty: "Intermediar",
    icon: ShieldCheck,
  },
  {
    id: "7",
    slug: "securitate-smart-home",
    title: "Senzori de ușă, Clanțe Smart și Camere",
    category: "siguranta",
    categoryLabel: "Siguranță & Protecție",
    analogy: "Paznicul virtual care încuie ușa automat când pleci și te anunță dacă un geam a rămas deschis.",
    unlockedSkill: "Setezi modul 'Plecat de Acasă' și controlezi accesul în locuință direct de pe telefon.",
    durationMinutes: 7,
    difficulty: "Intermediar",
    icon: KeyRound,
  },
  {
    id: "8",
    slug: "termostate-si-climatizare",
    title: "Termostate Inteligente & Facturi Mai Mici",
    category: "eficienta",
    categoryLabel: "Eficiență Energetică",
    analogy: "Un pilot automat pentru centrală care reduce căldura când nu ești acasă și o oprește când aerisești.",
    unlockedSkill: "Reduci consumul la gaz și energie electrică fără să renunți la confortul termic.",
    durationMinutes: 7,
    difficulty: "Intermediar",
    icon: Thermometer,
  },
  {
    id: "9",
    slug: "asistenti-vocali-si-rutine",
    title: "Control prin Voce cu Alexa, Google & Siri",
    category: "confort",
    categoryLabel: "Confort & Ambianță",
    analogy: "O singură frază precum 'Noapte Bună' stinge toate luminile și încuie ușile simultan.",
    unlockedSkill: "Creezi scenarii complexe bazate pe comenzi vocale sau pe locația telefonului tău (Geofencing).",
    durationMinutes: 5,
    difficulty: "Începător",
    icon: Mic,
  },
  {
    id: "10",
    slug: "ecosisteme-si-hub-uri",
    title: "Home Assistant: Control Local Fără Cloud",
    category: "avansati",
    categoryLabel: "Nivel Avansat",
    analogy: "Centrala ta privată de comandă care funcționează perfect chiar dacă pică tot internetul din cartier.",
    unlockedSkill: "Descoperi ecosistemul open-source care unește toate brandurile într-o singură interfață privată.",
    durationMinutes: 9,
    difficulty: "Avansat",
    icon: Cpu,
  },
];

export default function SmartHomePages() {
  const t = useTranslations();
  const { locale } = useLocale();
  const en = locale === "en";
  const tr = (ro: string, english: string) => (en ? english : ro);

  const lessonEnglish: Record<string, { title: string; categoryLabel: string; analogy: string; unlockedSkill: string; difficulty: string }> = {
    introducere: { title: "What does a smart home really mean?", categoryLabel: "Core concepts", analogy: "A traditional home waits for you to flip a switch. A smart home already knows you’ve entered the room.", unlockedSkill: "Understand the difference between app control and truly autonomous automations.", difficulty: "Beginner" },
    "wifi-zigbee": { title: "Wi-Fi, Zigbee, or Matter: which should you choose?", categoryLabel: "Core concepts", analogy: "Wi-Fi is like a busy highway, while Zigbee is a network of dedicated bike lanes.", unlockedSkill: "Choose a protocol that lets you add sensors without clogging your home network.", difficulty: "Beginner" },
    "iluminat-inteligent": { title: "Smart bulbs, LED strips, and switches", categoryLabel: "Comfort & ambience", analogy: "A smart switch gives your old bulb a brain; a smart bulb can change its own colour.", unlockedSkill: "Know when to replace the bulb and when to replace the wall switch.", difficulty: "Beginner" },
    "prize-si-aparate-clasice": { title: "Make old appliances smart", categoryLabel: "Comfort & ambience", analogy: "A smart plug is an electronic gatekeeper that switches power on or off when you ask.", unlockedSkill: "Automate coffee machines, heaters, or air purifiers without replacing them.", difficulty: "Beginner" },
    "senzori-de-miscare": { title: "A home that knows when you’re in the room", categoryLabel: "Comfort & ambience", analogy: "A PIR sensor spots movement, while a presence sensor can detect you even when you sit still.", unlockedSkill: "Set up lights that turn off only after you’ve really left the room.", difficulty: "Intermediate" },
    siguranta: { title: "Water, gas, and smoke sensors", categoryLabel: "Safety & security", analogy: "An invisible watchdog can shut off the water before a leak ruins the floor.", unlockedSkill: "Build an automatic system that detects water or gas leaks and sends alerts.", difficulty: "Intermediate" },
    "securitate-smart-home": { title: "Door sensors, smart locks, and cameras", categoryLabel: "Safety & security", analogy: "A virtual guard can lock the door when you leave and alert you if a window is open.", unlockedSkill: "Set up an Away mode and manage access to your home from your phone.", difficulty: "Intermediate" },
    "termostate-si-climatizare": { title: "Smart thermostats and lower energy bills", categoryLabel: "Energy efficiency", analogy: "An autopilot for your heating: it turns the heat down when you leave and pauses it while you air out the room.", unlockedSkill: "Cut gas and electricity use without giving up thermal comfort.", difficulty: "Intermediate" },
    "asistenti-vocali-si-rutine": { title: "Voice control with Alexa, Google, and Siri", categoryLabel: "Comfort & ambience", analogy: "One phrase like “Good night” can turn off every light and lock the doors at once.", unlockedSkill: "Create routines triggered by voice commands or your phone’s location.", difficulty: "Beginner" },
    "ecosisteme-si-hub-uri": { title: "Home Assistant: local control without the cloud", categoryLabel: "Advanced", analogy: "Your private control centre keeps working even if the neighbourhood internet goes down.", unlockedSkill: "Explore the open-source platform that brings different brands together in one private interface.", difficulty: "Advanced" },
  };
  const localizedLessons = SMARTHOME_LESSONS.map((lesson) =>
    en ? ({ ...lesson, ...lessonEnglish[lesson.slug] } as SmartHomeLesson) : lesson
  );

  const tabs = [
    { id: "all", label: t("smart.all", "Toate ghidurile") },
    { id: "baza", label: t("smart.basics", "Noțiuni de bază") },
    { id: "confort", label: t("smart.comfort", "Confort & iluminat") },
    { id: "siguranta", label: t("smart.safety", "Siguranță & senzori") },
    { id: "eficienta", label: t("smart.efficiency", "Eficiență & facturi") },
    { id: "avansati", label: t("smart.assistant", "Home Assistant") },
  ];

  const tips = [
    {
      title: tr("Siguranța electrică înainte de toate", "Electrical safety comes first"),
      desc: tr(
        "Oprește întotdeauna siguranța generală când umbli la prize sau întrerupătoare. Folosește un creion de tensiune pentru verificare.",
        "Always switch off the circuit breaker before working on outlets or switches. Use a voltage tester to confirm the power is off."
      ),
    },
    {
      title: tr("Verifică nulul (N) la întrerupătoare", "Check for a neutral wire"),
      desc: tr(
        'Multe întrerupătoare smart au nevoie de firul de nul. Verifică doza înainte de a cumpăra echipamentul sau alege varianta "No Neutral".',
        "Many smart switches need a neutral wire. Check the wall box before buying, or choose a model designed to work without one."
      ),
    },
    {
      title: tr("Nu suprasolicita prizele smart", "Don’t overload smart plugs"),
      desc: tr(
        "Verifică puterea maximă suportată (ex: 10A sau 16A). Nu conecta consumatori uriași (aeroterme mari, aparate de sudură) pe prize slabe.",
        "Check the rated current (for example, 10 A or 16 A). Don’t connect high-power appliances to a plug that isn’t rated for them."
      ),
    },
    {
      title: tr("Păstrează controlul manual", "Keep manual control available"),
      desc: tr(
        "O automatizare bună trebuie să funcționeze și manual. Dacă pică internetul sau bateria senzorului, lumina trebuie să poată fi aprinsă și din perete.",
        "A good automation should still let you control things manually. If the internet or a sensor battery fails, you should still be able to turn the light on at the wall."
      ),
    },
  ];

  return <LessonCatalog
    basePath="/smarthome"
    title={t("smart.title", "Automatizări casnice.")}
    titleAccent={t("smart.titleAccent", "Explicate pe înțelesul oricui.")}
    description={t("smart.description", "Află cum îți faci casa mai confortabilă, mai sigură și mai economică, pas cu pas, fără termeni complicați.")}
    searchPlaceholder={t("smart.search", "Caută: Zigbee, senzori, becuri, termostat")}
    lessons={localizedLessons} tabs={tabs}
    noticeTitle={t("smart.safetyTitle", "Avertisment de siguranță și mod de lucru")}
    noticeBody={<>
                    {tr("Toate tutorialele, ghidurile și recomandările hardware oferite pe platforma ", "All tutorials, guides, and hardware recommendations on ")}
                    <strong className="font-semibold text-amber-950 dark:text-amber-200">Reznex</strong>
                    {tr(" au un caracter ", " are for ")}
                    <strong className="font-semibold text-amber-950 dark:text-amber-200">{tr("pur informativ și educațional", "informational and educational purposes only")}</strong>
                    {tr(
                      ". Lucrul cu tensiunea electrică (230V) sau modificarea instalațiilor de gaz și apă implică riscuri. Reznex nu își asumă răspunderea pentru eventuale daune materiale, defecțiuni ale echipamentelor sau accidente cauzate de montarea incorectă a dispozitivelor. Opriți întotdeauna alimentarea de la tabloul electric și consultați un specialist autorizat pentru intervenții pe rețeaua electrică.",
                      ". Working with mains voltage (230 V) or modifying gas or water systems can be dangerous. Reznex isn’t responsible for property damage, equipment failures, or accidents caused by incorrect installation. Always switch off power at the breaker and hire a qualified professional for work on your electrical system."
                    )}
                  </>}
    noticeFooter={<>
                    {tr("Prin utilizarea acestor resurse, ești de acord cu ", "By using these resources, you agree to the ")}
                    <Link
                      href="/terms"
                      className={`rounded-sm font-semibold underline decoration-amber-900/30 underline-offset-4 transition-colors hover:decoration-amber-950 ${FOCUS}`}
                    >
                      {tr("Termenii și Condițiile Reznex", "Reznex Terms and Conditions")}
                    </Link>
                    .
                  </>}
    rulesTitle={tr("Reguli de aur la montarea dispozitivelor smart", "Smart device installation: essential safety tips")}
    rulesDescription={<>
                  {tr(
                    "Instalarea echipamentelor inteligente trebuie făcută cu atenție, ca să eviți scurtcircuitele, suprasolicitarea rețelei sau întreruperile nedorite.",
                    "Always install smart devices carefully to avoid short circuits, overloaded circuits, or unexpected outages."
                  )}
                </>}
    rules={tips}
    rulesFooter={<>
                  {tr(
                    "Reznex promovează automatizările sigure și eficiente. Citește integral ",
                    "Reznex promotes safe, efficient automation. Please read the full "
                  )}
                  <Link
                    href="/terms"
                    className="rounded-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {tr("Termenii și Condițiile Reznex", "Reznex Terms and Conditions")}
                  </Link>
                  .
                </>}
  />;
}
