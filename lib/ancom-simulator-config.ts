export type SimulatorClassId = "clasa3" | "clasa4";

export interface SimulatorSectionConfig {
  id: string;
  labelRo: string;
  labelEn: string;
  noteRo: string;
  noteEn: string;
  totalQuestions: number;
  minCorrect: number;
}

export interface SimulatorClassConfig {
  id: SimulatorClassId;
  storageKey: string;
  durationSeconds: number;
  durationMinutes: number;
  totalQuestions: number;
  titleRo: string;
  titleEn: string;
  descriptionRo: string;
  descriptionEn: string;
  sections: SimulatorSectionConfig[];
}

export const ANCOM_SIMULATOR_CLASSES: Record<SimulatorClassId, SimulatorClassConfig> = {
  clasa3: {
    id: "clasa3",
    storageKey: "reznex:ancom-sim:clasa3:v1",
    durationSeconds: 45 * 60,
    durationMinutes: 45,
    totalQuestions: 40,
    titleRo: "Clasa a III-a (Complet)",
    titleEn: "Class III (Full syllabus)",
    descriptionRo:
      "Conține 40 de întrebări din proceduri de operare, legislație și proba extinsă de radiotehnică și electronică.",
    descriptionEn:
      "Includes 40 questions covering operating procedures, regulations, and the extended radio technology & electronics section.",
    sections: [
      {
        id: "operare",
        labelRo: "Operare & Proceduri",
        labelEn: "Operating Procedures",
        noteRo: "Prag minim pentru acest set",
        noteEn: "Minimum threshold for this set",
        totalQuestions: 5,
        minCorrect: 4,
      },
      {
        id: "electronica",
        labelRo: "Radiotehnică & Electronică",
        labelEn: "Radio Technology & Electronics",
        noteRo: "Electrotehnică, semnale și componente",
        noteEn: "Electrotechnics, signals, and components",
        totalQuestions: 35,
        minCorrect: 26,
      },
    ],
  },
  clasa4: {
    id: "clasa4",
    storageKey: "reznex:ancom-sim:clasa4:v1",
    durationSeconds: 45 * 60,
    durationMinutes: 45,
    totalQuestions: 40,
    titleRo: "Clasa a IV-a (Debutanți)",
    titleEn: "Class IV (Beginners)",
    descriptionRo:
      "Conține 40 de întrebări: 24 din legislație, proceduri de operare și protecția muncii + 16 din bazele radiotehnicii și electronicii.",
    descriptionEn:
      "Includes 40 questions: 24 on regulations, operating procedures, and safety + 16 on radio & electronics fundamentals.",
    sections: [
      {
        id: "operare_legislatie",
        labelRo: "Reguli, operare și siguranță",
        labelEn: "Regulations, operating procedures & safety",
        noteRo: "Noțiuni generale și reguli de siguranță",
        noteEn: "General topics and safety rules",
        totalQuestions: 24,
        minCorrect: 18,
      },
      {
        id: "radiotehnica",
        labelRo: "Radiotehnică și electronică",
        labelEn: "Radio & electronics",
        noteRo: "Noțiuni de bază despre componente și unde",
        noteEn: "Fundamentals of components and waves",
        totalQuestions: 16,
        minCorrect: 12,
      },
    ],
  },
};

export interface SavedExamState {
  currentIdx: number;
  userAnswers: Record<number, number>;
  flagged: Record<number, boolean>;
  timeLeft: number;
  updatedAt: number;
}

export function loadSavedExamState(storageKey: string): SavedExamState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedExamState>;
    if (
      typeof parsed.currentIdx !== "number" ||
      typeof parsed.timeLeft !== "number" ||
      parsed.timeLeft <= 0 ||
      !parsed.userAnswers ||
      typeof parsed.userAnswers !== "object"
    ) {
      return null;
    }
    return {
      currentIdx: Math.max(0, parsed.currentIdx),
      userAnswers: parsed.userAnswers,
      flagged: parsed.flagged && typeof parsed.flagged === "object" ? parsed.flagged : {},
      timeLeft: parsed.timeLeft,
      updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function saveExamState(storageKey: string, state: SavedExamState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Ignore quota or private mode storage errors
  }
}

export function clearSavedExamState(storageKey: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(storageKey);
  } catch {
    // Ignore storage errors
  }
}
