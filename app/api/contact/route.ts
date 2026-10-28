import { Resend } from 'resend';
import { sameOrigin, json, text, email, escapeHtml, limit, failure } from '@/lib/security';
import { createClient } from '@/lib/supabase/server';
import { brandedEmail, escapeEmailHtml } from '@/lib/email-template';
export async function POST(request: Request) {
  try {
    sameOrigin(request); await limit(request, 'contact', 10, 3600000);
    const body = await json(request, 16000);
    const name = text(body.name, 80), subject = text(body.subject, 160), message = text(body.message, 6000), replyTo = email(body.email);
    const isSuggestion = body.isSuggestion === true;
    await limit(request, 'contact-sender', 5, 3600000, replyTo);
    await limit(request, 'contact-global', 100, 86400000, 'all');
    const client = await createClient(); const { data: { user } } = await client.auth.getUser();
    const identity = user ? `Cont verificat: ${user.id}` : 'Vizitator neautentificat';
    if (!process.env.RESEND_API_KEY) throw new Error('Email service unavailable');
    const { data, error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: 'Reznex Platform <contact@reznex.ro>', to: 'reznex.contact@gmail.com', replyTo,
      subject: `[${isSuggestion ? 'Sugestie' : 'Contact'} Reznex] ${subject.replace(/[\r\n]/g, ' ')}`,
      text: `${identity}\n${name}\n${replyTo}\n\n${message}`,
      html: brandedEmail({
        preheader: `${isSuggestion ? 'Sugestie nouă' : 'Mesaj nou'} de la ${name}`,
        eyebrow: isSuggestion ? 'Feedback comunitate' : 'Mesaj de contact',
        title: subject,
        content: `<p style="margin:0 0 18px;color:#6e6e73;font-size:13px">${escapeEmailHtml(identity)}</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse"><tr><td style="padding:11px 0;border-top:1px solid #eeeef0;color:#6e6e73;font-size:12px;width:76px">Nume</td><td style="padding:11px 0;border-top:1px solid #eeeef0;color:#1d1d1f;font-size:13px;font-weight:600">${escapeHtml(name)}</td></tr><tr><td style="padding:11px 0;border-top:1px solid #eeeef0;color:#6e6e73;font-size:12px">Email</td><td style="padding:11px 0;border-top:1px solid #eeeef0;font-size:13px"><a href="mailto:${escapeEmailHtml(replyTo)}" style="color:#1d1d1f;text-decoration:underline">${escapeHtml(replyTo)}</a></td></tr><tr><td colspan="2" style="padding:18px 16px;border-top:1px solid #eeeef0;background:#f7f7f8;border-radius:12px;color:#333336;font-size:14px;line-height:1.7;white-space:pre-wrap">${escapeHtml(message)}</td></tr></table>`,
        footer: 'REZNEX · INBOX DE ECHIPĂ',
      }),
    });
    if (error) { console.error('Contact email rejected by provider:', error); throw new Error('Mail unavailable'); }
    return Response.json({ success: true, emailId: data?.id ?? null });
  } catch (error) { return failure(error); }
}
