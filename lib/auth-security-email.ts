import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { brandedEmail, escapeEmailHtml } from "@/lib/email-template";
import { getClientIp } from "@/lib/rate-limit";

export type AuthSecurityEvent = "signed_in" | "password_changed";

const LOGIN_DEDUP_SECONDS = 60;
const WELCOME_MAX_AGE_MS = 24 * 60 * 60 * 1000;

// In-process lock serializes simultaneous /auth/callback and AuthAuditListener
// requests on the same server instance (e.g. local dev or warm serverless worker).
const recentMemoryClaims = new Map<string, number>();

function claimInMemory(key: string, withinMs: number): boolean {
  const now = Date.now();
  // Prune expired entries occasionally
  if (recentMemoryClaims.size > 500) {
    for (const [k, expiresAt] of recentMemoryClaims) {
      if (expiresAt <= now) recentMemoryClaims.delete(k);
    }
  }
  const existingExpiry = recentMemoryClaims.get(key);
  if (existingExpiry && existingExpiry > now) {
    return false;
  }
  recentMemoryClaims.set(key, now + withinMs);
  return true;
}

function releaseMemoryClaim(key: string) {
  recentMemoryClaims.delete(key);
}

export function authDeviceFingerprint(deviceId: string, request: Request) {
  void request;
  return createHash("sha256").update(deviceId).digest("hex").slice(0, 32);
}

export function describeDevice(userAgent: string) {
  const ua = userAgent.toLowerCase();
  let browser = "Browser necunoscut";
  let system = "Sistem necunoscut";
  if (ua.includes("edg/")) browser = "Microsoft Edge";
  else if (ua.includes("opr/") || ua.includes("opera")) browser = "Opera";
  else if (ua.includes("chrome/")) browser = "Google Chrome";
  else if (ua.includes("firefox/")) browser = "Mozilla Firefox";
  else if (ua.includes("safari/") && !ua.includes("chrome/")) browser = "Safari";
  if (ua.includes("windows")) system = "Windows";
  else if (ua.includes("android")) system = "Android";
  else if (/iphone|ipad|ipod/.test(ua)) system = "iOS";
  else if (ua.includes("mac os")) system = "macOS";
  else if (ua.includes("linux")) system = "Linux";
  return { browser, system };
}

type IdentityLike = {
  provider?: string;
  last_sign_in_at?: string;
  updated_at?: string;
};

type UserLike = {
  app_metadata?: Record<string, unknown>;
  identities?: IdentityLike[];
};

function decodeJwtAmr(accessToken?: string | null): Array<{ method?: string; timestamp?: number }> {
  if (!accessToken) return [];
  const parts = accessToken.split(".");
  if (parts.length < 2) return [];
  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8")) as {
      amr?: Array<{ method?: string; timestamp?: number }>;
    };
    return Array.isArray(payload.amr) ? payload.amr : [];
  } catch {
    return [];
  }
}

export function resolveSignInMethod(user: UserLike, accessToken?: string | null): string | null {
  const identities = Array.isArray(user.identities) ? user.identities : [];
  const byMostRecent = (list: IdentityLike[]) =>
    [...list].sort((a, b) => {
      const ta = Date.parse(a.last_sign_in_at || a.updated_at || "") || 0;
      const tb = Date.parse(b.last_sign_in_at || b.updated_at || "") || 0;
      return tb - ta;
    });

  const amr = decodeJwtAmr(accessToken);
  if (amr.length > 0) {
    const latest = [...amr].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))[0];
    const method = (latest?.method || "").toLowerCase();
    if (method === "oauth") {
      const oauthIdentities = byMostRecent(
        identities.filter((id) => id.provider && id.provider.toLowerCase() !== "email")
      );
      if (oauthIdentities[0]?.provider) return oauthIdentities[0].provider;
      return "oauth";
    }
    if (method === "password") return "email";
    if (method === "webauthn" || method === "passkey") return "passkey";
    if (method === "otp" || method === "magiclink") return "otp";
    if (method) return method;
  }

  const latestIdentity = byMostRecent(identities)[0];
  if (latestIdentity?.provider) return latestIdentity.provider;

  return typeof user.app_metadata?.provider === "string" ? user.app_metadata.provider : null;
}

