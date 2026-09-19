import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message, isSuggestion, userId, username } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: "Toate câmpurile sunt obligatorii." },
        { status: 400 }
      );
    }

    const isSug = !!isSuggestion || subject.toLowerCase().includes("sugestie") || subject.toLowerCase().includes("idee");

    const emailSubject = isSug
      ? `💡 [SUGESTIE REZNEX] ${subject} - ${name}`
      : `[Contact Reznex] ${subject} - ${name}`;

    const badgeText = isSug ? "💡 SUGESTIE NOUĂ PLATFORMĂ" : "INBOX NOTIFICATION";
    const headerBorderColor = isSug ? "#facc15" : "#c8f044";
    const accentColor = isSug ? "#facc15" : "#c8f044";

    const userStatusHtml = username || userId
      ? `<div style="display: inline-block; background-color: #fef3c7; border: 1px solid #fcd34d; color: #78350f; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 6px; margin-top: 4px;">
           ✨ Autentificat pe Reznex: @${username || userId}
         </div>`
      : `<div style="display: inline-block; background-color: #f4f4f5; border: 1px solid #e4e4e7; color: #71717a; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 6px; margin-top: 4px;">
           👤 Vizitator Neautentificat
         </div>`;

    await resend.emails.send({
      from: "Reznex Platform <contact@reznex.ro>",
      to: "reznex.contact@gmail.com",
      replyTo: email,
      subject: emailSubject,
      html: `
        <!DOCTYPE html>
        <html lang="ro">
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${emailSubject}</title>
          </head>
          <body style="margin: 0; padding: 40px 16px; background-color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
            
            <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 24px; border: 1px solid #e4e4e7; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.05);">
              
              <!-- HEADER CU STRIP NEON & LOGO -->
              <tr>
                <td style="background-color: #09090b; padding: 24px 32px; border-bottom: 4px solid ${headerBorderColor};">
                  <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                      <td>
                        <span style="font-size: 20px; font-weight: 900; color: #ffffff; letter-spacing: -0.5px;">
                          REZNEX<span style="color: ${accentColor};">.RO</span>
                        </span>
                      </td>
                      <td align="right">
                        <span style="display: inline-block; background-color: rgba(250, 204, 21, 0.15); color: ${accentColor}; border: 1px solid rgba(250, 204, 21, 0.4); font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; padding: 4px 10px; border-radius: 99px;">
                          ${badgeText}
                        </span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- CORP EMAIL -->
              <tr>
                <td style="padding: 32px;">
                  
                  <!-- BANNER TIP SUGESTIE -->
                  ${
                    isSug
                      ? `<div style="background-color: #fffbeb; border: 1px solid #fef3c7; border-radius: 14px; padding: 14px 18px; margin-bottom: 24px; color: #92400e; font-size: 13px; font-weight: 700;">
                          💡 Sugestie de evoluție pentru platforma Reznex! Utilizatorul a propus ideea de mai jos.
                        </div>`
                      : ""
                  }

                  <!-- SUBIECTUL PRINCIPAL -->
                  <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.2px; color: #a1a1aa; margin-bottom: 6px;">
                    Subiect / Categorie
                  </div>
                  <h1 style="font-size: 20px; font-weight: 900; color: #09090b; margin: 0 0 24px 0; letter-spacing: -0.5px; line-height: 1.3;">
                    ${subject}
                  </h1>

                  <!-- GRID EXPEDITOR & DETALII -->
                  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; background-color: #fafafa; border-radius: 16px; border: 1px solid #f4f4f5; padding: 18px;">
                    <tr>
                      <td>
                        <table border="0" cellpadding="0" cellspacing="0" width="100%">
                          <tr>
                            <td width="46" valign="top">
                              <!-- AVATAR INIȚIALĂ -->
                              <div style="width: 40px; height: 40px; background-color: #09090b; color: ${accentColor}; border-radius: 12px; text-align: center; line-height: 40px; font-size: 16px; font-weight: 900; border: 1px solid rgba(250,204,21,0.3);">
                                ${name.charAt(0).toUpperCase()}
                              </div>
                            </td>
                            <td valign="middle">
                              <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #71717a; margin-bottom: 2px;">
                                Trimis de
                              </div>
                              <div style="font-size: 14px; font-weight: 800; color: #09090b;">
                                ${name}
                              </div>
                              <div style="font-size: 12px; font-weight: 500; color: #52525b; margin-top: 2px;">
                                <a href="mailto:${email}" style="color: #09090b; text-decoration: underline; font-weight: 700;">${email}</a>
                              </div>
                              ${userStatusHtml}
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>

                  <!-- CASETA DE MESAJ / SUGESTIE -->
                  <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.2px; color: #a1a1aa; margin-bottom: 8px;">
                    ${isSug ? "Conținut Sugestie & Idei" : "Conținutul Mesajului"}
                  </div>
                  <div style="background-color: #ffffff; border-radius: 16px; padding: 20px; font-size: 14px; color: #18181b; line-height: 1.6; font-weight: 500; white-space: pre-wrap; border: 1px solid #e4e4e7; box-shadow: 0 2px 8px rgba(0,0,0,0.02);">
${message}
                  </div>

                  <!-- BUTON QUICK REPLY -->
                  <div style="margin-top: 28px; text-align: center;">
                    <a href="mailto:${email}?subject=Re: [Reznex] ${encodeURIComponent(subject)}" style="display: inline-block; background-color: #09090b; color: #facc15; font-size: 12px; font-weight: 900; text-decoration: none; padding: 13px 28px; border-radius: 99px; shadow: 0 4px 12px rgba(0,0,0,0.1);">
                      Răspunde direct autorului &rarr;
                    </a>
                  </div>

                </td>
              </tr>

              <!-- FOOTER -->
              <tr>
                <td style="background-color: #fafafa; padding: 16px 32px; border-top: 1px solid #f4f4f5; text-align: center;">
                  <p style="font-size: 11px; font-weight: 600; color: #a1a1aa; margin: 0;">
                    ${isSug ? "Sugestie primită prin pagina /sugestii Reznex.ro" : "Mesaj recepționat prin formularul de contact Reznex.ro"}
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
    console.error("Eroare trimitere email Resend:", err);

    return NextResponse.json(
      { success: false, error: err.message || "Eroare la trimiterea mesajului." },
      { status: 500 }
    );
  }
}