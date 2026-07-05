import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { EmailOtpType } from "@supabase/supabase-js";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  
  // URL-ul de bază al site-ului tău în producție
  const baseUrl = "https://www.reznex.ro";
  
  // FORȚĂM destinația finală direct aici. Indiferent unde vrea Supabase să ne trimită,
  // dacă tipul este 'recovery' (resetare), îl trimitem direct la pagina cu formularul.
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
                  domain: ".reznex.ro", // Permite citirea pe ambele variante (cu sau fără www)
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
      return NextResponse.redirect(`${baseUrl}/login?error=link_expired`);
    }

    // Dacă utilizatorul nu este pe flux de resetare, îi dăm logout (pentru confirmări simple de email)
    if (type !== "recovery") {
      await supabase.auth.signOut();
    }
  }

  // Aici se întâmplă magia: Îl obligăm să meargă la https://www.reznex.ro/auth/reset-password?verified=true
  return NextResponse.redirect(`${baseUrl}${next}`);
}