function formatProvider(provider?: string | null, locale: "ro" | "en" = "ro"): string | null {
  if (!provider) return null;
  const normalized = provider.toLowerCase();
  if (normalized === "google") return "Google";
  if (normalized === "github") return "GitHub";
  if (normalized === "passkey" || normalized === "webauthn") return "Passkey";
  if (normalized === "otp" || normalized === "magiclink") {
    return locale === "en" ? "Email magic link" : "Link securizat (email)";
  }
  if (normalized === "oauth") return "OAuth";
  if (normalized === "email") return locale === "en" ? "Email & password" : "Email și parolă";
  return provider.charAt(0).toUpperCase() + provider.slice(1);
}

function getVercelLocation(request: Request, locale: "ro" | "en") {
  if (process.env.VERCEL !== "1") return null;
  const readHeader = (name: string) => {
    const value = request.headers.get(name);
    if (!value) return "";
    try {
      return decodeURIComponent(value).replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 100);
    } catch {
      return "";
    }
  };
  const city = readHeader("x-vercel-ip-city");
  const region = readHeader("x-vercel-ip-country-region");
  const countryCode = readHeader("x-vercel-ip-country");
  let country = countryCode;
  if (/^[A-Z]{2}$/.test(countryCode)) {
    country = new Intl.DisplayNames([locale], { type: "region" }).of(countryCode) || countryCode;
  }
  const timezone = readHeader("x-vercel-ip-timezone");
  const parts = [city, region, country].filter((part, index, all) => part && all.indexOf(part) === index);
  return {
    label: parts.length ? parts.join(", ") : null,
    timezone: timezone || null,
  };
}

export function authRequestDetails(
  request: Request,
  locale: "ro" | "en",
  provider?: string | null
) {
  const userAgent = request.headers.get("user-agent") || "Unknown";
  const ip = getClientIp(request);
  const location = getVercelLocation(request, locale);
  let timeZone = location?.timezone || "UTC";
  const dateOptions: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone,
    timeZoneName: "short",
  };
  let time: string;
  try {
    time = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "ro-RO", dateOptions).format(new Date());
  } catch {
    timeZone = "UTC";
    time = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "ro-RO", {
      ...dateOptions,
      timeZone,
    }).format(new Date());
  }
  const device = describeDevice(userAgent);
  const en = locale === "en";
  const providerLabel = formatProvider(provider, locale);
  const locationLabel = location?.label || (en ? "Unavailable" : "Indisponibilă");
  const ipLabel = ip === "untrusted-ingress" ? (en ? "Unavailable" : "Indisponibilă") : ip;
  const deviceLabel = `${device.browser} · ${device.system}`;

  const rows: Array<[string, string]> = [
    [en ? "Device" : "Dispozitiv", deviceLabel],
    [en ? "Approximate location" : "Locație aproximativă", locationLabel],
    [en ? "Network address" : "Adresă IP", ipLabel],
    [en ? "Time" : "Ora", time],
  ];
  if (providerLabel) {
    rows.splice(1, 0, [en ? "Method" : "Metodă", providerLabel]);
  }

  const markup = rows
    .map(
      ([label, value], index) =>
        `<tr>` +
        `<td class="rz-muted${index < rows.length - 1 ? " rz-divider" : ""}" style="padding:${index ? "12px" : "0"} 14px ${index < rows.length - 1 ? "12px" : "0"} 0;${index < rows.length - 1 ? "border-bottom:1px solid #e5e5ea;" : ""}color:#86868b;font-size:13px;line-height:18px;white-space:nowrap">${escapeEmailHtml(label)}</td>` +
        `<td class="rz-strong${index < rows.length - 1 ? " rz-divider" : ""}" align="right" style="padding:${index ? "12px" : "0"} 0 ${index < rows.length - 1 ? "12px" : "0"} 14px;${index < rows.length - 1 ? "border-bottom:1px solid #e5e5ea;" : ""}color:#1d1d1f;font-size:13px;font-weight:600;line-height:18px">${escapeEmailHtml(value)}</td>` +
        `</tr>`
    )
    .join("");

  const textSummary = rows.map(([label, value]) => `${label}: ${value}`).join("\n");

  return {
    userAgent,
    ip,
    device,
    deviceLabel,
    location: location?.label || null,
    locationLabel,
    time,
    textSummary,
    markup: `<table class="rz-panel" role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:24px;background:#f5f5f7;border-radius:16px"><tr><td style="padding:18px 20px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0">${markup}</table></td></tr></table>`,
  };
}

