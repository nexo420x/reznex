import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

const COOKIE_DOMAIN = process.env.NEXT_PUBLIC_COOKIE_DOMAIN || undefined;

async function ensureUserProfile(supabase: any, user: any) {
  if (!user) return;

  try {
    // 1. Verificăm dacă profilul există deja în baza de date
    const { data: existingProfile } = await supabase
      .from("profiles")
      .select("id, username")
      .eq("id", user.id)
      .maybeSingle();

    if (existingProfile) return;

    // 2. Extragere username de bază din metadata GitHub sau email
    const meta = user.user_metadata || {};
    const rawHandle = meta.preferred_username || meta.user_name || user.email?.split("@")[0] || "maker";

    // Sanitize conform regulilor Reznex: doar litere, cifre și _
    let cleanHandle = rawHandle.replace(/[^a-zA-Z0-9_]/g, "_").slice(0, 18);
    if (cleanHandle.length < 3) {
      cleanHandle = `maker_${cleanHandle}`;
    }

    // 3. Verificare unicitate strictă pentru a evita coliziunile de username
    let uniqueUsername = cleanHandle;
    let attempt = 1;

    while (attempt <= 10) {
      const { data: collision } = await supabase
        .from("profiles")
        .select("id")
        .eq("username", uniqueUsername)
        .maybeSingle();

      if (!collision) break;

      const randomSuffix = Math.floor(100 + Math.random() * 900);
      uniqueUsername = `${cleanHandle.slice(0, 14)}_${randomSuffix}`;
      attempt++;
    }

    // 4. Inserăm noul profil securizat cu opțiunile prestabilite Reznex
    const githubUserUrl = meta.preferred_username ? `https://github.com/${meta.preferred_username}` : null;

    await supabase.from("profiles").insert({
      id: user.id,
      username: uniqueUsername,
      full_name: meta.full_name || meta.name || null,
      avatar_url: meta.avatar_url || null,
      github_url: githubUserUrl,
      community_role: "Maker",
      is_private: true, // Politica Reznex: Privat în mod prestabilit
      email: user.email,
      role: "user"
    });
  } catch (err) {
    console.error("Eroare la crearea profilului automat pentru GitHub OAuth:", err);
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");

  const origin = url.origin;

  // Corecție dinamică: Citim parametrul 'next' primit în URL. Dacă lipsește, mergem pe prima pagină '/'
  let nextPath = url.searchParams.get("next") || "/";

  // Siguranță suplimentară în caz că Supabase folosește fluxul direct de tip recovery
  if (type === "recovery") {
    nextPath = "/auth/reset-password";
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
        `${origin}/login?error=callback_failed&details=${encodeURIComponent(authError.message)}`
      );
    }

    // După schimbarea codului în sesiune, asigurăm profilul de utilizator
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await ensureUserProfile(supabase, user);
    }
  }

  return NextResponse.redirect(`${origin}${nextPath}`);
}