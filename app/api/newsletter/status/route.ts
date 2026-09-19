import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("newsletter_paused")
      .eq("id", "global")
      .maybeSingle();

    if (error) {
      console.warn("Could not fetch site_settings.newsletter_paused:", error.message);
      return NextResponse.json({ isPaused: false });
    }

    return NextResponse.json({ isPaused: !!data?.newsletter_paused });
  } catch (err) {
    console.error("Newsletter status GET error:", err);
    return NextResponse.json({ isPaused: false });
  }
}

export async function POST(req: Request) {
  try {
    const { isPaused } = await req.json();

    const { data: existing } = await supabase
      .from("site_settings")
      .select("id")
      .eq("id", "global")
      .maybeSingle();

    if (!existing) {
      const { error: insertErr } = await supabase.from("site_settings").insert({
        id: "global",
        newsletter_paused: !!isPaused,
      });
      if (insertErr) {
        console.error("Error inserting site_settings row:", insertErr);
        return NextResponse.json({ error: insertErr.message }, { status: 500 });
      }
    } else {
      const { error: updateErr } = await supabase
        .from("site_settings")
        .update({ newsletter_paused: !!isPaused })
        .eq("id", "global");

      if (updateErr) {
        console.error("Error updating site_settings:", updateErr);
        return NextResponse.json({ error: updateErr.message }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true, isPaused: !!isPaused });
  } catch (err: any) {
    console.error("Newsletter status POST error:", err);
    return NextResponse.json({ error: "Eroare la schimbarea stării." }, { status: 500 });
  }
}

