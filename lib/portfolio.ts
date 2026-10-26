export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  slug?: string;
  category?: string;
  difficulty?: string;
  tools?: string[];
  languages?: string[];
  libraries?: string[];
}

export interface PortfolioSkill {
  id: string;
  text: string;
  projectIds: string[];
  confirmed: boolean;
}

export interface PortfolioDraft {
  version: 1;
  name: string;
  headline: string;
  summary: string;
  contact: string;
  selectedIds: string[];
  notes: Record<string, { contribution: string; outcome: string }>;
  skills: PortfolioSkill[];
  showSkills: boolean;
  showDescriptions: boolean;
  showStack: boolean;
  showLinks: boolean;
}

export function projectTechnologies(project: PortfolioProject): string[] {
  const values = [project.languages, project.tools, project.libraries]
    .flatMap(value => Array.isArray(value) ? value : [])
    .filter((value): value is string => typeof value === "string" && !!value.trim());
  return [...new Map(values.map(value => [value.trim().toLowerCase(), value.trim()])).values()];
}

/** Suggestions describe declared technology use, never proficiency or unrecorded outcomes. */
export function suggestSkills(projects: PortfolioProject[], label: (technology: string) => string): PortfolioSkill[] {
  const technologies = new Map<string, { name: string; projectIds: string[] }>();
  for (const project of projects) {
    for (const technology of projectTechnologies(project)) {
      const key = technology.toLowerCase();
      const entry = technologies.get(key) || { name: technology, projectIds: [] };
      entry.projectIds.push(project.id);
      technologies.set(key, entry);
    }
  }
  return [...technologies.entries()].map(([key, entry]) => ({
    id: `technology:${key}`, text: label(entry.name), projectIds: [...new Set(entry.projectIds)], confirmed: false,
  }));
}

// A mention alone is insufficient: require an implementation verb and a specific
// activity in the same sentence. Suggestions still require author confirmation.
const activityRules = [
  { key: "sensorIntegration", subject: /\b(i[²2]c|spi|uart)\b/i, object: /senzor|sensor/i },
  { key: "mqttIntegration", subject: /\bmqtt\b/i, object: /date|data|mesaj|message|telemetr|publish|public/i },
  { key: "pcbDesign", subject: /\bpcb\b|circuit imprimat/i, object: /proiect|design|layout|rut|rout/i },
  { key: "motorControl", subject: /motor|servo/i, object: /\bpwm\b|control/i },
  { key: "measurement", subject: /osciloscop|oscilloscope|multimet/i, object: /măsur|masur|measur|test/i },
] as const;
export type ActivityKey = typeof activityRules[number]["key"];
export function suggestActivities(projects: PortfolioProject[], label: (key: ActivityKey) => string): PortfolioSkill[] {
  const action = /implement|integr|conect|connect|proiectat|designed|dezvoltat|developed|construit|built|măsurat|masurat|measured|testat|tested|realizat|creat|created|programat|programmed|controlat|controlled/i;
  return activityRules.flatMap(rule => {
    const projectIds = projects.filter(project => (project.description || "").split(/[.!?\n]+/).some(sentence => {
      if (/\b(nu|not|never|without|will|planned|planificat|viitor|urmează|urmeaza)\b|n't|fără|fara/i.test(sentence)) return false;
      return action.test(sentence) && rule.subject.test(sentence) && rule.object.test(sentence);
    })).map(project => project.id);
    return projectIds.length ? [{ id: `activity:${rule.key}`, text: label(rule.key), projectIds, confirmed: false }] : [];
  });
}

export function createPortfolioDraft(projects: PortfolioProject[], name: string): PortfolioDraft {
  return { version: 1, name, headline: "", summary: "", contact: "", selectedIds: projects.map(p => p.id),
    notes: {}, skills: [], showSkills: true, showDescriptions: true, showStack: true, showLinks: true };
}

/** Reconcile saved drafts with accessible projects; removed evidence must never survive export. */
export function reconcileDraft(draft: PortfolioDraft, projects: PortfolioProject[]): PortfolioDraft {
  const available = new Set(projects.map(project => project.id));
  const selectedIds = [...new Set(draft.selectedIds.filter(id => available.has(id)))];
  const selected = new Set(selectedIds);
  return { ...draft, selectedIds,
    notes: Object.fromEntries(Object.entries(draft.notes).filter(([id]) => available.has(id))),
    skills: draft.skills.map(skill => ({ ...skill, projectIds: [...new Set(skill.projectIds.filter(id => selected.has(id)))] })),
  };
}

export function exportedSkills(draft: PortfolioDraft): PortfolioSkill[] {
  const selected = new Set(draft.selectedIds);
  return draft.showSkills ? draft.skills.filter(skill => skill.confirmed && skill.text.trim())
    .map(skill => ({ ...skill, projectIds: skill.projectIds.filter(id => selected.has(id)) }))
    .filter(skill => skill.projectIds.length > 0) : [];
}

export function readDrafts(raw: string | null): PortfolioDraft[] {
  if (!raw) return [];
  try {
    const rows: unknown = JSON.parse(raw);
    if (!Array.isArray(rows)) return [];
    return rows.filter((row): row is PortfolioDraft => {
      if (!row || row.version !== 1) return false;
      if (![row.name, row.headline, row.summary, row.contact].every(value => typeof value === "string")) return false;
      if (![row.showSkills, row.showDescriptions, row.showStack, row.showLinks].every(value => typeof value === "boolean")) return false;
      if (!Array.isArray(row.selectedIds) || !row.selectedIds.every((id: unknown) => typeof id === "string")) return false;
      if (!row.notes || typeof row.notes !== "object" || Array.isArray(row.notes)) return false;
      if (!Object.values(row.notes).every((note: unknown) => !!note && typeof note === "object" && "contribution" in note && typeof note.contribution === "string" && "outcome" in note && typeof note.outcome === "string")) return false;
      return Array.isArray(row.skills) && row.skills.every((skill: PortfolioSkill) => skill && typeof skill.id === "string" && typeof skill.text === "string" && typeof skill.confirmed === "boolean" && Array.isArray(skill.projectIds) && skill.projectIds.every(id => typeof id === "string"));
    }).slice(0, 20);
  } catch { return []; }
}
