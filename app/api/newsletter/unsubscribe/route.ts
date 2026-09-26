import { supabaseAdmin } from '@/lib/supabase-admin';
import { verifyUnsubscribe } from '@/lib/newsletter-token';
import { limit, failure, HttpError } from '@/lib/security';
export async function GET(request: Request) {
  try {
    await limit(request, 'newsletter-unsubscribe', 20);
    const id = verifyUnsubscribe(new URL(request.url).searchParams.get('token') || '');
    if (!id) throw new HttpError(400, 'Link invalid.');
    const { error } = await supabaseAdmin.from('newsletter_subscribers').update({ is_confirmed: false, unsubscribed_at: new Date().toISOString(), confirmation_hash: null, confirmation_expires_at: null }).eq('id', id);
    if (error) throw error;
    return new Response(null, { status: 303, headers: { Location: new URL('/newsletter/unsubscribe?status=success', process.env.NEXTAUTH_URL || 'https://www.reznex.ro').href, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
  } catch (error) { return failure(error); }
}
