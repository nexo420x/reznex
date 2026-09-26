import { authenticated, failure } from '@/lib/security';
import { decryptTitle } from '@/lib/chat-crypto';
export async function GET() {
  try {
    const { client, user } = await authenticated();
    const { data, error } = await client.from('chats').select('id,title,created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(50);
    if (error) throw error;
    return Response.json((data || []).map(chat => ({ ...chat, title: decryptTitle(chat.title) })), { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) { return failure(error); }
}
