import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");
  const baseUrl = process.env.NEXTAUTH_URL || "https://www.reznex.ro";

  if (!token) {
    return NextResponse.redirect(`${baseUrl}/?newsletter_error=missing_token`);
  }

  try {
    const { data: subscriber } = await supabase
      .from("newsletter_subscribers")
      .select("id")
      .eq("token", token)
      .maybeSingle();

    if (subscriber) {
      await supabase
        .from("newsletter_subscribers")
        .update({
          is_confirmed: false,
          unsubscribed_at: new Date().toISOString(),
        })
        .eq("id", subscriber.id);
    }

    return NextResponse.redirect(`${baseUrl}/?newsletter=unsubscribed`);
  } catch (err) {
    console.error("Unsubscribe error:", err);
    return NextResponse.redirect(`${baseUrl}/?newsletter_error=server_error`);
  }
}

