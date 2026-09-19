import { NextResponse } from "next/server";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase-admin";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");
  const baseUrl = process.env.NEXTAUTH_URL || "https://www.reznex.ro";

  if (!token) {
    return NextResponse.redirect(`${baseUrl}/newsletter/confirm?status=error`);
  }

  try {
    // 1. Căutare abonat după token folosind clientul Admin (service_role)
    const { data: subscriber, error: selectError } = await supabaseAdmin
      .from("newsletter_subscribers")
      .select("id, email, is_confirmed")
      .eq("token", token)
      .maybeSingle();

    if (selectError || !subscriber) {
      console.error("Confirm error or missing subscriber:", selectError);
      return NextResponse.redirect(`${baseUrl}/newsletter/confirm?status=error`);
    }

    // 2. Marcare ca confirmat în Supabase (bypassing RLS)
    const { error: updateError } = await supabaseAdmin
      .from("newsletter_subscribers")
      .update({
        is_confirmed: true,
        confirmed_at: new Date().toISOString(),
      })
      .eq("id", subscriber.id);

    if (updateError) {
      console.error("Supabase update error:", updateError);
    } else {
      console.log(`Subscriber ${subscriber.email} is now confirmed in Supabase!`);
    }

    // 3. Trimitere e-mail de bun venit (Welcome Email) prin Resend dacă nu fusese confirmat
    if (!subscriber.is_confirmed) {
      const welcomeHtml = `
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bine ai venit pe Reznex!</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 40px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" max-width="580" cellspacing="0" cellpadding="0" style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 24px; padding: 40px 32px; text-align: center; max-width: 580px; box-shadow: 0 10px 30px rgba(0,0,0,0.04);">
          
          <!-- LOGO REZNEX ADEVARAT -->
          <tr>
            <td align="center" style="padding-bottom: 24px;">
              <a href="https://www.reznex.ro" target="_blank" style="text-decoration: none; display: inline-block;">
                <img src="https://www.reznex.ro/logo.png" alt="REZNEX" width="160" style="display: block; width: 160px; max-width: 160px; height: auto; border: 0; margin: 0 auto;" />
              </a>
            </td>
          </tr>

          <!-- BADGE -->
          <tr>
            <td align="center" style="padding-bottom: 12px;">
              <span style="background-color: #dcfce7; color: #166534; border: 1px solid #bbf7d0; font-weight: 800; font-size: 10.5px; padding: 5px 14px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px; display: inline-block;">
                ABONARE CONFIRMATĂ 🎉
              </span>
            </td>
          </tr>

          <!-- TITLU -->
          <tr>
            <td style="padding-bottom: 16px;">
              <h1 style="color: #0f172a; font-size: 24px; font-weight: 900; margin: 0; line-height: 1.3; letter-spacing: -0.5px;">
                Bine ai venit în Reznex Newsletter!
              </h1>
            </td>
          </tr>

          <!-- TEXT -->
          <tr>
            <td style="padding-bottom: 28px; color: #475569; font-size: 14.5px; font-weight: 500; line-height: 1.65;">
              Îți mulțumim că te-ai alăturat comunității Reznex! De acum vei primi o dată la 4 zile cele mai interesante proiecte cu microcontrollere, ghiduri RF &amp; cybersecurity și noutăți din tehnologie.
            </td>
          </tr>

          <!-- EXPLORE BUTTON -->
          <tr>
            <td align="center" style="padding-bottom: 32px;">
              <a href="${baseUrl}/projects" target="_blank" style="background-color: #0f172a; color: #facc15; font-weight: 900; font-size: 15px; text-decoration: none; padding: 14px 32px; border-radius: 16px; display: inline-block; box-shadow: 0 6px 18px rgba(15, 23, 42, 0.15);">
                Explorează Proiectele Reznex →
              </a>
            </td>
          </tr>

          <!-- FOOTER CREDIT -->
          <tr>
            <td style="color: #0f172a; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; border-top: 1px solid #e2e8f0; padding-top: 24px;">
              REZNEX ENGINEERING NETWORK
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `;

      try {
        await resend.emails.send({
          from: "Reznex <contact@reznex.ro>",
          to: [subscriber.email],
          subject: "Bine ai venit în Reznex Newsletter! 🚀",
          html: welcomeHtml,
        });
      } catch (e) {
        console.error("Eroare la trimiterea welcome email:", e);
      }
    }

    // Redirectionare catre pagina frumoasa de confirmare cu confetti
    return NextResponse.redirect(`${baseUrl}/newsletter/confirm?status=success&email=${encodeURIComponent(subscriber.email)}`);
  } catch (err: any) {
    console.error("Confirm token error:", err);
    return NextResponse.redirect(`${baseUrl}/newsletter/confirm?status=error`);
  }
}
