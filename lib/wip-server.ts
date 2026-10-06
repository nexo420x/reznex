import "server-only";
import { authenticated, HttpError, text, uuid } from "@/lib/security";
import { WIP_CATEGORIES, WIP_STATES } from "@/lib/wip";

export async function wipSession() {
  const session = await authenticated();
  if (session.user.is_anonymous) throw new HttpError(403, "Account required.");
  return session;
}

export async function wipAccess(id: string, ownerOnly = false, allowSlug = false) {
  const validSlug = allowSlug && id.length <= 120 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
  const byId = uuid(id);
  if (!byId && !validSlug) throw new HttpError(404, "Project unavailable.");
  const session = await wipSession();
  // Slug resolution uses the member's RLS session, never the service role.
  const { data: project, error } = await session.client.from("wip_projects").select("*").eq(byId ? "id" : "slug", id).maybeSingle();
  if (error) throw error;
  if (!project || (ownerOnly && project.user_id !== session.user.id)) throw new HttpError(404, "Project unavailable.");
  return { ...session, project };
}

export function wipPayload(body: Record<string, unknown>) {
  const title = text(body.title, 100);
  const description = text(body.description, 4000);
  if (title.length < 3 || description.length < 20) throw new HttpError(400, "Invalid project details.");
  const category = text(body.category, 40);
  const status = text(body.status, 20);
  const visibility = text(body.visibility, 20);
  if (!(WIP_CATEGORIES as readonly string[]).includes(category) || !(WIP_STATES as readonly string[]).includes(status) || !["draft", "members"].includes(visibility)) throw new HttpError(400, "Invalid selection.");
  const repository_url = text(body.repository_url ?? "", 500, false);
  if (repository_url) {
    try { const url = new URL(repository_url); if (url.protocol !== "https:" || url.username || url.password) throw new Error(); }
    catch { throw new HttpError(400, "Use an HTTPS URL."); }
  }
  return { title, description, category, status, visibility, repository_url,
    next_step: text(body.next_step ?? "", 800, false), materials: text(body.materials ?? "", 1500, false) };
}

export const wipJson = (data: unknown, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
