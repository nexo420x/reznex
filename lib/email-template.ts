const FONT_STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

export function escapeEmailHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]!);
}

type BrandedEmailOptions = {
  preheader: string;
  eyebrow: string;
  title: string;
  content: string;
  action?: { label: string; href: string };
  footer?: string;
  locale?: 'ro' | 'en';
};

/** Email-client-safe, inline-styled Reznex frame. Content must already be escaped HTML. */
export function brandedEmail({ preheader, eyebrow, title, content, action, footer, locale = 'ro' }: BrandedEmailOptions) {
  const safePreheader = escapeEmailHtml(preheader);
  const safeEyebrow = escapeEmailHtml(eyebrow);
  const safeTitle = escapeEmailHtml(title);
  const actionMarkup = action
    ? `<tr><td style="padding:28px 0 4px"><a href="${escapeEmailHtml(action.href)}" style="display:inline-block;background:#facc15;border:1px solid #e8b900;border-radius:12px;padding:15px 22px;color:#18181b;font-size:14px;font-weight:700;line-height:20px;text-decoration:none;box-shadow:0 3px 0 #d9a900">${escapeEmailHtml(action.label)} <span aria-hidden="true">&#8594;</span></a></td></tr>`
    : '';
  const safeFooter = footer ? escapeEmailHtml(footer) : 'REZNEX ENGINEERING NETWORK';
  const safetyNote = locale === 'en'
    ? 'This is an automated account message. Replies are not monitored.'
    : 'Acesta este un mesaj automat despre contul tău. Răspunsurile nu sunt monitorizate.';

  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${safeTitle}</title></head>
<body style="margin:0;padding:0;background:#f2f3f5;color:#171719;font-family:${FONT_STACK};-webkit-font-smoothing:antialiased">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${safePreheader}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&nbsp;&zwnj;&nbsp;&zwnj;</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f3f5"><tr><td align="center" style="padding:32px 12px 36px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:620px">
<tr><td style="padding:4px 8px 22px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td align="left"><a href="https://www.reznex.ro" style="display:inline-block;text-decoration:none"><img src="https://www.reznex.ro/email-logo.png" width="144" height="34" alt="Reznex" style="display:block;width:144px;height:auto;border:0"></a></td><td align="right" style="color:#77777e;font-size:10px;font-weight:700;line-height:16px;letter-spacing:1.2px;text-transform:uppercase">${locale === 'en' ? 'ACCOUNT NOTICE' : 'NOTIFICARE CONT'}</td></tr></table></td></tr>
<tr><td style="background:#ffffff;border:1px solid #e3e4e8;border-radius:20px;padding:0;box-shadow:0 12px 36px rgba(24,24,27,.07)">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td style="height:5px;background:#facc15;border-radius:20px 20px 0 0;font-size:0;line-height:0">&nbsp;</td></tr></table>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%">
<tr><td class="email-card" style="padding:36px 38px 34px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
<tr><td style="padding:0 0 13px"><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td style="width:7px;height:7px;background:#eab308;border-radius:50%;font-size:0;line-height:0">&nbsp;</td><td style="padding-left:9px;color:#82620a;font-size:10px;font-weight:750;line-height:15px;letter-spacing:1.35px;text-transform:uppercase">${safeEyebrow}</td></tr></table></td></tr>
<tr><td style="padding:0 0 13px;color:#171719;font-size:29px;font-weight:700;line-height:1.2;letter-spacing:-.8px">${safeTitle}</td></tr>
<tr><td style="color:#45454b;font-size:15px;line-height:1.7">${content}</td></tr>
${actionMarkup}
</table></td></tr></table></td></tr>
<tr><td align="center" style="padding:22px 18px 0;color:#77777e;font-size:10px;line-height:1.7"><span style="font-weight:700;letter-spacing:1.05px">${safeFooter}</span><br><span style="color:#9999a0">${safetyNote}</span><br><a href="https://www.reznex.ro" style="color:#55555c;text-decoration:none">www.reznex.ro</a></td></tr>
</table></td></tr></table></body></html>`;
}
