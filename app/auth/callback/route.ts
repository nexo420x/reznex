import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { EmailOtpType } from "@supabase/supabase-js";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  
  // Stabilim destinația corectă:
  let next = url.searchParams.get("next");
  if (!next) {
    next = type === "recovery" ? "/auth/reset-password" : "/auth/confirmed";
  }
  
  const origin = url.origin;

  // Dacă avem fie un code, fie un token_hash, procesăm autentificarea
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
                cookieStore.set(name, value, options)
              );
            } catch {
              // Ignorăm erorile în Server Components randate dinamic
            }
          },
        },
      }
    );

    let authError = null;

    if (code) {
      // Cazul standard (ex: OAuth / Google / unele fluxuri clasice)
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      authError = error;
    } else if (token_hash && type) {
      // Cazul securizat pentru Email Templates (ex: Reset Password cu token_hash)
      const { error } = await supabase.auth.verifyOtp({
        token_hash,
        type,
      });
      authError = error;
    }

    if (authError) {
      console.error("Auth callback error:", authError);
      return NextResponse.redirect(`${origin}/login?error=callback_failed`);
    }

    // Dacă utilizatorul doar își confirmă contul (nu e recovery/resetare),
    // îl deconectăm pe server pentru a preveni logarea automată.
    if (type !== "recovery") {
      await supabase.auth.signOut();
    }
  }

  // Utilizatorul ajunge securizat la destinație (ex: /auth/reset-password) cu sesiunea activă în cookie-uri
  return NextResponse.redirect(`${origin}${next}`);
}