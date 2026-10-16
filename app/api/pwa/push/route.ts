import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { pushAdmin, pushConfigured, validPushEndpoint } from "@/lib/push-server";
import { bytes, HttpError, limit } from "@/lib/security";
import { translate } from "@/lib/i18n";
export async function GET() { return NextResponse.json({ configured: pushConfigured(), publicKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || null }); }
export async function POST(request: NextRequest) { return mutate(request, false); }
export async function DELETE(request: NextRequest) { return mutate(request, true); }
async function mutate(request: NextRequest, remove: boolean) {
  if (request.headers.get("origin") !== request.nextUrl.origin) return NextResponse.json({ error: "Origine invalidă." }, { status: 403 });
  const client = await createClient(); const { data: { user } } = await client.auth.getUser();
  if (!user) return NextResponse.json({ error: "Conectează-te întâi." }, { status: 401 });
  if (!pushConfigured()) return NextResponse.json({ error: "Notificările necesită configurarea serverului." }, { status: 503 });
  let body;
  try {
    await limit(request, "push-mutation", 20, 60000, user.id);
    body = JSON.parse((await bytes(request, 4096)).toString("utf8"));
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 400;
    const locale = request.cookies.get("NEXT_LOCALE")?.value === "en" ? "en" : "ro";
    return NextResponse.json({ error: translate(locale, "push.requestRejected", "Cererea nu poate fi procesată. Verifică datele și încearcă din nou mai târziu.") }, { status, headers: { "Cache-Control": "private, no-store" } });
  }
  if (!validPushEndpoint(body?.endpoint)) return NextResponse.json({ error: "Serviciu push incompatibil." }, { status: 400 });
  const admin = pushAdmin();
  if (remove) { const { error } = await admin.from("push_subscriptions").delete().eq("endpoint", body.endpoint).eq("user_id", user.id); return NextResponse.json({ ok: !error }, { status: error ? 503 : 200 }); }
  if (!/^[A-Za-z0-9_-]{80,100}$/.test(body.keys?.p256dh || "") || !/^[A-Za-z0-9_-]{20,30}$/.test(body.keys?.auth || "")) return NextResponse.json({ error: "Chei push invalide." }, { status: 400 });
  const { data: existing, error: readError } = await admin.from("push_subscriptions").select("endpoint").eq("user_id", user.id);
  if (readError) return NextResponse.json({ error: "Rulează migrarea PWA în Supabase înainte de activare." }, { status: 503 });
  if ((existing || []).length >= 5 && !existing?.some(item => item.endpoint === body.endpoint)) return NextResponse.json({ error: "Poți activa notificările pe maximum 5 dispozitive." }, { status: 429 });
  // Transfer the device subscription only after authenticating its current user.
  const { error } = await admin.from("push_subscriptions").upsert({ endpoint: body.endpoint, user_id: user.id, subscription: { endpoint: body.endpoint, keys: body.keys } });
  return NextResponse.json(error ? { error: "Rulează migrarea PWA în Supabase înainte de activare." } : { ok: true }, { status: error ? 503 : 200 });
}
