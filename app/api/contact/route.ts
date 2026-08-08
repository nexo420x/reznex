import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: "Toate câmpurile sunt obligatorii." },
        { status: 400 }
      );
    }

    await resend.emails.send({
      from: "Reznex Contact <contact@reznex.ro>",
      to: "reznex.contact@gmail.com",
      replyTo: email,
      subject: `[Contact Reznex] ${subject} - ${name}`,
      html: `
        <!DOCTYPE html>
        <html lang="ro">
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Mesaj Nou Reznex</title>
          </head>
          <body style="margin: 0; padding: 40px 16px; background-color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
            
            <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 560px; margin: 0 auto; background-color: #ffffff; border-radius: 24px; border: 1px solid #e4e4e7; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.04);">
              
              <!-- HEADER CU STRIP NEON & LOGO -->
              <tr>
                <td style="background-color: #09090b; padding: 24px 32px; border-bottom: 3px solid #c8f044;">
                  <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                      <td>
                        <span style="font-size: 18px; font-weight: 900; color: #ffffff; letter-spacing: -0.5px;">
                          REZNEX<span style="color: #c8f044;">.</span>
                        </span>
                      </td>
                      <td align="right">
                        <span style="display: inline-block; background-color: rgba(200, 240, 68, 0.15); color: #c8f044; border: 1px solid rgba(200, 240, 68, 0.3); font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding: 4px 10px; border-radius: 99px;">
                          INBOX NOTIFICATION
                        </span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- CORP EMAIL -->
              <tr>
                <td style="padding: 32px;">
                  
                  <!-- SUBIECTUL PRINCIPAL -->
                  <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.2px; color: #a1a1aa; margin-bottom: 6px;">
                    Subiect Solicitare
                  </div>
                  <h1 style="font-size: 22px; font-weight: 800; color: #09090b; margin: 0 0 28px 0; letter-spacing: -0.5px; line-height: 1.2;">
                    ${subject}
                  </h1>

                  <!-- GRID EXPEDITOR & DETALII -->
                  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; background-color: #fafafa; border-radius: 16px; border: 1px solid #f4f4f5; padding: 16px;">
                    <tr>
                      <td>
                        <table border="0" cellpadding="0" cellspacing="0" width="100%">
                          <tr>
                            <td width="42" valign="top">
                              <!-- AVATAR INIȚIALĂ -->
                              <div style="width: 36px; height: 36px; background-color: #09090b; color: #c8f044; border-radius: 10px; text-align: center; line-height: 36px; font-size: 14px; font-weight: 900;">
                                ${name.charAt(0).toUpperCase()}
                              </div>
                            </td>
                            <td valign="middle">
                              <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #71717a; margin-bottom: 2px;">
                                Trimis de
                              </div>
                              <div style="font-size: 14px; font-weight: 700; color: #09090b;">
                                ${name}
                              </div>
                              <div style="font-size: 12px; font-weight: 500; color: #52525b; margin-top: 2px;">
                                <a href="mailto:${email}" style="color: #09090b; text-decoration: underline;">${email}</a>
                              </div>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>

                  <!-- CASETA DE MESAJ -->
                  <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.2px; color: #a1a1aa; margin-bottom: 8px;">
                    Conținutul mesajului
                  </div>
                  <div style="background-color: #ffffff; border-radius: 16px; padding: 20px; font-size: 14px; color: #18181b; line-height: 1.6; font-weight: 500; white-space: pre-wrap; border: 1px solid #e4e4e7; box-shadow: 0 2px 8px rgba(0,0,0,0.02);">
${message}
                  </div>

                  <!-- BUTON QUICK REPLY -->
                  <div style="margin-top: 28px; text-align: center;">
                    <a href="mailto:${email}?subject=Re: [Reznex] ${encodeURIComponent(subject)}" style="display: inline-block; background-color: #09090b; color: #ffffff; font-size: 12px; font-weight: 800; text-decoration: none; padding: 12px 24px; border-radius: 99px; shadow: 0 4px 12px rgba(0,0,0,0.1);">
                      Răspunde direct la e-mail &rarr;
                    </a>
                  </div>

                </td>
              </tr>

              <!-- FOOTER -->
              <tr>
                <td style="background-color: #fafafa; padding: 16px 32px; border-top: 1px solid #f4f4f5; text-align: center;">
                  <p style="font-size: 11px; font-weight: 600; color: #a1a1aa; margin: 0;">
                    Mesaj recepționat prin formularul oficial de contact Reznex.
                  </p>
                </td>
              </tr>

            </table>

          </body>
        </html>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (err: any) {
    console.error("Eroare trimitere email:", err);

    return NextResponse.json(
      { success: false, error: err.message || "Eroare la trimiterea mesajului." },
      { status: 500 }
    );
  }
}