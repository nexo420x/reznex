import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  
  // Detectăm tipul fluxului direct din parametrii trimiși de Supabase
  const type = url.searchParams.get("type"); // Poate fi 'recovery', 'signup', etc.
  
  // Stabilim destinația corectă:
  // Dacă e 'recovery' (resetare), merge la reset-password. 
  // Dacă e confirmare email (signup), îl trimitem la noua pagină premium /auth/confirmed.
  let next = url.searchParams.get("next");
  if (!next) {
    next = type === "recovery" ? "/auth/reset-password" : "/auth/confirmed";
  }
  
  const origin = url.origin;

  if (code) {
    const cookieStore = await cookies();

    // Creăm un client Supabase dedicat pentru server care știe să scrie cookie-uri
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
              // Server Component-ul a fost randat dinamic, ignorăm erorile de setare a cookie-urilor dacă există middleware
            }
          },
        },
      }
    );

    // Schimbăm codul cu o sesiune și o salvăm automagical în cookie-uri
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error("Auth callback error:", error);
      return NextResponse.redirect(`${origin}/login?error=callback_failed`);
    }

    // Dacă utilizatorul doar își confirmă contul (nu e recovery/resetare),
    // îl deconectăm pe server pentru a preveni logarea automată și a-i cere un login curat.
    if (type !== "recovery") {
      await supabase.auth.signOut();
    }
  }

  // Acum utilizatorul ajunge exact unde trebuie, fără să fie logat forțat pe homepage
  return NextResponse.redirect(`${origin}${next}`);
}