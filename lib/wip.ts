export const WIP_CATEGORIES = ["ESP32", "Arduino", "STM32", "Raspberry Pi", "PCB", "IoT", "Robotics", "RF", "Cybersecurity", "RFID", "Other"] as const;
export const WIP_STATES = ["building", "help", "completed"] as const;
export type WipPhoto = { id: string; project_id: string; update_id: string | null; caption: string; created_at: string };
export type WipProject = {
  id: string; slug?: string; user_id: string; title: string; description: string; category: string;
  next_step: string; materials: string; repository_url: string;
  status: typeof WIP_STATES[number]; visibility: "draft" | "members";
  created_at: string; updated_at: string;
  wip_photos?: WipPhoto[];
};
export type WipUpdate = { id: string; project_id: string; body: string; created_at: string };
export type BuildStep = { id: string; title: string; done: boolean };
export type BuildOrigin = { id: string | null; title: string; author: string; slug: string | null };
export type WipBuild = WipProject & {
  origin_project_id?: string | null;
  origin_title?: string;
  origin_author?: string;
  build_steps?: BuildStep[];
  owned_components?: string[];
  published_project_id?: string | null;
};

export const BUILD_STEPS = [
  ["Verifică lista componentelor", "Check the component list"],
  ["Pregătește schema și conexiunile", "Plan the circuit and connections"],
  ["Construiește primul prototip", "Build the first prototype"],
  ["Testează și notează rezultatele", "Test and record the results"],
  ["Documentează propria implementare", "Document your implementation"],
] as const;

export const wipImage = (id: string) => `/api/wip/photos/${encodeURIComponent(id)}`;

// UUID fallback keeps rolling deployments and old records usable until the
// slug migration has been applied. Internal mutations still use project.id.
export const wipHref = (project: Pick<WipProject, "id" | "slug">) =>
  `/projects/wip/${encodeURIComponent(project.slug || project.id)}`;

// Keep the existing text column and translation cache compatible. Each new chip
// is stored on its own line; older comma/semicolon-separated lists still work.
export function wipMaterials(value: string): string[] {
  const seen = new Set<string>();
  return value.split(/(?:[\n,;]|\s+[·•]\s+)+/).map(part => part.trim()).filter(part => {
    const key = part.toLocaleLowerCase();
    if (!part || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function wipRequest<T>(url: string, method = "GET", body?: unknown): Promise<T> {
  const response = await fetch(url, {
    method, cache: "no-store",
    ...(body instanceof FormData ? { body } : body !== undefined ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) throw new Error(response.status === 401 ? "auth" : response.status === 404 ? "missing" : response.status === 409 ? "conflict" : response.status === 429 ? "limit" : "request");
  return response.json();
}

// Fit under the hosting provider's request limit; the server independently decodes
// and re-encodes the image before storing it. Originals are never published.
export async function prepareWipPhoto(file: File): Promise<Blob> {
  if (file.size > 8 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) throw new Error("image");
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 1800 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("image");
    context.fillStyle = "#ffffff"; context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((result) => result ? resolve(result) : reject(new Error("image")), "image/jpeg", 0.85));
    if (blob.size > 3 * 1024 * 1024) throw new Error("image");
    return blob;
  } finally { URL.revokeObjectURL(url); }
}
