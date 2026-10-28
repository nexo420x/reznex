import { unsubscribeToken } from '@/lib/newsletter-token';
import { sameOrigin, json, text, failure, HttpError } from '@/lib/security';
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { verifyAdminServer } from "@/lib/admin-auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

import { brandedEmail, escapeEmailHtml } from '@/lib/email-template';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    sameOrigin(req);
    // ─── Rate Limiting & Protecție Anti Brute-Force (max 5 expedieri/minut) ───
    const clientIp = getClientIp(req);
    const rl = await checkRateLimit(`send-digest-${clientIp}`, { limit: 5, windowMs: 60 * 1000 });
    if (!rl.success) {
      return NextResponse.json(
        { error: `Prea multe cereri de expediere. Așteptați ${rl.resetInSeconds} secunde.` },
        { status: 429 }
      );
    }

    // ─── Verificare dublă: Sesiune Admin pe Server + Cheie secretă ───
    const authResult = await verifyAdminServer();
    if (!authResult.isAdmin) {
      return NextResponse.json(
        { error: authResult.error || "Neautorizat. Doar administratorul autentificat poate expedia e-mailuri." },
        { status: 403 }
      );
    }

    const body = await json(req, 200000);
    const subject = text(body.subject, 200);
    const title = typeof body.title === 'string' ? text(body.title, 200, false) : '';
    const message = typeof body.message === 'string' ? text(body.message, 20000, false) : '';
    const featuredUrl = typeof body.featuredUrl === 'string' ? text(body.featuredUrl, 2048, false) : '';
    const featuredTitle = typeof body.featuredTitle === 'string' ? text(body.featuredTitle, 200, false) : '';
    const customHtml = typeof body.customHtml === 'string' ? text(body.customHtml, 150000, false) : '';
    const english = body.locale === 'en';
    if (featuredUrl && !featuredUrl.startsWith('https://')) throw new HttpError(400, 'Link invalid.');



    // Verificare dacă sistemul este OPRIT / SUSPENDAT din admin
    const { data: statusSettings, error: statusError } = await supabaseAdmin
      .from("site_settings")
      .select("newsletter_paused")
      .eq("id", "global")
      .maybeSingle();

    if (statusError || !statusSettings) throw new Error("Newsletter state unavailable");
    if (statusSettings.newsletter_paused) {
      return NextResponse.json(
        { error: "⛔ SISTEM SUSPENDAT: Newsletter-ul este OPRIT din panoul de administrare. Niciun e-mail nu a fost trimis." },
        { status: 403 }
      );
    }

    if (!subject) {
      return NextResponse.json({ error: "Subiectul este obligatoriu." }, { status: 400 });
    }

    if (!customHtml && (!title || !message)) {
      return NextResponse.json({ error: "Titlul și mesajul sunt obligatorii când nu folosești HTML custom." }, { status: 400 });
    }

    const baseUrl = process.env.NEXTAUTH_URL || "https://www.reznex.ro";

    // Preluare abonați confirmați folosind clientul Admin (service_role)
    const { data: subscribers, error: selectError } = await supabaseAdmin
      .from("newsletter_subscribers")
      .select("id, email")
      .eq("is_confirmed", true)
      .is("unsubscribed_at", null);

    if (selectError) {
      console.error("Supabase error fetching subscribers:", selectError);
      return NextResponse.json({ error: "Eroare la preluarea abonaților." }, { status: 500 });
    }

    if (!subscribers || subscribers.length === 0) {
      return NextResponse.json({ success: true, count: 0, message: "Nu există abonați confirmați." });
    }

    let sentCount = 0;
    const failedRecipients: string[] = [];

    for (const sub of subscribers) {
      const unsubUrl = `${baseUrl}/api/newsletter/unsubscribe?token=${unsubscribeToken(String(sub.id))}`;

      let emailHtml = "";

      if (customHtml && typeof customHtml === "string" && customHtml.trim().length > 0) {
        let processedHtml = customHtml.replace(/\{\{UNSUBSCRIBE_URL\}\}/g, unsubUrl);
        if (!processedHtml.includes("unsubscribe") && !processedHtml.includes("Deabonează-te")) {
          processedHtml += `
            <div style="text-align: center; padding: 24px; font-size: 11px; color: #64748b; font-family: -apple-system, BlinkMacSystemFont, sans-serif;">
              <p style="margin:0;">REZNEX ENGINEERING NETWORK — <a href="${unsubUrl}" style="color: #64748b; text-decoration: underline;">Deabonează-te cu 1-click</a></p>
            </div>
          `;
        }
        emailHtml = processedHtml;
      } else {
        emailHtml = `
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  <style>
    body { margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a; }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 40px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" max-width="580" cellspacing="0" cellpadding="0" style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 24px; padding: 36px 32px; text-align: left; max-width: 580px; box-shadow: 0 10px 30px rgba(0,0,0,0.04);">
          
          <!-- LOGO REZNEX ADEVARAT -->
          <tr>
            <td align="center" style="padding-bottom: 24px;">
              <a href="https://www.reznex.ro" target="_blank" style="text-decoration: none; display: inline-block;">
                <img src="https://www.reznex.ro/logo.png" alt="REZNEX" width="160" style="display: block; width: 160px; max-width: 160px; height: auto; border: 0; margin: 0 auto;" />
              </a>
            </td>
          </tr>

          <!-- HEADER BADGE -->
          <tr>
            <td style="padding-bottom: 12px;">
              <span style="background-color: #fef9c3; color: #854d0e; border: 1px solid #fef08a; font-weight: 800; font-size: 10.5px; padding: 5px 14px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px; display: inline-block;">
                REZNEX NEWSLETTER ⚡
              </span>
            </td>
          </tr>

          <!-- TITLU NOUĂ EDIȚIE -->
          <tr>
            <td style="padding-bottom: 18px;">
              <h1 style="color: #0f172a; font-size: 24px; font-weight: 900; margin: 0; line-height: 1.3; letter-spacing: -0.5px;">
                ${title}
              </h1>
            </td>
          </tr>

          <!-- CONȚINUT MESAJ -->
          <tr>
            <td style="padding-bottom: 24px; color: #334155; font-size: 14.5px; font-weight: 500; line-height: 1.7; white-space: pre-line;">
              ${message}
            </td>
          </tr>

          <!-- FEATURED CARD (OPȚIONAL) -->
          ${
            featuredUrl && featuredTitle
              ? `
          <tr>
            <td style="padding-bottom: 28px;">
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 18px; padding: 20px;">
                <p style="color: #d97706; font-size: 11px; font-weight: 900; text-transform: uppercase; margin: 0 0 6px 0; letter-spacing: 0.5px;">
                  ★ Recomandarea Ediției
                </p>
                <h3 style="color: #0f172a; font-size: 16px; font-weight: 800; margin: 0 0 12px 0;">
                  ${featuredTitle}
                </h3>
                <a href="${featuredUrl}" target="_blank" style="background-color: #0f172a; color: #facc15; font-weight: 900; font-size: 13px; text-decoration: none; padding: 10px 20px; border-radius: 12px; display: inline-block; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.15);">
                  Vezi Proiectul pe Reznex →
                </a>
              </div>
            </td>
          </tr>
          `
              : ""
          }

          <!-- FOOTER & DEABONARE -->
          <tr>
            <td style="padding-top: 24px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px; line-height: 1.6;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="font-weight: 800; color: #0f172a; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px;">
                    REZNEX ENGINEERING NETWORK
                  </td>
                  <td align="right">
                    <a href="${unsubUrl}" style="color: #64748b; font-weight: 600; text-decoration: underline; font-size: 11.5px;">
                      Deabonează-te cu 1-click
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
        `;
      }

      if (!customHtml) {
        const featured = featuredUrl && featuredTitle
          ? `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:24px;background:#f7f7f8;border:1px solid #e5e5e7;border-radius:16px"><tr><td style="padding:18px"><p style="margin:0 0 7px;color:#8a6400;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase">${english ? 'EDITION HIGHLIGHT' : 'RECOMANDAREA EDIȚIEI'}</p><p style="margin:0 0 15px;color:#1d1d1f;font-size:16px;font-weight:650">${escapeEmailHtml(featuredTitle)}</p><a href="${escapeEmailHtml(featuredUrl)}" style="color:#1d1d1f;font-size:13px;font-weight:650;text-decoration:underline">${english ? 'Explore on Reznex' : 'Descoperă pe Reznex'} &#8594;</a></td></tr></table>`
          : '';
        emailHtml = brandedEmail({ preheader: title, eyebrow: 'Reznex Newsletter', title,
          content: `<div style="white-space:pre-line">${escapeEmailHtml(message)}</div>${featured}<p style="margin:26px 0 0;padding-top:16px;border-top:1px solid #eeeef0;color:#86868b;font-size:12px"><a href="${escapeEmailHtml(unsubUrl)}" style="color:#6e6e73;text-decoration:underline">${english ? 'Unsubscribe with one click' : 'Deabonează-te cu un click'}</a></p>`,
          footer: english ? 'REZNEX · ENGINEERING NETWORK' : 'REZNEX · REȚEAUA DE INGINERIE', locale: english ? 'en' : 'ro' });
      }

      try {
        const { error: deliveryError } = await resend.emails.send({
          from: "Reznex <contact@reznex.ro>",
          to: [sub.email],
          subject: subject,
          text: `${title || subject}\n\n${message}${featuredTitle && featuredUrl ? `\n\n${featuredTitle}: ${featuredUrl}` : ''}\n\n${english ? 'Unsubscribe with one click' : 'Deabonează-te cu un click'}: ${unsubUrl}`,
          html: emailHtml,
        });
        if (deliveryError) throw new Error('Delivery rejected');
        sentCount++;
      } catch (e) {
        failedRecipients.push(sub.email);
        console.error(`Eroare la trimiterea către ${sub.email}:`, e);
      }
    }

    return NextResponse.json({ success: failedRecipients.length === 0, count: sentCount, failedCount: failedRecipients.length, failedRecipients }, { status: failedRecipients.length ? 502 : 200 });
  } catch (err: unknown) {
    console.error("Newsletter send error:", err);
    return failure(err);
  }
}
