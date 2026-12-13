import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { ensureUserProfile } from "@/lib/ensure-user-profile";
import { safeNextPath } from "@/lib/auth-navigation";
import { sendAuthSecurityEmail, resolveSignInMethod } from "@/lib/auth-security-email";
import type { EmailOtpType } from "@supabase/supabase-js";

const COOKIE_DOMAIN = process.env.NEXT_PUBLIC_COOKIE_DOMAIN || undefined;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");

  const origin = url.origin;

  // Resume only a local app destination; account is the default landing page.
  let nextPath = safeNextPath(url.searchParams.get("next"));

  // Siguranță suplimentară în caz că Supabase folosește fluxul direct de tip recovery
  if (type === "recovery" || url.searchParams.get("next") === "/auth/reset-password") {
    nextPath = "/auth/reset-password";
  }

  const validTypes = ["email", "signup", "magiclink", "invite", "recovery", "email_change"];
  const recoveryRequest = type === "recovery" || url.searchParams.get("next") === "/auth/reset-password";
  const failurePath = recoveryRequest
    ? "/auth/reset-password?error=invalid_recovery_link"
    : `/login?error=callback_failed&next=${encodeURIComponent(nextPath)}`;

  // Email security scanners often prefetch links. Never consume a one-time
  // recovery token on GET; the reset page verifies it only after user action.
  if (token_hash && type === "recovery") {
    const recoveryUrl = new URL("/auth/reset-password", origin);
    recoveryUrl.searchParams.set("token_hash", token_hash);
    recoveryUrl.searchParams.set("type", "recovery");
    return NextResponse.redirect(recoveryUrl);
  }

  if (url.searchParams.has("error") || (!code && !token_hash) || (token_hash && !code && (!type || !validTypes.includes(type)))) {
    return NextResponse.redirect(new URL(failurePath, origin));
  }

  if (code || token_hash) {
    const cookieStore = await cookies();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, {
                  ...options,
                  domain: COOKIE_DOMAIN,
                  secure: process.env.NODE_ENV === "production",
                  sameSite: "lax",
                  path: "/",
                })
              );
            } catch {
              // Ignorăm în server components
            }
          },
        },
      }
    );

    let authError = null;
    let accessToken: string | null = null;

    if (code) {
      const { data: sessionData, error } = await supabase.auth.exchangeCodeForSession(code);
      authError = error;
      accessToken = sessionData?.session?.access_token ?? null;
    } else if (token_hash && type) {
      const { data: sessionData, error } = await supabase.auth.verifyOtp({
        token_hash,
        type: type as EmailOtpType,
      });
      authError = error;
      accessToken = sessionData?.session?.access_token ?? null;
    }

    if (authError) {
      console.error("Auth callback error:", authError);
      return NextResponse.redirect(new URL(failurePath, origin));
    }

    // După schimbarea codului în sesiune, asigurăm profilul de utilizator
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.redirect(new URL(failurePath, origin));
    }
    // Recovery only needs an authenticated session to update the password. Do not
    // let profile provisioning failures send a valid recovery link back to login.
    if (user && nextPath !== "/auth/reset-password") {
      try {
        await ensureUserProfile(supabase, user);
      } catch {
        return NextResponse.redirect(`${origin}/login?error=profile_failed&next=${encodeURIComponent(nextPath)}`);
      }

      if (user.email) {
        const localeCookie = cookieStore.get("NEXT_LOCALE")?.value;
        const locale = localeCookie === "en" ? "en" : "ro";
        try {
          await sendAuthSecurityEmail({
            event: "signed_in",
            userId: user.id,
            recipient: user.email,
            locale,
            request,
            deviceId: "",
            userCreatedAt: user.created_at,
            provider: resolveSignInMethod(user, accessToken),
            lastSignInAt: user.last_sign_in_at ?? null,
          });
        } catch (err) {
          console.error("Security login email failed in auth callback:", err instanceof Error ? err.message : "unknown_error");
        }
      }
    }
  }

  return NextResponse.redirect(`${origin}${nextPath}`);
}
