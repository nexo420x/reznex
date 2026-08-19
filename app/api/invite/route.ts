import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_INVITES_PER_DAY = 5;

export async function POST(req: Request) {
  try {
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
            } catch {}
          },
        },
      }
    );

    // 1. Verificare Autentificare Securizată
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (!user || userError) {
      return NextResponse.json(
        { error: "Trebuie să fii autentificat pentru a trimite o invitație." },
        { status: 401 }
      );
    }

    const { email, friendName } = await req.json();
    const cleanEmail = email?.trim().toLowerCase();
    const cleanName = friendName?.trim();

    // 2. Validări de bază
    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Introdu o adresă de e-mail validă." },
        { status: 400 }
      );
    }

    if (!cleanName) {
      return NextResponse.json(
        { error: "Introdu numele prietenului." },
        { status: 400 }
      );
    }

    if (cleanEmail === user.email?.toLowerCase()) {
      return NextResponse.json(
        { error: "Nu îți poți trimite o invitație ție însuți." },
        { status: 400 }
      );
    }

    // 3. Verificare inteligentă: este utilizator ACTIV sau doar o INVITAȚIE neconfirmată?
    const { data: existingProfile } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("email", cleanEmail)
      .maybeSingle();

    if (existingProfile) {
      const { data: authUserData } = await supabaseAdmin.auth.admin.getUserById(
        existingProfile.id
      );

      const authUser = authUserData?.user;

      // Dacă utilizatorul și-a confirmat e-mailul sau s-a logat cel puțin o dată -> CONT ACTIV REAL
      if (authUser && (authUser.email_confirmed_at || authUser.last_sign_in_at)) {
        return NextResponse.json(
          { error: "Această adresă de e-mail are deja un cont activ pe Reznex." },
          { status: 400 }
        );
      }

      // Dacă are doar invitație trimisă anterior, dar NEACCEPTATĂ:
      // Ștergem profilul din tabela 'profiles' mai întâi, ca să nu blocheze Cascade Delete
      if (authUser) {
        await supabaseAdmin.from("profiles").delete().eq("id", authUser.id);
        await supabaseAdmin.auth.admin.deleteUser(authUser.id);
      }
    }

    // 4. Extragere nume sender din profil
    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("username, full_name")
      .eq("id", user.id)
      .maybeSingle();

    const senderName =
      profile?.username ||
      profile?.full_name ||
      user.user_metadata?.full_name ||
      user.email?.split("@")[0] ||
      "Un membru Reznex";

    // 5. Verificare Limită Invitații (24h)
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const { count, error: countError } = await supabaseAdmin
      .from("invitations_log")
      .select("*", { count: "exact", head: true })
      .eq("sender_id", user.id)
      .gte("created_at", twentyFourHoursAgo);

    if (countError) {
      return NextResponse.json(
        { error: "Eroare la verificarea limitei de trimitere." },
        { status: 500 }
      );
    }

    if (count && count >= MAX_INVITES_PER_DAY) {
      return NextResponse.json(
        { error: `Ai atins limita de ${MAX_INVITES_PER_DAY} invitații pe zi.` },
        { status: 429 }
      );
    }

    // 6. Trimitere (sau Re-trimitere) Invitație
    const { error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(
      cleanEmail,
      {
        redirectTo: "https://www.reznex.ro/",
        data: {
          senderName: senderName,
          invited_by: senderName,
          friend_name: cleanName,
          username: cleanName,
          full_name: cleanName,
        },
      }
    );

    if (inviteError) {
      return NextResponse.json({ error: inviteError.message }, { status: 400 });
    }

    // 7. Salvare în log
    await supabaseAdmin.from("invitations_log").insert({
      sender_id: user.id,
      invited_email: cleanEmail,
      invited_name: cleanName,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Eroare trimitere invitație:", err);
    return NextResponse.json({ error: "Eroare internă de server." }, { status: 500 });
  }
}