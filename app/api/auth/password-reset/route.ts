import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { sameOrigin, json, email, limit, failure } from "@/lib/security";

const accepted = () => Response.json(
  { success: true },
  { headers: { "Cache-Control": "private, no-store" } },
);

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    await limit(request, "password-reset-ip", 5, 60 * 60 * 1000);

    const body = await json(request, 2048);
    const recipient = email(body.email);
    const locale = body.locale === "en" ? "en" : "ro";
    await limit(request, "password-reset-address", 1, 60 * 1000, recipient);
    await limit(request, "password-reset-global", 300, 24 * 60 * 60 * 1000, "all");

    const callbackUrl = new URL("/auth/callback", request.url);
    callbackUrl.searchParams.set("next", "/auth/reset-password");
    const { data, error } = await supabaseAdmin.auth.admin.generateLink({
      type: "recovery",
      email: recipient,
      options: { redirectTo: callbackUrl.toString() },
    });

    // Keep the response indistinguishable for addresses without an account.
    if (error || !data?.properties?.hashed_token) {
      if (error && !/user.*not found|no user/i.test(error.message)) {
        console.error("Password recovery link generation failed:", error.code || error.name);
      }
      return accepted();
    }

    // Send the token hash straight to our app. It is verified only after the
    // user presses the confirmation button, so email scanners cannot consume it.
    const recoveryUrl = new URL(callbackUrl);
    recoveryUrl.searchParams.set("token_hash", data.properties.hashed_token);
    recoveryUrl.searchParams.set("type", "recovery");

    const subject = locale === "en" ? "Reset your Reznex password" : "Resetează parola Reznex";
    const heading = locale === "en" ? "Choose a new password" : "Alege o parolă nouă";
    const lead = locale === "en"
      ? "We received a request to reset your Reznex account password."
      : "Am primit o cerere de resetare a parolei contului tău Reznex.";
    const action = locale === "en" ? "Continue securely" : "Continuă în siguranță";
    const note = locale === "en"
      ? "If you didn't request this, you can safely ignore this email."
      : "Dacă nu ai cerut resetarea, poți ignora acest email.";

    try {
      const { error: mailError } = await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: "Reznex <contact@reznex.ro>",
        to: recipient,
        subject,
        text: `${lead}\n\n${action}: ${recoveryUrl.toString()}\n\n${note}`,
        html: `<div style="margin:0 auto;max-width:560px;padding:40px 24px;font-family:Arial,sans-serif;color:#18181b"><img src="https://www.reznex.ro/logo.png" alt="Reznex" width="150" style="display:block;margin:0 auto 32px"><h1 style="font-size:26px;line-height:1.2">${heading}</h1><p style="font-size:16px;line-height:1.6;color:#52525b">${lead}</p><p style="margin:32px 0"><a href="${recoveryUrl.toString()}" style="display:inline-block;border-radius:12px;background:#c8f044;padding:15px 24px;color:#111;text-decoration:none;font-weight:700">${action}</a></p><p style="font-size:13px;line-height:1.6;color:#71717a">${note}</p></div>`,
      });
      if (mailError) console.error("Password recovery email delivery failed:", mailError.name || "mail_error");
    } catch {
      console.error("Password recovery email delivery failed: provider unavailable");
    }

    return accepted();
  } catch (error) {
    return failure(error);
  }
}
