import { NextResponse } from "next/server";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase-admin";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");

  if (!email || !email.includes("@")) {
    return NextResponse.json({ isSubscribed: false });
  }

  try {
    const cleanEmail = email.trim().toLowerCase();
    const { data: subscriber } = await supabaseAdmin
      .from("newsletter_subscribers")
      .select("id, is_confirmed")
      .eq("email", cleanEmail)
      .is("unsubscribed_at", null)
      .maybeSingle();

    return NextResponse.json({ isSubscribed: !!(subscriber && subscriber.is_confirmed) });
  } catch (err) {
    return NextResponse.json({ isSubscribed: false });
  }
}

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Adresă de e-mail invalidă." }, { status: 400 });
    }

    // Verificare dacă sistemul este OPRIT / SUSPENDAT din admin
    const { data: statusSettings } = await supabaseAdmin
      .from("site_settings")
      .select("newsletter_paused")
      .eq("id", "global")
      .maybeSingle();

    if (statusSettings?.newsletter_paused) {
      return NextResponse.json(
        { error: "⛔ Abonările și e-mailurile la newsletter sunt temporar SUSPENDATE de către administrator." },
        { status: 403 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const token = crypto.randomUUID();
    const baseUrl = process.env.NEXTAUTH_URL || "https://www.reznex.ro";

    // 1. Verifică în Supabase utilizând clientul Admin (service_role)
    const { data: existingSubscriber, error: selectError } = await supabaseAdmin
      .from("newsletter_subscribers")
      .select("id, is_confirmed")
      .eq("email", cleanEmail)
      .maybeSingle();

    if (selectError && selectError.code !== "PGRST116") {
      console.error("Supabase error select:", selectError);
    }

    if (existingSubscriber && existingSubscriber.is_confirmed) {
      return NextResponse.json(
        { success: true, isAlreadySubscribed: true, message: "Ești deja abonat la newsletter-ul Reznex!" },
        { status: 200 }
      );
    }

    const { error: upsertError } = await supabaseAdmin
      .from("newsletter_subscribers")
      .upsert(
        {
          email: cleanEmail,
          token: token,
          is_confirmed: false,
          subscribed_at: new Date().toISOString(),
          unsubscribed_at: null,
        },
        { onConflict: "email" }
      );

    if (upsertError) {
      console.error("Supabase upsert error:", upsertError);
    }

    // 2. Trimitere e-mail de confirmare (Double Opt-In) prin Resend
    const confirmUrl = `${baseUrl}/api/newsletter/confirm?token=${token}`;

    const htmlContent = `
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirmă abonarea la Reznex Newsletter</title>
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
              <span style="background-color: #fef9c3; color: #854d0e; border: 1px solid #fef08a; font-weight: 800; font-size: 10.5px; padding: 5px 14px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px; display: inline-block;">
                REZNEX NEWSLETTER ⚡
              </span>
            </td>
          </tr>

          <!-- TITLU -->
          <tr>
            <td style="padding-bottom: 16px;">
              <h1 style="color: #0f172a; font-size: 24px; font-weight: 900; margin: 0; line-height: 1.3; letter-spacing: -0.5px;">
                Confirmă abonarea ta la Reznex Newsletter
              </h1>
            </td>
          </tr>

          <!-- TEXT -->
          <tr>
            <td style="padding-bottom: 28px; color: #475569; font-size: 14.5px; font-weight: 500; line-height: 1.65;">
              Ai solicitat abonarea la e-mailurile tehnice Reznex. Pentru a fi sigur că adresa îți aparține și pentru a respecta cele mai înalte standarde de securitate (0% Spam), te rugăm să confirmi apăsând pe butonul de mai jos:
            </td>
          </tr>

          <!-- BUTON CONFIRMARE -->
          <tr>
            <td align="center" style="padding-bottom: 32px;">
              <a href="${confirmUrl}" target="_blank" style="background-color: #0f172a; color: #facc15; font-weight: 900; font-size: 15px; text-decoration: none; padding: 14px 32px; border-radius: 16px; display: inline-block; box-shadow: 0 6px 18px rgba(15, 23, 42, 0.15);">
                Confirmă Abonarea Gratuită →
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

    await resend.emails.send({
      from: "Reznex <contact@reznex.ro>",
      to: [cleanEmail],
      subject: "Confirmă abonarea la Reznex Newsletter ⚡",
      html: htmlContent,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Am trimis un e-mail de confirmare. Verifică-ți caseta poștală!",
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Subscribe API error:", err);
    return NextResponse.json({ error: "A apărut o eroare la trimiterea e-mailului." }, { status: 500 });
  }
}