function buildFeatureListMarkup(locale: "ro" | "en") {
  const en = locale === "en";
  const items = en
    ? [
        {
          title: "Publish hardware projects",
          desc: "Share schematics, source code, BOMs, and photos — or save private work-in-progress drafts.",
          href: "https://www.reznex.ro/projects/new",
          cta: "Start a project",
        },
        {
          title: "Prepare for ANCOM exams",
          desc: "Run timed Class IV & Class III practice exams with auto-save and detailed explanations.",
          href: "https://www.reznex.ro/pregatire/simulare/clasa-4",
          cta: "Open simulator",
        },
        {
          title: "RF antenna calculator & repeater map",
          desc: "Size Dipole, Yagi, Slim Jim, and J-Pole antennas and explore live VHF/UHF repeaters.",
          href: "https://www.reznex.ro/radio/calculator-antene",
          cta: "Explore RF tools",
        },
        {
          title: "Verifiable PDF portfolio",
          desc: "Generate a clean technical portfolio PDF with a unique QR verification link.",
          href: "https://www.reznex.ro/portofoliu",
          cta: "Build portfolio",
        },
        {
          title: "Cybersecurity, RFID & Smart Home",
          desc: "Follow hands-on applied guides and earn completion diplomas.",
          href: "https://www.reznex.ro/cybersecurity",
          cta: "Browse guides",
        },
      ]
    : [
        {
          title: "Publică proiecte hardware",
          desc: "Documentează scheme, cod sursă, componente și fotografii — sau salvează ciorne private în lucru.",
          href: "https://www.reznex.ro/projects/new",
          cta: "Începe un proiect",
        },
        {
          title: "Pregătește-te pentru examenul ANCOM",
          desc: "Simulări cronometrate Clasa IV și III cu salvare automată și explicații tehnice.",
          href: "https://www.reznex.ro/pregatire/simulare/clasa-4",
          cta: "Deschide simulatorul",
        },
        {
          title: "Calculator antene RF & hartă repetoare",
          desc: "Dimensionează antene Dipol, Yagi, Slim Jim, J-Pole și explorează repetoarele din România.",
          href: "https://www.reznex.ro/radio/calculator-antene",
          cta: "Explorează uneltele RF",
        },
        {
          title: "Portofoliu PDF verificabil",
          desc: "Generează un portofoliu tehnic profesional cu serie și cod QR unic de verificare.",
          href: "https://www.reznex.ro/portofoliu",
          cta: "Creează portofoliu",
        },
        {
          title: "Cybersecurity, RFID & Smart Home",
          desc: "Ghiduri practice aplicate, protocoale radio și diplome de absolvire în format PDF.",
          href: "https://www.reznex.ro/cybersecurity",
          cta: "Vezi ghidurile",
        },
      ];

  const rows = items
    .map(
      (item, index) => `
      <tr>
        <td class="${index < items.length - 1 ? "rz-divider" : ""}" style="padding:${index ? "14px" : "0"} 0 ${index < items.length - 1 ? "14px" : "0"};${index < items.length - 1 ? "border-bottom:1px solid #e5e5ea;" : ""}">
          <p class="rz-strong" style="margin:0 0 3px;color:#1d1d1f;font-size:14px;font-weight:600;line-height:20px">${escapeEmailHtml(item.title)}</p>
          <p class="rz-muted" style="margin:0 0 6px;color:#6e6e73;font-size:13px;line-height:19px">${escapeEmailHtml(item.desc)}</p>
          <a class="rz-link" href="${escapeEmailHtml(item.href)}" style="color:#1d1d1f;font-size:12px;font-weight:600;text-decoration:none">${escapeEmailHtml(item.cta)} &#8594;</a>
        </td>
      </tr>`
    )
    .join("");

  return `
    <p class="rz-muted" style="margin:26px 0 12px;color:#86868b;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase">${en ? "What you can do on Reznex" : "Ce poți face pe Reznex"}</p>
    <table class="rz-panel" role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f5f7;border-radius:16px">
      <tr>
        <td style="padding:18px 20px">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${rows}</table>
        </td>
      </tr>
    </table>`;
}

