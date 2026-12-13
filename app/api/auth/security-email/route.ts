import { authenticated, sameOrigin, json, text, limit, failure, HttpError } from "@/lib/security";
import { sendAuthSecurityEmail, resolveSignInMethod } from "@/lib/auth-security-email";

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const { client, user } = await authenticated();
    await limit(request, "auth-security-email", 10, 60 * 1000, user.id);
    const body = await json(request, 1024);
    const event = text(body.event, 32);
    if (event !== "signed_in" && event !== "password_changed") {
      throw new HttpError(400, "Eveniment de autentificare invalid.");
    }
    const locale = body.locale === "en" ? "en" : "ro";
    const deviceId = typeof body.deviceId === "string" ? text(body.deviceId, 128) : "";
    if (!user.email) return Response.json({ success: true, sent: false });
    const { data: sessionData } = await client.auth.getSession();
    const result = await sendAuthSecurityEmail({
      event,
      userId: user.id,
      recipient: user.email,
      locale,
      request,
      deviceId,
      userCreatedAt: user.created_at,
      provider: resolveSignInMethod(user, sessionData?.session?.access_token),
      lastSignInAt: user.last_sign_in_at ?? null,
    });
    return Response.json({ success: true, ...result }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return failure(error);
  }
}
