import { supabaseAdmin } from '@/lib/supabase-admin';
import { confirmationHash } from '@/lib/newsletter-token';
import { limit, failure, HttpError } from '@/lib/security';
export async function GET(request: Request) {
  try {
    await limit(request, 'newsletter-confirm', 20);
    const token = new URL(request.url).searchParams.get('token') || '';
    if (!/^[a-f0-9]{64}$/.test(token)) throw new HttpError(400, 'Link invalid sau expirat.');
    // Conditional UPDATE consumes the hash atomically: two requests cannot reuse it.
    const { data, error } = await supabaseAdmin.from('newsletter_subscribers').update({ is_confirmed: true, confirmed_at: new Date().toISOString(), confirmation_hash: null, confirmation_expires_at: null }).eq('confirmation_hash', confirmationHash(token)).gt('confirmation_expires_at', new Date().toISOString()).is('unsubscribed_at', null).select('id').maybeSingle();
    if (error) throw error; if (!data) throw new HttpError(400, 'Link invalid sau expirat.');
    return new Response(null, { status: 303, headers: { Location: new URL('/newsletter/confirm?status=success', process.env.NEXTAUTH_URL || 'https://www.reznex.ro').href, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
  } catch (error) { return failure(error); }
}
