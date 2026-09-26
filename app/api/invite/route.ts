import { supabaseAdmin } from '@/lib/supabase-admin';
import { authenticated, sameOrigin, json, text, email, escapeHtml, limit, failure } from '@/lib/security';
export async function POST(request: Request) {
  try {
    sameOrigin(request); const { user } = await authenticated();
    await limit(request, 'invite-sender', 5, 86400000, user.id);
    const body = await json(request, 2048); const recipient = email(body.email); const name = text(body.friendName, 80);
    await limit(request, 'invite-recipient', 1, 86400000, recipient);
    await limit(request, 'invite-global', 200, 86400000, 'all');
    // Supabase refuses existing accounts. Never delete/recreate someone else's identity.
    const { error } = await supabaseAdmin.auth.admin.inviteUserByEmail(recipient, {
      redirectTo: new URL('/auth/callback', process.env.NEXTAUTH_URL || 'https://www.reznex.ro').href,
      data: { friend_name: escapeHtml(name), senderName: 'Un membru Reznex', invited_by: 'Un membru Reznex' },
    });
    if (!error) await supabaseAdmin.from('invitations').upsert({ sender_id: user.id, invited_email: recipient, invited_name: name, status: 'pending', created_at: new Date().toISOString() }, { onConflict: 'invited_email' });
    // Existing users and new invitations have the same public outcome.
    return Response.json({ success: true, message: 'Dacă adresa poate primi o invitație, aceasta va fi trimisă.' });
  } catch (error) { return failure(error); }
}
