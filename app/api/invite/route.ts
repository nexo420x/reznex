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

    // 1. Verificare Autentificare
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

    // 2. Verificăm dacă are deja UN CONT CONFIRMAT în tabela profiles
    const { data: existingProfile } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("email", cleanEmail)
      .maybeSingle();

    if (existingProfile) {
      return NextResponse.json(
        { error: "Această adresă de e-mail are deja un cont activ pe Reznex." },
        { status: 400 }
      );
    }

    // 3. Verificăm dacă există o invitație veche neacceptată în Auth și o curățăm
    const { data: usersList } = await supabaseAdmin.auth.admin.listUsers();
    const existingAuthUser = usersList?.users?.find(
      (u) => u.email?.toLowerCase() === cleanEmail
    );

    if (existingAuthUser) {
      if (existingAuthUser.email_confirmed_at || existingAuthUser.last_sign_in_at) {
        return NextResponse.json(
          { error: "Această adresă de e-mail are deja un cont activ pe Reznex." },
          { status: 400 }
        );
      }
      // Ștergem user-ul neconfirmat pentru a-i putea re-trimite invitația
      await supabaseAdmin.auth.admin.deleteUser(existingAuthUser.id);
    }

    // 4. Verificare Limită Invitații (24h)
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const { count } = await supabaseAdmin
      .from("invitations")
      .select("*", { count: "exact", head: true })
      .eq("sender_id", user.id)
      .gte("created_at", twentyFourHoursAgo);

    if (count && count >= MAX_INVITES_PER_DAY) {
      return NextResponse.json(
        { error: `Ai atins limita de ${MAX_INVITES_PER_DAY} invitații pe zi.` },
        { status: 429 }
      );
    }

   // 5. Numele expeditorului - Se caută mai întâi full_name, apoi metadata, apoi username
    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("full_name, username")
      .eq("id", user.id)
      .maybeSingle();

    const senderName =
      profile?.full_name?.trim() ||
      user.user_metadata?.full_name?.trim() ||
      profile?.username?.trim() ||
      user.email?.split("@")[0] ||
      "Un membru Reznex";

    // 6. Trimiterea e-mailului de invitație de către Supabase Direct
    const { error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(
      cleanEmail,
      {
        redirectTo: "https://www.reznex.ro/",
        data: {
          senderName: senderName,
          invited_by: senderName,
          friend_name: cleanName,
        },
      }
    );

    if (inviteError) {
      return NextResponse.json({ error: inviteError.message }, { status: 400 });
    }

    // 7. Salvare în log
    await supabaseAdmin.from("invitations").upsert(
      {
        sender_id: user.id,
        invited_email: cleanEmail,
        invited_name: cleanName,
        status: "pending",
        created_at: new Date().toISOString(),
      },
      { onConflict: "invited_email" }
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Eroare trimitere invitație:", err);
    return NextResponse.json({ error: "Eroare internă de server." }, { status: 500 });
  }
}