/**
 * Shared constants, types and helpers for /projects and /projects/new.
 * No UI classes live here on purpose: Tailwind only sees files inside its
 * `content` globs, so every className stays in components/ and app/.
 */

export const CATEGORIES = [
  "Toate",
  "Arduino",
  "ESP32",
  "STM32",
  "Raspberry Pi",
  "PCB",
  "IoT",
  "Robotică",
  "Automatizări",
] as const;

export const FORM_CATEGORIES: string[] = CATEGORIES.filter((c) => c !== "Toate");

export const DIFFICULTIES = ["Începător", "Intermediar", "Avansat"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export type UploadedImage = {
  id: string;
  url: string;
  name: string;
  file: File;
};

export type UploadedFile = {
  id: string;
  name: string;
  file: File;
};

export type ProjectLinks = {
  github?: string;
  youtube?: string;
  website?: string;
  docs?: string;
};

export type ComponentLink = {
  id: string;
  name: string;
  url: string;
  price: string;
};

export type FormErrors = {
  title?: string;
  description?: string;
  images?: string;
  diagram?: string;
  attachments?: string;
};

export const IMAGES_BUCKET = "project-images";
export const MAX_IMAGE_SIZE_MB = 8;
export const MAX_FILE_SIZE_MB = 8;
export const MAX_UPLOAD_IMAGE_DIMENSION = 2400;
export const MAX_UPLOAD_IMAGE_QUALITY = 0.82;
export const DESCRIPTION_MAX = 800;

/**
 * Slugs that would collide with static routes under /projects.
 * "/projects/new" is now a real page, so a project titled "New" must not
 * get the slug "new" (it would be unreachable).
 */
export const RESERVED_SLUGS = ["new", "wip"];

const CATEGORY_EN: Record<string, string> = {
  Toate: "All",
  Robotică: "Robotics",
  Automatizări: "Automation",
};

const DIFFICULTY_EN: Record<string, string> = {
  Începător: "Beginner",
  Intermediar: "Intermediate",
  Avansat: "Advanced",
};

export function categoryLabel(locale: string, category: string): string {
  return locale === "en" ? CATEGORY_EN[category] || category : category;
}

export function difficultyLabel(locale: string, difficulty: string): string {
  return locale === "en" ? DIFFICULTY_EN[difficulty] || difficulty : difficulty;
}

export function slugify(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const slug = base || `proiect-${Date.now().toString(36)}`;
  return RESERVED_SLUGS.includes(slug) ? `${slug}-proiect` : slug;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
