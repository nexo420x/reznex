export function parseGithubRepository(input: string): { owner: string; repo: string } | null {
  try {
    const url = new URL(input.trim());
    if (url.protocol !== "https:" || url.hostname !== "github.com" || url.port || url.username || url.password || url.search || url.hash) return null;
    const parts = url.pathname.replace(/\/$/, "").split("/").filter(Boolean);
    if (parts.length !== 2) return null;
    const [owner, rawRepo] = parts;
    const repo = rawRepo.replace(/\.git$/, "");
    if (!/^[a-zA-Z0-9][a-zA-Z0-9-]{0,38}$/.test(owner) || !/^[a-zA-Z0-9_.-]{1,100}$/.test(repo) || repo === "." || repo === "..") return null;
    return { owner, repo };
  } catch { return null; }
}

export function readmeSummary(readme: string) {
  return readme.replace(/```[\s\S]*?```/g, "").replace(/<!--[\s\S]*?-->/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]*>/g, "").replace(/^\s*#{1,6}\s+.*$/gm, "")
    .replace(/[*_`]/g, "").replace(/\s+/g, " ").trim().slice(0, 800);
}