function buildSecurityNoteMarkup(locale: "ro" | "en", context: "login" | "password") {
  const en = locale === "en";
  const heading = en ? "Wasn't you?" : "Nu ai fost tu?";
  const body =
    context === "password"
      ? en
        ? "If you did not make this change, reset your password right away and review your connected sign-in methods."
        : "Dacă nu ai făcut această schimbare, resetează parola imediat și verifică metodele de autentificare din cont."
      : en
      ? "If you don't recognize this sign-in, change your password immediately and consider enabling a Passkey for extra protection."
      : "Dacă nu recunoști această conectare, schimbă parola imediat și ia în considerare activarea unui Passkey pentru protecție suplimentară.";

  return `
    <table class="rz-note-box" role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:18px;border:1px solid #e5e5ea;border-radius:14px">
      <tr>
        <td style="padding:14px 18px">
          <p class="rz-strong" style="margin:0 0 4px;color:#1d1d1f;font-size:13px;font-weight:600;line-height:18px">${escapeEmailHtml(heading)}</p>
          <p class="rz-muted" style="margin:0;color:#6e6e73;font-size:13px;line-height:19px">${escapeEmailHtml(body)}</p>
        </td>
      </tr>
    </table>`;
}

async function alreadySent(userId: string, eventType: string, fingerprint: string | null, withinSeconds = 0) {
  const { data, error } = await supabaseAdmin.rpc("reznex_auth_email_already_sent", {
    p_user_id: userId,
    p_event_type: eventType,
    p_device_fingerprint: fingerprint,
    p_within_seconds: withinSeconds,
  });
  if (error) throw error;
  return data === true;
}

async function recordSent(params: {
  userId: string;
  eventType: "welcome" | "login" | "login_new_device" | "password_changed" | "first_project_published";
  recipient: string;
  fingerprint: string | null;
  ip: string;
  userAgent: string;
  locale: "ro" | "en";
  providerMessageId?: string;
  payload: Record<string, unknown>;
}) {
  const { error } = await supabaseAdmin.rpc("reznex_record_auth_email", {
    p_user_id: params.userId,
    p_event_type: params.eventType,
    p_recipient: params.recipient,
    p_device_fingerprint: params.fingerprint,
    p_ip_address: params.ip,
    p_user_agent: params.userAgent,
    p_locale: params.locale,
    p_provider_message_id: params.providerMessageId || null,
    p_payload: params.payload,
  });
  if (error) throw error;
}

/**
 * Atomically claims the right to send an auth email so concurrent server callback
 * + client listener calls never send duplicate emails.
 * Falls back gracefully to check+record if the atomic RPC isn't installed yet.
 */
async function claimEmailSlot(params: {
  userId: string;
  eventType: "welcome" | "login" | "password_changed" | "first_project_published";
  recipient: string;
  fingerprint: string | null;
  ip: string;
  userAgent: string;
  locale: "ro" | "en";
  withinSeconds: number;
  payload: Record<string, unknown>;
}): Promise<{ claimed: boolean; usedAtomicRpc: boolean }> {
  const { data, error } = await supabaseAdmin.rpc("reznex_claim_auth_email", {
    p_user_id: params.userId,
    p_event_type: params.eventType,
    p_recipient: params.recipient,
    p_device_fingerprint: params.fingerprint,
    p_ip_address: params.ip,
    p_user_agent: params.userAgent,
    p_locale: params.locale,
    p_within_seconds: params.withinSeconds,
    p_payload: params.payload,
  });

  if (!error) {
    return { claimed: data !== null && data !== undefined, usedAtomicRpc: true };
  }

  // Fallback if reznex_claim_auth_email has not been applied in Supabase yet.
  if (params.withinSeconds > 0 || params.eventType === "welcome") {
    const sent = await alreadySent(params.userId, params.eventType, null, params.withinSeconds);
    if (sent) return { claimed: false, usedAtomicRpc: false };
  }
  return { claimed: true, usedAtomicRpc: false };
}

