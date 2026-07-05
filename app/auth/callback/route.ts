import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  
  // Preluăm originea direct din request (e.g., http://localhost:3000 sau https://www.reznex.ro)
  const origin = url.origin;

  // Stabilim unde redirecționăm utilizatorul după ce creăm sesiunea
  let nextPath = "/";
  if (type === "recovery" || url.searchParams.get("next")?.includes("/account")) {
    nextPath = "/account";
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
                  httpOnly: true,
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
      // Redirect relativ în caz de eroare ca să nu pierdem contextul
      return NextResponse.redirect(
        `${origin}/login?error=callback_failed&details=${encodeURIComponent(authError.message)}`
      );
    }
  }

  // Folosind `origin + nextPath` (URL relativ construit corect), Next.js va injecta cookie-urile în siguranță!
  return NextResponse.redirect(`${origin}${nextPath}`);
}