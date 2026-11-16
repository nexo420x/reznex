import { readFileSync } from "node:fs";
import { join } from "node:path";

const contentRoot = join(process.cwd(), "content", "cybersecurity", "new-lessons");

export const CYBERSECURITY_NEW_LESSON_CONTENT: Record<string, string> = {
  "mfa-passkeys": readFileSync(join(contentRoot, "mfa-passkeys.md"), "utf8"),
  "ransomware-backups": readFileSync(join(contentRoot, "ransomware-backups.md"), "utf8"),
  "web-app-security": readFileSync(join(contentRoot, "web-app-security.md"), "utf8"),
  "smart-home-iot": readFileSync(join(contentRoot, "smart-home-iot.md"), "utf8"),
  "password-managers": readFileSync(join(contentRoot, "password-managers.md"), "utf8"),
  "sim-swap": readFileSync(join(contentRoot, "sim-swap.md"), "utf8"),
  "software-supply-chain": readFileSync(join(contentRoot, "software-supply-chain.md"), "utf8"),
};