async function sendEmail(params: {
  recipient: string;
  locale: "ro" | "en";
  subject: string;
  preheader: string;
  eyebrow: string;
  title: string;
  content: string;
  text: string;
  action?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  footer?: string;
}) {
  if (!process.env.RESEND_API_KEY) throw new Error("Mail unavailable");
  const result = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: "Reznex <contact@reznex.ro>",
    to: params.recipient,
    subject: params.subject,
    text: params.text,
    html: brandedEmail({
      preheader: params.preheader,
      eyebrow: params.eyebrow,
      title: params.title,
      content: params.content,
      action: params.action,
      secondaryAction: params.secondaryAction,
      footer: params.footer || "REZNEX ENGINEERING NETWORK",
      locale: params.locale,
    }),
  });
  if (result.error) {
    console.error("Resend email delivery failed:", result.error.name, result.error.message);
    throw new Error("Mail unavailable");
  }
  return result.data?.id;
}

function isRecentlyCreatedAccount(createdAt?: string | null) {
  if (!createdAt) return false;
  const createdMs = Date.parse(createdAt);
  if (!Number.isFinite(createdMs)) return false;
  return Date.now() - createdMs < WELCOME_MAX_AGE_MS;
}

export async function sendAuthSecurityEmail(params: {
  event: AuthSecurityEvent;
  userId: string;
  recipient: string;
  locale: "ro" | "en";
  request: Request;
  deviceId: string;
  userCreatedAt?: string | null;
  provider?: string | null;
  lastSignInAt?: string | null;
}) {
  const details = authRequestDetails(params.request, params.locale, params.provider);
  const { ip, userAgent, device } = details;
  const fingerprint = params.deviceId
    ? authDeviceFingerprint(params.deviceId, params.request)
    : createHash("sha256").update(`${params.userId}:${randomUUID()}`).digest("hex").slice(0, 32);

  if (params.event === "password_changed") {
    const en = params.locale === "en";
    const subject = en ? "Your Reznex password was changed" : "Parola Reznex a fost schimbată";
    const title = en ? "Password changed" : "Parola ta a fost schimbată";
    const lead = en
      ? "The password for your Reznex account was updated successfully."
      : "Parola contului tău Reznex a fost actualizată cu succes.";
    const preheader = en
      ? `Password updated from ${details.deviceLabel}.`
      : `Parolă schimbată de pe ${details.deviceLabel}.`;
    const providerMessageId = await sendEmail({
      recipient: params.recipient,
      locale: params.locale,
      subject,
      preheader,
      eyebrow: en ? "Account security" : "Securitate cont",
      title,
      content: `<p style="margin:0">${lead}</p>${details.markup}${buildSecurityNoteMarkup(params.locale, "password")}`,
      text: `${title}\n\n${lead}\n\n${details.textSummary}\n\nhttps://www.reznex.ro/account\n\nREZNEX ENGINEERING NETWORK`,
      action: {
        label: en ? "Open account settings" : "Deschide setările contului",
        href: "https://www.reznex.ro/account",
      },
      footer: "REZNEX ENGINEERING NETWORK",
    });
    await recordSent({
      userId: params.userId,
      eventType: "password_changed",
      recipient: params.recipient,
      fingerprint,
      ip,
      userAgent,
      locale: params.locale,
      providerMessageId,
      payload: { device, location: details.location },
    });
    return { sent: true };
  }

  const en = params.locale === "en";

  // 1. Brand-new accounts receive the rich Welcome email once (instead of a login alert).
  if (isRecentlyCreatedAccount(params.userCreatedAt)) {
    const welcomeKey = `welcome:${params.userId}`;
    if (claimInMemory(welcomeKey, WELCOME_MAX_AGE_MS)) {
      try {
        const claim = await claimEmailSlot({
          userId: params.userId,
          eventType: "welcome",
          recipient: params.recipient,
          fingerprint: null,
          ip,
          userAgent,
          locale: params.locale,
          withinSeconds: 0,
          payload: { provider: params.provider || null },
        });
        if (claim.claimed) {
          const subject = en ? "Welcome to Reznex" : "Bine ai venit în Reznex";
          const lead = en
            ? "Your account is active and ready to use."
            : "Contul tău este activ și gata de lucru.";
          const preheader = en
            ? "Publish projects, practice for ANCOM exams, and explore RF tools."
            : "Publică proiecte, pregătește-te pentru ANCOM și explorează uneltele RF.";
          const providerMessageId = await sendEmail({
            recipient: params.recipient,
            locale: params.locale,
            subject,
            preheader,
            eyebrow: en ? "Welcome" : "Bun venit",
            title: en ? "Welcome to Reznex" : "Bine ai venit în Reznex",
            content:
              `<p style="margin:0">${lead} ${en ? "Here is where you can start:" : "Iată câteva locuri bune de unde poți începe:"}</p>` +
              buildFeatureListMarkup(params.locale),
            text: `${subject}\n\n${lead}\n\n- Projects: https://www.reznex.ro/projects/new\n- ANCOM Simulator: https://www.reznex.ro/pregatire/simulare/clasa-4\n- RF Tools: https://www.reznex.ro/radio/calculator-antene\n- PDF Portfolio: https://www.reznex.ro/portofoliu\n\nREZNEX ENGINEERING NETWORK`,
            action: {
              label: en ? "Explore Reznex" : "Explorează platforma",
              href: "https://www.reznex.ro/biblioteca",
            },
            secondaryAction: {
              label: en ? "Account settings" : "Setări cont",
              href: "https://www.reznex.ro/account",
            },
            footer: "REZNEX ENGINEERING NETWORK",
          });
          if (!claim.usedAtomicRpc) {
            await recordSent({
              userId: params.userId,
              eventType: "welcome",
              recipient: params.recipient,
              fingerprint: null,
              ip,
              userAgent,
              locale: params.locale,
              providerMessageId,
              payload: { provider: params.provider || null },
            });
          }
          return { sent: true };
        }
      } catch (err) {
        releaseMemoryClaim(welcomeKey);
        throw err;
      }
    }
  }

  // 2. Existing accounts: send ONE login email per distinct sign-in (last_sign_in_at),
  //    not per tab/refocus/refresh. Works even if a duplicate fires 1-2+ minutes later.
  const signInToken = params.lastSignInAt
    ? `signin:${createHash("sha256").update(`${params.userId}:${params.lastSignInAt}`).digest("hex").slice(0, 24)}`
    : null;
  const loginKey = signInToken ? `login:${signInToken}` : `login:${params.userId}`;
  const memoryTtlMs = signInToken ? 60 * 60 * 1000 : LOGIN_DEDUP_SECONDS * 1000;

  if (!claimInMemory(loginKey, memoryTtlMs)) {
    return { sent: false };
  }

  try {
    if (signInToken) {
      const alreadyNotified = await alreadySent(params.userId, "login", signInToken, 0);
      if (alreadyNotified) {
        return { sent: false };
      }
    }

    const claim = await claimEmailSlot({
      userId: params.userId,
      eventType: "login",
      recipient: params.recipient,
      fingerprint: signInToken || fingerprint,
      ip,
      userAgent,
      locale: params.locale,
      withinSeconds: signInToken ? 10 : LOGIN_DEDUP_SECONDS,
      payload: {
        device,
        location: details.location,
        provider: params.provider || null,
        lastSignInAt: params.lastSignInAt || null,
      },
    });

    if (!claim.claimed) {
      return { sent: false };
    }

    const subject = en ? "New sign-in to Reznex" : "Conectare nouă pe Reznex";
    const title = en ? "New sign-in detected" : "Conectare detectată";
    const lead = en
      ? "A new sign-in to your Reznex account just occurred. Here are the details:"
      : "Tocmai a avut loc o conectare la contul tău Reznex. Iată detaliile:";
    const preheader = en
      ? `Sign-in from ${details.deviceLabel} (${details.locationLabel}).`
      : `Conectare din ${details.deviceLabel} (${details.locationLabel}).`;

    const providerMessageId = await sendEmail({
      recipient: params.recipient,
      locale: params.locale,
      subject,
      preheader,
      eyebrow: en ? "Account activity" : "Activitate cont",
      title,
      content: `<p style="margin:0">${lead}</p>${details.markup}${buildSecurityNoteMarkup(params.locale, "login")}`,
      text: `${title}\n\n${lead}\n\n${details.textSummary}\n\nhttps://www.reznex.ro/account\n\nREZNEX ENGINEERING NETWORK`,
      action: {
        label: en ? "Review account" : "Verifică contul",
        href: "https://www.reznex.ro/account",
      },
      footer: "REZNEX ENGINEERING NETWORK",
    });

    if (!claim.usedAtomicRpc) {
      await recordSent({
        userId: params.userId,
        eventType: "login",
        recipient: params.recipient,
        fingerprint: signInToken || fingerprint,
        ip,
        userAgent,
        locale: params.locale,
        providerMessageId,
        payload: {
          device,
          location: details.location,
          provider: params.provider || null,
          lastSignInAt: params.lastSignInAt || null,
        },
      });
    }

    return { sent: true };
  } catch (err) {
    releaseMemoryClaim(loginKey);
    throw err;
  }
}

