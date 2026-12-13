import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { sameOrigin, json, email, limit, failure } from "@/lib/security";
import { brandedEmail } from "@/lib/email-template";
import { authRequestDetails } from "@/lib/auth-security-email";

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
    const activityDetails = authRequestDetails(request, locale);

    try {
      const { error: mailError } = await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: "Reznex <contact@reznex.ro>",
        to: recipient,
        subject,
        text: `${lead}\n\n${activityDetails.textSummary}\n\n${action}: ${recoveryUrl.toString()}\n\n${note}\n\nREZNEX ENGINEERING NETWORK`,
        html: brandedEmail({
          preheader: locale === "en"
            ? `Password reset requested from ${activityDetails.deviceLabel}.`
            : `Cerere resetare parolă de pe ${activityDetails.deviceLabel}.`,
          eyebrow: locale === "en" ? "Account security" : "Securitate cont",
          title: heading,
          content: `<p style="margin:0">${lead}</p>${activityDetails.markup}<p class="rz-muted" style="margin:20px 0 0;color:#86868b;font-size:13px;line-height:1.6">${note}</p>`,
          action: { label: action, href: recoveryUrl.toString() },
          footer: "REZNEX ENGINEERING NETWORK",
          locale,
        }),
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
