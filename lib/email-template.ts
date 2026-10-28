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
    ? `<tr><td style="padding:28px 0 8px"><a href="${escapeEmailHtml(action.href)}" style="display:inline-block;background:#facc15;border-radius:999px;padding:14px 23px;color:#18181b;font-size:14px;font-weight:700;line-height:20px;text-decoration:none">${escapeEmailHtml(action.label)} <span aria-hidden="true">&#8594;</span></a></td></tr>`
    : '';
  const safeFooter = footer ? escapeEmailHtml(footer) : 'REZNEX ENGINEERING NETWORK';

  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${safeTitle}</title></head>
<body style="margin:0;padding:0;background:#f4f4f6;color:#1d1d1f;font-family:${FONT_STACK};-webkit-font-smoothing:antialiased">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${safePreheader}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f4f4f6"><tr><td align="center" style="padding:36px 14px 28px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px">
<tr><td align="center" style="padding:0 0 22px"><a href="https://www.reznex.ro" style="text-decoration:none"><img src="https://www.reznex.ro/logo.png" width="132" alt="Reznex" style="display:block;width:132px;max-width:132px;height:auto;border:0"></a></td></tr>
<tr><td style="background:#ffffff;border:1px solid #e5e5e7;border-radius:22px;padding:34px 34px 30px;box-shadow:0 8px 28px rgba(29,29,31,.045)">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
<tr><td style="padding:0 0 12px;color:#8a6400;font-size:10px;font-weight:700;line-height:16px;letter-spacing:1.5px;text-transform:uppercase">${safeEyebrow}</td></tr>
<tr><td style="padding:0 0 12px;color:#1d1d1f;font-size:27px;font-weight:700;line-height:1.18;letter-spacing:-.7px">${safeTitle}</td></tr>
<tr><td style="color:#424245;font-size:15px;line-height:1.65">${content}</td></tr>
${actionMarkup}
</table></td></tr>
<tr><td align="center" style="padding:20px 12px 0;color:#86868b;font-size:10px;line-height:1.6;letter-spacing:1px">${safeFooter}<br><a href="https://www.reznex.ro" style="color:#6e6e73;text-decoration:underline">www.reznex.ro</a></td></tr>
</table></td></tr></table></body></html>`;
}
