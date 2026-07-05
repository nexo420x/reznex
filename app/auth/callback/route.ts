import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { EmailOtpType } from "@supabase/supabase-js";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  
  // 1. CORECTURĂ RUTĂ: Ne asigurăm că ruta duce exact unde ai tu pagina (ex: /reset-password)
  // Adăugăm și un query param `?verified=true` ca pagina să știe că sesiunea e deja creată de server
  let next = url.searchParams.get("next");
  if (!next) {
    next = type === "recovery" ? "/reset-password?verified=true" : "/auth/confirmed";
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
                cookieStore.set(name, value, options)
              );
            } catch {
              // Ignorăm în Server Components dinamice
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
      // Redirecționăm la login cu mesaj clar dacă token-ul a expirat deja între timp
      return NextResponse.redirect(`${origin}/login?error=link_expired`);
    }

    if (type !== "recovery") {
      await supabase.auth.signOut();
    }
  }

  // Trimitem utilizatorul pe pagina ta curată de resetare
  return NextResponse.redirect(`${origin}${next}`);
}