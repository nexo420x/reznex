import { Resend } from 'resend';
import { sameOrigin, json, text, email, escapeHtml, limit, failure } from '@/lib/security';
import { createClient } from '@/lib/supabase/server';
export async function POST(request: Request) {
  try {
    sameOrigin(request); await limit(request, 'contact', 3, 3600000);
    const body = await json(request, 16000);
    const name = text(body.name, 80), subject = text(body.subject, 160), message = text(body.message, 6000), replyTo = email(body.email);
    await limit(request, 'contact-sender', 3, 3600000, replyTo);
    await limit(request, 'contact-global', 100, 86400000, 'all');
    const client = await createClient(); const { data: { user } } = await client.auth.getUser();
    const identity = user ? `Cont verificat: ${user.id}` : 'Vizitator neautentificat';
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: 'Reznex Platform <contact@reznex.ro>', to: 'reznex.contact@gmail.com', replyTo,
      subject: `[Contact Reznex] ${subject.replace(/[\r\n]/g, ' ')}`,
      text: `${identity}\n${name}\n${replyTo}\n\n${message}`,
      html: `<h1>${escapeHtml(subject)}</h1><p>${escapeHtml(identity)}</p><p>${escapeHtml(name)} — ${escapeHtml(replyTo)}</p><pre style="white-space:pre-wrap">${escapeHtml(message)}</pre>`,
    });
    if (error) throw new Error('Mail unavailable'); return Response.json({ success: true });
  } catch (error) { return failure(error); }
}
