export type GenderPreference = "masculin" | "feminin" | "neutru";

export type GreetingStyle =
  | "auto"
  | "casual"
  | "maker"
  | "slang"
  | "buna_dimineata"
  | "buna_ziua"
  | "buna_seara"
  | "salut"
  | "hello"
  | "hey"
  | "servus"
  | "noroc"
  | "yo";

export interface GreetingPreferences {
  gender: GenderPreference;
  style: GreetingStyle;
}

export const DEFAULT_GREETING_PREFERENCES: GreetingPreferences = {
  gender: "neutru",
  style: "auto",
};

export const STORAGE_KEY_GREETING_STYLE = "reznex_user_greeting_style";
export const STORAGE_KEY_GENDER = "reznex_user_gender";

export function resolveGreeting({
  style = "auto",
  gender = "neutru",
  hour,
  locale = "ro",
}: {
  style?: GreetingStyle;
  gender?: GenderPreference;
  hour?: number;
  locale?: string;
}): string {
  const isEn = locale === "en";
  const currentHour = typeof hour === "number" ? hour : new Date().getHours();

  switch (style) {
    case "auto":
      if (isEn) {
        if (currentHour < 12) return "Good morning";
        if (currentHour < 18) return "Good afternoon";
        return "Good evening";
      }
      if (currentHour < 5) return "Bună noaptea";
      if (currentHour < 12) return "Bună dimineața";
      if (currentHour < 18) return "Bună ziua";
      return "Bună seara";

    case "casual":
      return isEn ? "Hello" : "Salut";

    case "maker":
      if (isEn) {
        if (gender === "masculin" || gender === "feminin") return "Greetings, Engineer";
        return "Greetings, Maker";
      }
      if (gender === "masculin") return "Te salut, inginerule";
      if (gender === "feminin") return "Te salut, ingineră";
      return "Te salut, maker";

    case "slang":
      if (isEn) {
        if (gender === "masculin" || gender === "feminin") return "Yo, hacker";
        return "Yo, builder";
      }
      if (gender === "masculin") return "Noroc, hackerule";
      if (gender === "feminin") return "Noroc, hackeriță";
      return "Noroc, hacker";

    case "buna_dimineata":
      return isEn ? "Good morning" : "Bună dimineața";

    case "buna_ziua":
      return isEn ? "Good day" : "Bună ziua";

    case "buna_seara":
      return isEn ? "Good evening" : "Bună seara";

    case "salut":
      return isEn ? "Hello" : "Salut";

    case "hello":
      return "Hello";

    case "hey":
      return "Hey";

    case "servus":
      return isEn ? "Greetings" : "Servus";

    case "noroc":
      return isEn ? "Cheers" : "Noroc";

    case "yo":
      return "Yo";

    default:
      return isEn ? "Hello" : "Salut";
  }
}

export interface GreetingOptionMeta {
  id: GreetingStyle;
  labelRo: string;
  labelEn: string;
  descRo: string;
  descEn: string;
  category: "dynamic" | "classic" | "maker" | "slang" | "fixed";
}

export const GREETING_OPTIONS: GreetingOptionMeta[] = [
  {
    id: "auto",
    labelRo: "Dinamic după oră",
    labelEn: "Time of day (Dynamic)",
    descRo: "Bună dimineața, Bună ziua sau Bună seara în funcție de momentul zilei.",
    descEn: "Good morning, afternoon, or evening based on your local time.",
    category: "dynamic",
  },
  {
    id: "casual",
    labelRo: "Amical & Cald",
    labelEn: "Friendly & Casual",
    descRo: "Un salut simplu, primitor și modern („Salut” / „Hello”).",
    descEn: "A warm, natural, and friendly greeting.",
    category: "classic",
  },
  {
    id: "maker",
    labelRo: "Ingineresc & Maker",
    labelEn: "Engineering & Maker",
    descRo: "Formă respectuoasă adresată creatorilor („Te salut, inginerule / ingineră”).",
    descEn: "Tailored to hardware builders and engineers.",
    category: "maker",
  },
  {
    id: "slang",
    labelRo: "Slang Tech & Hacker",
    labelEn: "Tech Slang & Hacker",
    descRo: "Formă colocvială de comunitate („Noroc, hackerule / hackeriță” / „Yo”).",
    descEn: "Colloquial community vibe with geek flair.",
    category: "slang",
  },
  {
    id: "servus",
    labelRo: "Servus!",
    labelEn: "Servus!",
    descRo: "Tradiționalul salut transilvănean / central-european.",
    descEn: "Traditional friendly regional greeting.",
    category: "fixed",
  },
  {
    id: "noroc",
    labelRo: "Noroc!",
    labelEn: "Noroc! (Cheers)",
    descRo: "Calduros, scurt și colocvial românesc.",
    descEn: "Short, punchy Romanian informal greeting.",
    category: "fixed",
  },
  {
    id: "yo",
    labelRo: "Yo!",
    labelEn: "Yo!",
    descRo: "Super direct, urban și energic.",
    descEn: "Punchy, modern, and energetic.",
    category: "fixed",
  },
  {
    id: "hello",
    labelRo: "Hello!",
    labelEn: "Hello!",
    descRo: "Internațional și curat.",
    descEn: "International and clean.",
    category: "fixed",
  },
];

export const GENDER_OPTIONS: Array<{
  id: GenderPreference;
  labelRo: string;
  labelEn: string;
  descRo: string;
  descEn: string;
}> = [
  {
    id: "masculin",
    labelRo: "Masculin",
    labelEn: "Male",
    descRo: "Adresare: inginerule, meștere, hackerule",
    descEn: "Masculine grammar forms and suffixes",
  },
  {
    id: "feminin",
    labelRo: "Feminin",
    labelEn: "Female",
    descRo: "Adresare: ingineră, meșteră, hackeriță",
    descEn: "Feminine grammar forms and suffixes",
  },
  {
    id: "neutru",
    labelRo: "Neutru / Nespecificat",
    labelEn: "Neutral / Unspecified",
    descRo: "Adresare: maker, inginer Reznex, builder",
    descEn: "Universal gender-neutral terms",
  },
];

