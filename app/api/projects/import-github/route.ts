import { createClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { parseGithubRepository, readmeSummary } from "@/lib/github-import";

const MAX_BYTES = 512 * 1024;

async function limitedText(response: Response | Request, limit = MAX_BYTES) {
  if (Number(response.headers.get("content-length")) > limit) throw new Error("too_large");
  const reader = response.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) { await reader.cancel(); throw new Error("too_large"); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  return Buffer.concat(chunks).toString("utf8");
}

export async function POST(request: Request) {
  try {
    const client = await createClient();
    const { data: { user }, error } = await client.auth.getUser();
    if (error || !user) return Response.json({ error: "Intră în cont pentru a importa proiectul." }, { status: 401 });
    const limit = await checkRateLimit(`github-import:${user.id}`, { limit: 6 });
    if (!limit.success) return Response.json({ error: "Ai făcut mai multe importuri. Încearcă din nou într-un minut." }, { status: 429, headers: { "Retry-After": String(limit.resetInSeconds) } });
    if (Number(request.headers.get("content-length")) > 2048) return Response.json({ error: "Adresa este prea lungă." }, { status: 400 });
    let input: unknown;
    try { input = JSON.parse(await limitedText(request, 2048)); } catch { return Response.json({ error: "Cerere invalidă sau prea mare." }, { status: 400 }); }
    const address = input && typeof input === "object" && "url" in input ? input.url : null;
    const parsed = typeof address === "string" && address.length <= 512 ? parseGithubRepository(address) : null;
    if (!parsed) return Response.json({ error: "Folosește adresa unui repository public: https://github.com/autor/proiect" }, { status: 400 });
    // Never fetch a user-supplied host or follow redirects to a different destination.
    const endpoint = `https://api.github.com/repos/${parsed.owner}/${parsed.repo}`;
    const options = { headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "Reznex-project-import" }, signal: AbortSignal.timeout(12000), redirect: "error" as const, cache: "no-store" as const };
    const repoResponse = await fetch(endpoint, options);
    if (repoResponse.status === 404) return Response.json({ error: "Repository-ul nu a fost găsit. Verifică adresa și dacă este public." }, { status: 404 });
    if (repoResponse.status === 403 || repoResponse.status === 429) return Response.json({ error: "GitHub a limitat temporar accesul. Reîncearcă mai târziu sau completează manual." }, { status: 429 });
    if (!repoResponse.ok) throw new Error("github_unavailable");
    const repo = JSON.parse(await limitedText(repoResponse));
    let readme = "";
    let warning = "";
    try {
      const response = await fetch(`${endpoint}/readme`, { ...options, signal: AbortSignal.timeout(12000), headers: { ...options.headers, Accept: "application/vnd.github.raw+json" } });
      if (response.ok) readme = await limitedText(response);
      else warning = response.status === 404 ? "Repository-ul nu are README. Poți completa descrierea manual." : "README-ul nu a putut fi preluat. Poți completa descrierea manual.";
    } catch { warning = "README-ul este prea mare sau nu a putut fi preluat. Am păstrat datele proiectului."; }
    const github = `https://github.com/${parsed.owner}/${parsed.repo}`;
    return Response.json({
      title: String(repo.name || parsed.repo).replace(/[-_]/g, " ").slice(0, 160),
      description: (readmeSummary(readme) || String(repo.description || "")).slice(0, 800),
      github, docs: readme ? `${github}#readme` : "", warning,
      readme: readme.slice(0, 30000), readmeTruncated: readme.length > 30000,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Importul nu a reușit. Verifică conexiunea sau completează proiectul manual." }, { status: 502 });
  }
}
