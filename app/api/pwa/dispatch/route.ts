import { NextRequest, NextResponse } from "next/server";
import webpush from "web-push";
import { timingSafeEqual } from "node:crypto";
import { pushAdmin, pushConfigured, validPushEndpoint } from "@/lib/push-server";
export const runtime = "nodejs";
export const maxDuration = 60;
export async function POST(request: NextRequest) {
  const secret = process.env.PWA_CRON_SECRET;
  const received = Buffer.from(request.headers.get("authorization") || ""); const expected = Buffer.from(`Bearer ${secret}`);
  if (!secret || received.length !== expected.length || !timingSafeEqual(received, expected)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!pushConfigured()) return NextResponse.json({ error: "Push unconfigured" }, { status: 503 });
  webpush.setVapidDetails(process.env.VAPID_SUBJECT!, process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!, process.env.VAPID_PRIVATE_KEY!);
  const admin = pushAdmin();
  // A reminder sweep is optional and must not block event delivery.
  const { error: reminderError } = await admin.rpc("enqueue_workshop_engagement");
  if (reminderError) console.error("PWA engagement enqueue failed", reminderError.code);
  const { data: queue, error } = await admin.rpc("claim_workshop_notifications");
  if (error) return NextResponse.json({ error: "Queue unavailable" }, { status: 503 });
  let processed = 0;
  await Promise.all((queue || []).map(async (event: { id: string; user_id: string; kind: string; title: string; body: string; url: string }) => {
    const [{ data: prefs, error: prefError }, { data: subscriptions, error: subError }] = await Promise.all([admin.from("push_preferences").select("replies,projects,likes,engagement").eq("user_id", event.user_id).maybeSingle(), admin.from("push_subscriptions").select("endpoint,subscription").eq("user_id", event.user_id)]);
    if (prefError || subError) return;
    let failed = false;
    const preference = event.kind === "engagement"
      ? prefs?.engagement === true
      : prefs?.[event.kind as "replies" | "projects" | "likes"] !== false;
    if (preference) await Promise.all((subscriptions || []).map(async subscription => {
      if (!validPushEndpoint(subscription.endpoint)) return;
      try { await webpush.sendNotification(subscription.subscription, JSON.stringify({ id: event.id, title: event.title, body: event.body, url: event.url }), { TTL: 3600, timeout: 5000 }); }
      catch (error) { const code = (error as { statusCode?: number }).statusCode; if (code === 404 || code === 410) await admin.from("push_subscriptions").delete().eq("endpoint", subscription.endpoint); else failed = true; }
    }));
    if (!failed) { await admin.from("workshop_notifications").update({ delivered_at: new Date().toISOString(), lease_until: null }).eq("id", event.id); processed++; }
  }));
  return NextResponse.json({ processed });
}
