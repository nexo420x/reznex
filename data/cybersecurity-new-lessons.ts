export type NewCybersecurityLesson = {
  id: string;
  number: number;
  slug: string;
  title: string;
  titleEn: string;
  category: "retele" | "atacuri" | "hardware" | "securitate" | "software";
  categoryLabel: string;
  categoryLabelEn: string;
  analogy: string;
  analogyEn: string;
  unlockedSkill: string;
  unlockedSkillEn: string;
  durationMinutes: number;
  durationLabel: string;
  durationLabelEn: string;
  difficulty: string;
  difficultyEn: string;
  description: string;
  descriptionEn: string;
  keywords: string[];
};

export const NEW_CYBERSECURITY_LESSONS: NewCybersecurityLesson[] = [
  {
    id: "10", number: 1, slug: "mfa-passkeys", title: "MFA, passkeys și furtul conturilor",
    titleEn: "MFA, passkeys, and account takeovers", category: "securitate",
    categoryLabel: "Protecția conturilor", categoryLabelEn: "Account security",
    analogy: "Parola este cheia de la ușă. MFA adaugă o verificare separată, iar un passkey leagă autentificarea de site-ul legitim.",
    analogyEn: "A password is the key to the door. MFA adds a separate check, while a passkey binds sign-in to the legitimate site.",
    unlockedSkill: "Compari metodele MFA, configurezi o cale sigură de recuperare și recunoști tentativele de preluare a contului.",
    unlockedSkillEn: "Compare MFA methods, set up a safe recovery path, and spot account takeover attempts.",
    durationMinutes: 30, durationLabel: "25–35 de minute", durationLabelEn: "25–35 minutes",
    difficulty: "Începător – Intermediar", difficultyEn: "Beginner – Intermediate",
    description: "Cum îți protejezi conturile online și cum împiedici alte persoane să se conecteze în locul tău.",
    descriptionEn: "How to protect your online accounts and stop someone else from signing in as you.",
    keywords: ["MFA", "autentificare cu doi factori", "passkeys", "securitatea conturilor", "furtul conturilor", "recuperare cont", "phishing"],
  },
  {
    id: "11", number: 2, slug: "ransomware-backups", title: "Ransomware și protecția copiilor de siguranță",
    titleEn: "Ransomware and backup protection", category: "atacuri",
    categoryLabel: "Atacuri și recuperare", categoryLabelEn: "Attacks & recovery",
    analogy: "Un ransomware poate bloca originalele și poate încerca să distrugă și copiile conectate. Un backup bun trebuie să poată fi restaurat.",
    analogyEn: "Ransomware can lock your originals and try to destroy connected copies. A good backup is one you can restore.",
    unlockedSkill: "Înțelegi regula 3-2-1, diferența dintre sincronizare și backup și primii pași de răspuns la un incident.",
    unlockedSkillEn: "Understand the 3-2-1 rule, the difference between sync and backup, and the first steps in an incident.",
    durationMinutes: 35, durationLabel: "30–40 de minute", durationLabelEn: "30–40 minutes",
    difficulty: "Începător – Intermediar", difficultyEn: "Beginner – Intermediate",
    description: "Cum funcționează atacurile ransomware și cum îți pregătești datele pentru recuperare.",
    descriptionEn: "How ransomware works and how to prepare your data for recovery.",
    keywords: ["ransomware", "protecție ransomware", "backup", "copii de siguranță", "regula 3-2-1", "recuperare date", "securitatea fișierelor"],
  },
  {
    id: "12", number: 3, slug: "web-app-security", title: "Securitatea aplicațiilor web",
    titleEn: "Web application security", category: "software",
    categoryLabel: "Securitate web", categoryLabelEn: "Web security",
    analogy: "Autentificarea verifică cine ești; controlul accesului verifică dacă ai voie să vezi exact acea comandă sau acel document.",
    analogyEn: "Authentication checks who you are; access control checks whether you may view that specific order or document.",
    unlockedSkill: "Recunoști injecțiile și erorile de control al accesului și înveți cum pot fi prevenite în aplicații.",
    unlockedSkillEn: "Recognize injection and access-control flaws, and learn how applications can prevent them.",
    durationMinutes: 45, durationLabel: "40–50 de minute", durationLabelEn: "40–50 minutes",
    difficulty: "Începător – Intermediar", difficultyEn: "Beginner – Intermediate",
    description: "O introducere practică în injecții, autentificare și controlul accesului, cu exemple explicate defensiv.",
    descriptionEn: "A practical introduction to injection, authentication, and access control with defensive examples.",
    keywords: ["securitatea aplicațiilor web", "SQL injection", "injecție SQL", "controlul accesului", "IDOR", "OWASP", "autentificare web"],
  },
  {
    id: "13", number: 4, slug: "smart-home-iot", title: "Securitatea dispozitivelor Smart Home și IoT",
    titleEn: "Smart home and IoT security", category: "hardware",
    categoryLabel: "Hardware și IoT", categoryLabelEn: "Hardware & IoT",
    analogy: "Fiecare dispozitiv conectat este o ușă către rețeaua ta. Separarea rețelei limitează ce poate atinge o ușă compromisă.",
    analogyEn: "Every connected device is a door into your network. Network separation limits what a compromised door can reach.",
    unlockedSkill: "Evaluezi riscurile dispozitivelor inteligente, segmentezi rețeaua și verifici setările de confidențialitate.",
    unlockedSkillEn: "Assess smart-device risks, segment your network, and review privacy settings.",
    durationMinutes: 45, durationLabel: "40–50 de minute", durationLabelEn: "40–50 minutes",
    difficulty: "Începător – Intermediar", difficultyEn: "Beginner – Intermediate",
    description: "Camere, senzori și prize inteligente: ce merită configurat înainte să le conectezi la internet.",
    descriptionEn: "Cameras, sensors, and smart plugs: what to configure before connecting them to the internet.",
    keywords: ["securitate IoT", "securitate smart home", "securitatea camerelor inteligente", "segmentare rețea", "router", "confidențialitate dispozitive conectate"],
  },
  {
    id: "14", number: 5, slug: "password-managers", title: "Parole compromise și manageri de parole",
    titleEn: "Compromised passwords and password managers", category: "securitate",
    categoryLabel: "Protecția conturilor", categoryLabelEn: "Account security",
    analogy: "Un manager de parole este un seif digital: păstrează parole unice, iar tu trebuie să protejezi cheia principală.",
    analogyEn: "A password manager is a digital safe: it stores unique passwords, while you protect the master key.",
    unlockedSkill: "Identifici reutilizarea parolelor, alegi un manager potrivit și construiești un plan pentru conturile expuse.",
    unlockedSkillEn: "Spot password reuse, choose a suitable manager, and make a plan for exposed accounts.",
    durationMinutes: 45, durationLabel: "40–50 de minute", durationLabelEn: "40–50 minutes",
    difficulty: "Începător – Intermediar", difficultyEn: "Beginner – Intermediate",
    description: "Cum afli dacă o parolă este expusă și cum treci la parole unice fără să le memorezi pe toate.",
    descriptionEn: "How to tell if a password is exposed and move to unique passwords without memorizing them all.",
    keywords: ["manager de parole", "parole compromise", "parole unice", "credential stuffing", "breșe de date", "securitatea conturilor", "cont compromis"],
  },
  {
    id: "15", number: 6, slug: "sim-swap", title: "Atacuri SIM Swap și protecția numărului de telefon",
    titleEn: "SIM swap attacks and protecting your phone number", category: "atacuri",
    categoryLabel: "Atacuri și prevenție", categoryLabelEn: "Attacks & prevention",
    analogy: "Dacă cineva convinge operatorul să mute numărul tău pe alt SIM, mesajele și codurile SMS pot ajunge la acea persoană.",
    analogyEn: "If someone tricks your carrier into moving your number to another SIM, your texts and SMS codes may reach them.",
    unlockedSkill: "Recunoști semnele unui SIM Swap, reduci dependența de SMS și urmezi pași de răspuns dacă pierzi semnalul neașteptat.",
    unlockedSkillEn: "Recognize SIM-swap warning signs, reduce reliance on SMS, and respond if your service suddenly disappears.",
    durationMinutes: 45, durationLabel: "40–50 de minute", durationLabelEn: "40–50 minutes",
    difficulty: "Începător – Intermediar", difficultyEn: "Beginner – Intermediate",
    description: "De ce preluarea numărului poate pune în pericol conturile și ce măsuri poți lua din timp.",
    descriptionEn: "Why a hijacked phone number can put accounts at risk and what you can do ahead of time.",
    keywords: ["atac SIM swap", "protecția numărului de telefon", "securitate SIM", "autentificare SMS", "portare frauduloasă", "securitatea conturilor"],
  },
  {
    id: "16", number: 7, slug: "software-supply-chain", title: "Lanțul de aprovizionare software",
    titleEn: "Software supply chain security", category: "software",
    categoryLabel: "Securitate software", categoryLabelEn: "Software security",
    analogy: "O aplicație este construită din componente și unelte. O singură piesă compromisă poate afecta produsul final.",
    analogyEn: "An application is built from components and tools. One compromised part can affect the final product.",
    unlockedSkill: "Înțelegi riscurile dependențelor, rolul unui SBOM și cum verifici proveniența componentelor software.",
    unlockedSkillEn: "Understand dependency risks, the role of an SBOM, and how to check where software components came from.",
    durationMinutes: 50, durationLabel: "45–55 de minute", durationLabelEn: "45–55 minutes",
    difficulty: "Începător – Intermediar", difficultyEn: "Beginner – Intermediate",
    description: "Dependențe, actualizări și procese de build: securitatea unei aplicații începe înainte să o instalezi.",
    descriptionEn: "Dependencies, updates, and build pipelines: an application's security starts before you install it.",
    keywords: ["securitatea lanțului de aprovizionare software", "dependențe software", "SBOM", "securitatea actualizărilor", "CI/CD", "integritatea software", "securitate aplicații"],
  },
];
