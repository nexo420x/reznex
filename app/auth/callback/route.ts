import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { EmailOtpType } from "@supabase/supabase-js";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  
  // STRUCTURA TA: Corectăm destinația implicită către /auth/reset-password
  let next = url.searchParams.get("next");
  if (!next) {
    next = type === "recovery" ? "/auth/reset-password?verified=true" : "/auth/confirmed";
  } else if (next === "/auth/reset-password" && !next.includes("verified=true")) {
    next = "/auth/reset-password?verified=true";
  }
  
  const origin = url.origin;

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
                  httpOnly: true,
                  secure: true,
                  sameSite: "lax",
                  path: "/",
                })
              );
            } catch {
              // Ignorăm în server components dinamice
            }
          },
        },
      }
    );

    let authError = null;

    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      authError = error;
    } else if (token_hash && type) {
      const { error } = await supabase.auth.verifyOtp({
        token_hash,
        type,
      });
      authError = error;
    }

    if (authError) {
      console.error("Auth callback error:", authError);
      return NextResponse.redirect(`${origin}/login?error=link_expired`);
    }

    if (type !== "recovery") {
      await supabase.auth.signOut();
    }
  }

  return NextResponse.redirect(`${origin}${next}`);
}