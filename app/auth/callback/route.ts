import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  
  const baseUrl = "https://www.reznex.ro";
  const next = "/auth/reset-password?verified=true";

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
        type: type as any,
      });
      authError = error;
    }

    if (authError) {
      console.error("Auth callback error:", authError);
      return NextResponse.redirect(
        `${baseUrl}/login?error=callback_failed&details=${encodeURIComponent(authError.message)}`
      );
    }
  }

  return NextResponse.redirect(`${baseUrl}${next}`);
}