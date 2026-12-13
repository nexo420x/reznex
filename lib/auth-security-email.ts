import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { brandedEmail, escapeEmailHtml } from "@/lib/email-template";
import { getClientIp } from "@/lib/rate-limit";

export type AuthSecurityEvent = "signed_in" | "password_changed";

export function authDeviceFingerprint(deviceId: string, request: Request) {
  void request;
  return createHash("sha256").update(deviceId).digest("hex").slice(0, 32);
}

export function describeDevice(userAgent: string) {
  const ua = userAgent.toLowerCase();
  let browser = "Browser necunoscut";
  let system = "Sistem necunoscut";
  if (ua.includes("edg/")) browser = "Microsoft Edge";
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

export function authRequestDetails(request: Request, locale: "ro" | "en") {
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
  const rows = [
    [en ? "Approximate location" : "Locație aproximativă", location?.label || (en ? "Unavailable" : "Indisponibilă")],
    [en ? "Device" : "Dispozitiv", `${device.browser} · ${device.system}`],
    [en ? "Network address" : "Adresă IP", ip === "untrusted-ingress" ? (en ? "Unavailable" : "Indisponibilă") : ip],
    [en ? "Time" : "Ora", time],
  ];
  const markup = rows.map(([label, value], index) =>
    `<tr><td style="padding:${index ? "11px" : "0"} 12px ${index < rows.length - 1 ? "11px" : "0"} 0;${index < rows.length - 1 ? "border-bottom:1px solid #e5e5ea;" : ""}color:#86868b;font-size:13px;line-height:18px;white-space:nowrap">${escapeEmailHtml(label)}</td><td align="right" style="padding:${index ? "11px" : "0"} 0 ${index < rows.length - 1 ? "11px" : "0"} 12px;${index < rows.length - 1 ? "border-bottom:1px solid #e5e5ea;" : ""}color:#1d1d1f;font-size:13px;font-weight:600;line-height:18px">${escapeEmailHtml(value)}</td></tr>`
  ).join("");
  return {
    userAgent,
    ip,
    device,
    location: location?.label || null,
    markup: `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:24px;background:#f5f5f7;border-radius:16px"><tr><td style="padding:16px 20px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0">${markup}</table></td></tr></table>`,
  };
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
  eventType: "welcome" | "login" | "login_new_device" | "password_changed";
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

async function sendEmail(params: {
  recipient: string;
  locale: "ro" | "en";
  subject: string;
  preheader: string;
  eyebrow: string;
  title: string;
  content: string;
  action?: { label: string; href: string };
  footer?: string;
}) {
  if (!process.env.RESEND_API_KEY) throw new Error("Mail unavailable");
  const result = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: "Reznex <contact@reznex.ro>",
    to: params.recipient,
    subject: params.subject,
    text: `${params.title}\n\n${params.preheader}\n\nwww.reznex.ro`,
    html: brandedEmail({
      preheader: params.preheader,
      eyebrow: params.eyebrow,
      title: params.title,
      content: params.content,
      action: params.action,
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
  return Date.now() - createdMs < 24 * 60 * 60 * 1000;
}

export async function sendAuthSecurityEmail(params: {
  event: AuthSecurityEvent;
  userId: string;
  recipient: string;
  locale: "ro" | "en";
  request: Request;
  deviceId: string;
  userCreatedAt?: string | null;
}) {
  const details = authRequestDetails(params.request, params.locale);
  const { ip, userAgent, device } = details;
  const fingerprint = params.deviceId
    ? authDeviceFingerprint(params.deviceId, params.request)
    : createHash("sha256").update(`${params.userId}:${randomUUID()}`).digest("hex").slice(0, 32);

  if (params.event === "password_changed") {
    const en = params.locale === "en";
    const subject = en ? "Reznex password changed" : "Parola Reznex a fost schimbată";
    const title = en ? "Your password was changed" : "Parola ta a fost schimbată";
    const lead = en ? "The password for your Reznex account was changed successfully." : "Parola contului tău Reznex a fost schimbată cu succes.";
    const warning = en ? "If you did not make this change, secure your account immediately." : "Dacă nu ai făcut această schimbare, securizează-ți imediat contul.";
    const providerMessageId = await sendEmail({
      recipient: params.recipient,
      locale: params.locale,
      subject,
      preheader: lead,
      eyebrow: en ? "Account security" : "Securitate cont",
      title,
      content: `<p style="margin:0">${lead}</p>${details.markup}<p style="margin:20px 0 0;color:#86868b;font-size:13px;line-height:1.55">${warning}</p>`,
      action: {
        label: en ? "Open account settings" : "Deschide setările contului",
        href: "https://www.reznex.ro/account",
      },
      footer: "REZNEX ENGINEERING NETWORK",
    });
    await recordSent({ userId: params.userId, eventType: "password_changed", recipient: params.recipient, fingerprint, ip, userAgent, locale: params.locale, providerMessageId, payload: { device, location: details.location } });
    return { sent: true };
  }

  const en = params.locale === "en";
  if (isRecentlyCreatedAccount(params.userCreatedAt) && !(await alreadySent(params.userId, "welcome", null))) {
    const subject = en ? "Welcome to Reznex" : "Bine ai venit în Reznex";
    const lead = en ? "Your Reznex account is ready." : "Contul tău Reznex este pregătit.";
    const providerMessageId = await sendEmail({
      recipient: params.recipient,
      locale: params.locale,
      subject,
      preheader: lead,
      eyebrow: en ? "Welcome" : "Bun venit",
      title: en ? "Welcome to Reznex" : "Bine ai venit în Reznex",
      content: `<p style="margin:0">${en ? "Your account is active. You can now publish hardware projects, explore RF tools, prepare for ANCOM exams, and build your technical portfolio." : "Contul tău este activ. Acum poți publica proiecte hardware, explora uneltele RF, te poți pregăti pentru examenul ANCOM și îți poți construi portofoliul tehnic."}</p>`,
      action: {
        label: en ? "Open your account" : "Deschide contul tău",
        href: "https://www.reznex.ro/account",
      },
      footer: "REZNEX ENGINEERING NETWORK",
    });
    await recordSent({ userId: params.userId, eventType: "welcome", recipient: params.recipient, fingerprint: null, ip, userAgent, locale: params.locale, providerMessageId, payload: {} });
    return { sent: true };
  }

  // Prevent duplicate login emails if both /auth/callback and AuthAuditListener fire for the same sign-in.
  if (await alreadySent(params.userId, "login", null, 30)) {
    return { sent: false };
  }

  const subject = en ? "New sign-in to Reznex" : "Conectare nouă pe Reznex";
  const title = en ? "New sign-in detected" : "Conectare detectată";
  const lead = en ? "Your Reznex account was just signed into." : "Tocmai a avut loc o conectare la contul tău Reznex.";
  const providerMessageId = await sendEmail({
    recipient: params.recipient,
    locale: params.locale,
    subject,
    preheader: lead,
    eyebrow: en ? "Account activity" : "Activitate cont",
    title,
    content: `<p style="margin:0">${lead}</p>${details.markup}<p style="margin:20px 0 0;color:#86868b;font-size:13px;line-height:1.55">${en ? "If this wasn't you, change your password immediately and review your account." : "Dacă nu ai fost tu, schimbă parola imediat și verifică setările contului."}</p>`,
    action: {
      label: en ? "Review account" : "Verifică contul",
      href: "https://www.reznex.ro/account",
    },
    footer: "REZNEX ENGINEERING NETWORK",
  });
  await recordSent({ userId: params.userId, eventType: "login", recipient: params.recipient, fingerprint, ip, userAgent, locale: params.locale, providerMessageId, payload: { device, location: details.location } });
  return { sent: true };
}
