import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  
  const baseUrl = "https://www.reznex.ro";
  
  // Îl trimitem direct la reset-password. Flag-ul verified=true îi spune paginii că serverul a procesat cererea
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
                  domain: ".reznex.ro",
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

    // Schimbăm codul sau token-ul pe o sesiune activă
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
      // Dacă dă eroare, te trimite la login. Adăugăm codul erorii în URL ca să știm exact ce s-a întâmplat
      return NextResponse.redirect(`${baseUrl}/login?error=callback_failed&details=${encodeURIComponent(authError.message)}`);
    }
    
    // AM ȘTERS supabase.auth.signOut() de aici! Odată ce utilizatorul e logat cu succes prin link,
    // îi păstrăm sesiunea intactă ca să își poată scrie noua parolă.
  }

  return NextResponse.redirect(`${baseUrl}${next}`);
}