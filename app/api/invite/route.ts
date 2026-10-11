import { Resend } from 'resend';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { authenticated, sameOrigin, json, text, email, escapeHtml, limit, failure } from '@/lib/security';

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const { user } = await authenticated();
    await limit(request, 'invite-sender', 5, 86400000, user.id);
    const body = await json(request, 2048);
    const recipient = email(body.email);
    const name = text(body.friendName, 80);
    const english = body.locale === 'en';
    await limit(request, 'invite-recipient', 1, 86400000, recipient);
    await limit(request, 'invite-global', 200, 86400000, 'all');

    // A community invitation is email only. Auth admin invites create users
    // immediately and must never be used here (nor generateLink/createUser).
    const registrationUrl = new URL('/register', process.env.NEXTAUTH_URL || 'https://www.reznex.ro');
    const subject = english ? 'You are invited to Reznex' : 'Ești invitat pe Reznex';
    const greeting = english ? 'Hello' : 'Salut';
    const lead = english
      ? 'A Reznex member invites you to join our engineering community. Create your own account to get started.'
      : 'Un membru Reznex te invită în comunitatea noastră de inginerie. Creează-ți propriul cont pentru a începe.';
    const action = english ? 'Create an account' : 'Creează un cont';
    const note = english
      ? 'This invitation does not create an account. If you are not interested, you can ignore this email.'
      : 'Această invitație nu creează un cont. Dacă nu ești interesat, poți ignora acest email.';
    const { error: mailError } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: 'Reznex <contact@reznex.ro>', to: recipient, subject,
      text: greeting + ', ' + name + '!\n\n' + lead + '\n\n' + action + ': ' + registrationUrl.href + '\n\n' + note + '\n\nREZNEX ENGINEERING NETWORK',
      html: '<div style="max-width:560px;margin:auto;padding:40px 24px;font-family:Arial,sans-serif;color:#1d1d1f"><h1>' + greeting + ', ' + escapeHtml(name) + '!</h1><p>' + lead + '</p><p style="margin:32px 0"><a style="background:#1d1d1f;color:white;padding:14px 24px;border-radius:24px;text-decoration:none" href="' + escapeHtml(registrationUrl.href) + '">' + action + '</a></p><p>' + note + '</p><p style="margin-top:32px;font-size:11px;color:#6e6e73;letter-spacing:2px">REZNEX ENGINEERING NETWORK</p></div>',
    });
    if (mailError) throw new Error('Invitation delivery failed');
    // Invitations remain separate from both auth.users and public.profiles.
    const { error: recordError } = await supabaseAdmin.from('invitations').upsert({
      sender_id: user.id, invited_email: recipient, invited_name: name,
      status: 'pending', created_at: new Date().toISOString(),
    }, { onConflict: 'invited_email' });
    if (recordError) console.error('Invitation tracking failed:', recordError.code);
    return Response.json({ success: true }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) { return failure(error); }
}
