import { Resend } from 'resend';
import { randomUUID } from 'node:crypto';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { authenticated, sameOrigin, json, email, limit, failure } from '@/lib/security';
import { newConfirmation } from '@/lib/newsletter-token';
const accepted = () => Response.json({ success: true, message: 'Dacă este necesară confirmarea, vei primi un e-mail. Verifică și folderul spam.' }, { headers: { 'Cache-Control': 'no-store' } });
export async function GET() {
  try {
    const { user } = await authenticated();
    const { data, error } = await supabaseAdmin.from('newsletter_subscribers').select('is_confirmed').eq('email', user.email!.toLowerCase()).is('unsubscribed_at', null).maybeSingle();
    if (error) throw error; return Response.json({ isSubscribed: !!data?.is_confirmed }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) { return failure(error); }
}
export async function POST(request: Request) {
  try {
    sameOrigin(request); await limit(request, 'subscribe-ip', 5, 3600000);
    const body = await json(request, 1024); const recipient = email(body.email);
    await limit(request, 'subscribe-address', 1, 600000, recipient);
    await limit(request, 'subscribe-global', 300, 86400000, 'all');
    const { data: settings, error: settingsError } = await supabaseAdmin.from('site_settings').select('newsletter_paused').eq('id', 'global').single();
    if (settingsError) throw settingsError; if (settings.newsletter_paused) return accepted();
    const { data: existing, error: readError } = await supabaseAdmin.from('newsletter_subscribers').select('is_confirmed,unsubscribed_at').eq('email', recipient).maybeSingle();
    if (readError) throw readError;
    if (existing?.is_confirmed && !existing.unsubscribed_at) return accepted();
    const confirmation = newConfirmation();
    const { error } = await supabaseAdmin.from('newsletter_subscribers').upsert({ email: recipient, token: randomUUID(), confirmation_hash: confirmation.hash, confirmation_expires_at: confirmation.expires, is_confirmed: false, subscribed_at: new Date().toISOString(), unsubscribed_at: null }, { onConflict: 'email' });
    if (error) throw error;
    const url = new URL('/api/newsletter/confirm', process.env.NEXTAUTH_URL || 'https://www.reznex.ro'); url.searchParams.set('token', confirmation.token);
    const { error: mailError } = await new Resend(process.env.RESEND_API_KEY).emails.send({ from: 'Reznex <contact@reznex.ro>', to: recipient, subject: 'Confirmă abonarea Reznex', text: `Confirmă abonarea în următoarea oră: ${url.href}`, html: `<p>Confirmă abonarea la Reznex în următoarea oră.</p><a href="${url.href}">Confirmă abonarea</a>` });
    if (mailError) throw new Error('Mail unavailable'); return accepted();
  } catch (error) { return failure(error); }
}
