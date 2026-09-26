import { authenticated, failure, HttpError, uuid, sameOrigin } from '@/lib/security';
import { decryptText } from '@/lib/chat-crypto';
type Context = { params: Promise<{ id: string }> };
async function owned(context: Context) {
  const { client, user } = await authenticated(); const { id } = await context.params;
  if (!uuid(id)) throw new HttpError(400, 'ID invalid.');
  const { data, error } = await client.from('chats').select('id').eq('id', id).eq('user_id', user.id).maybeSingle();
  if (error) throw error; if (!data) throw new HttpError(404, 'Conversație indisponibilă.');
  return { client, user, id };
}
export async function GET(_request: Request, context: Context) {
  try {
    const { client, id } = await owned(context);
    const { data, error } = await client.from('messages').select('id,role,content,created_at').eq('chat_id', id).order('created_at', { ascending: true }).limit(200);
    if (error) throw error;
    return Response.json((data || []).map(m => ({ ...m, content: decryptText(m.content) })), { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) { return failure(error); }
}
export async function DELETE(request: Request, context: Context) {
  try {
    sameOrigin(request); const { client, user, id } = await owned(context);
    const { error } = await client.from('chats').delete().eq('id', id).eq('user_id', user.id);
    if (error) throw error; return Response.json({ success: true });
  } catch (error) { return failure(error); }
}