export async function sendFirstProjectPublishedEmail(params: {
  userId: string;
  recipient: string;
  locale: "ro" | "en";
  project: {
    id: string;
    title: string;
    slug: string;
    imageUrl?: string | null;
    category?: string | null;
    difficulty?: string | null;
    duration?: string | null;
  };
}) {
  const key = `first_project:${params.userId}`;
  if (!claimInMemory(key, 24 * 60 * 60 * 1000)) {
    return { sent: false };
  }

  try {
    let claim: { claimed: boolean; usedAtomicRpc: boolean } = { claimed: true, usedAtomicRpc: false };
    try {
      claim = await claimEmailSlot({
        userId: params.userId,
        eventType: "first_project_published",
        recipient: params.recipient,
        fingerprint: null,
        ip: "internal",
        userAgent: "reznex-projects",
        locale: params.locale,
        withinSeconds: 0,
        payload: { projectId: params.project.id, slug: params.project.slug },
      });
    } catch {
      // If DB constraint hasn't been updated yet, proceed once using in-memory lock.
    }

    if (!claim.claimed) {
      return { sent: false };
    }

    const en = params.locale === "en";
    const projectUrl = `https://www.reznex.ro/projects/${encodeURIComponent(params.project.slug)}`;
    const safeCover =
      params.project.imageUrl && params.project.imageUrl.startsWith("https://")
        ? params.project.imageUrl
        : null;

    const coverMarkup = safeCover
      ? `<div style="margin-top:22px;border-radius:16px;overflow:hidden;border:1px solid #e5e5ea;background:#f5f5f7" class="rz-note-box"><img src="${escapeEmailHtml(safeCover)}" alt="${escapeEmailHtml(params.project.title)}" width="508" style="display:block;width:100%;max-height:280px;object-fit:cover;border:0"></div>`
      : "";

    const detailRows: Array<[string, string]> = [
      [en ? "Project" : "Proiect", params.project.title],
    ];
    if (params.project.category) {
      detailRows.push([en ? "Category" : "Categorie", params.project.category]);
    }
    if (params.project.difficulty) {
      detailRows.push([en ? "Difficulty" : "Dificultate", params.project.difficulty]);
    }
    if (params.project.duration) {
      detailRows.push([en ? "Duration" : "Durată", params.project.duration]);
    }
    detailRows.push([en ? "Public link" : "Link public", `reznex.ro/projects/${params.project.slug}`]);

    const rowsHtml = detailRows
      .map(
        ([label, value], index) =>
          `<tr>` +
          `<td class="rz-muted${index < detailRows.length - 1 ? " rz-divider" : ""}" style="padding:${index ? "12px" : "0"} 14px ${index < detailRows.length - 1 ? "12px" : "0"} 0;${index < detailRows.length - 1 ? "border-bottom:1px solid #e5e5ea;" : ""}color:#86868b;font-size:13px;line-height:18px;white-space:nowrap">${escapeEmailHtml(label)}</td>` +
          `<td class="rz-strong${index < detailRows.length - 1 ? " rz-divider" : ""}" align="right" style="padding:${index ? "12px" : "0"} 0 ${index < detailRows.length - 1 ? "12px" : "0"} 14px;${index < detailRows.length - 1 ? "border-bottom:1px solid #e5e5ea;" : ""}color:#1d1d1f;font-size:13px;font-weight:600;line-height:18px">${escapeEmailHtml(value)}</td>` +
          `</tr>`
      )
      .join("");

    const detailsMarkup = `<table class="rz-panel" role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:20px;background:#f5f5f7;border-radius:16px"><tr><td style="padding:18px 20px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0">${rowsHtml}</table></td></tr></table>`;

    const portfolioNote = `<table class="rz-note-box" role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:18px;border:1px solid #e5e5ea;border-radius:14px"><tr><td style="padding:14px 18px"><p class="rz-strong" style="margin:0 0 4px;color:#1d1d1f;font-size:13px;font-weight:600;line-height:18px">${escapeEmailHtml(en ? "Next step: generate your PDF portfolio" : "Următorul pas: generează Portofoliul PDF")}</p><p class="rz-muted" style="margin:0;color:#6e6e73;font-size:13px;line-height:19px">${escapeEmailHtml(en ? "Your published project is now ready to be included in a verifiable PDF technical portfolio with a unique QR code." : "Proiectul tău publicat poate fi inclus acum într-un portofoliu tehnic PDF verificabil, cu serie și cod QR unic.")}</p></td></tr></table>`;

    const subject = en
      ? `Your first project is live: ${params.project.title}`
      : `Primul tău proiect este publicat: ${params.project.title}`;
    const title = en ? "First project published" : "Primul tău proiect e live";
    const lead = en
      ? "Congratulations! Your project is now live on Reznex and ready to share with the community."
      : "Felicitări! Proiectul tău este acum publicat pe Reznex și gata de împărtășit cu comunitatea.";
    const preheader = en
      ? `${params.project.title} is now live on Reznex.`
      : `${params.project.title} este acum public pe Reznex.`;

    const providerMessageId = await sendEmail({
      recipient: params.recipient,
      locale: params.locale,
      subject,
      preheader,
      eyebrow: en ? "Maker milestone" : "Primul proiect",
      title,
      content: `<p style="margin:0">${lead}</p>${coverMarkup}${detailsMarkup}${portfolioNote}`,
      text: `${title}\n\n${lead}\n\n${detailRows.map(([l, v]) => `${l}: ${v}`).join("\n")}\n\n${projectUrl}\nhttps://www.reznex.ro/portofoliu\n\nREZNEX ENGINEERING NETWORK`,
      action: {
        label: en ? "View published project" : "Vezi proiectul publicat",
        href: projectUrl,
      },
      secondaryAction: {
        label: en ? "Generate PDF portfolio" : "Generează Portofoliu PDF",
        href: "https://www.reznex.ro/portofoliu",
      },
      footer: "REZNEX ENGINEERING NETWORK",
    });

    if (!claim.usedAtomicRpc) {
      try {
        await recordSent({
          userId: params.userId,
          eventType: "first_project_published",
          recipient: params.recipient,
          fingerprint: null,
          ip: "internal",
          userAgent: "reznex-projects",
          locale: params.locale,
          providerMessageId,
          payload: { projectId: params.project.id, slug: params.project.slug },
        });
      } catch {
        // Ignore if DB constraint hasn't been migrated yet.
      }
    }

    return { sent: true };
  } catch (err) {
    releaseMemoryClaim(key);
    throw err;
  }
}
