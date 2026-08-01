import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();

    // Verificăm mai întâi dacă avem un user autentificat
    const { data: { user } } = await supabase.auth.getUser();

    let query = supabase.from("chats").select("*");

    // Dacă există un utilizator logat, filtrăm după user_id
    if (user) {
      query = query.eq("user_id", user.id);
    }

    const { data: chats, error } = await query.order("created_at", { ascending: false });

    if (error) {
      console.error("❌ Eroare Supabase GET /api/chats:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log(`✅ S-au găsit ${chats?.length || 0} conversații.`);
    return NextResponse.json(chats || []);
  } catch (err) {
    console.error("❌ Eroare server GET /api/chats:", err);
    return NextResponse.json({ error: "Eroare interna server" }, { status: 500 });
  }
}