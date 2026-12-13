const FONT_STACK = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Segoe UI', Helvetica, Arial, sans-serif";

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
  secondaryAction?: { label: string; href: string };
  footer?: string;
  locale?: 'ro' | 'en';
};

// Padding prevents Gmail/Apple Mail from pulling body table labels into the inbox preview snippet.
const PREHEADER_PAD = '&#847;&zwnj;&nbsp;'.repeat(28);

/** Email-client-safe, Apple-inspired minimalist Reznex frame with Light & Dark Mode support. */
export function brandedEmail({
  preheader,
  eyebrow,
  title,
  content,
  action,
  secondaryAction,
  footer,
  locale = 'ro',
}: BrandedEmailOptions) {
  const safePreheader = escapeEmailHtml(preheader);
  const safeEyebrow = escapeEmailHtml(eyebrow);
  const safeTitle = escapeEmailHtml(title);
  const actionMarkup = action
    ? `<tr><td style="padding:28px 0 0">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0">
          <tr>
            <td style="padding-right:${secondaryAction ? '16px' : '0'}">
              <a class="rz-btn" href="${escapeEmailHtml(action.href)}" style="display:inline-block;background:#1d1d1f;border-radius:999px;padding:13px 26px;color:#ffffff;font-size:14px;font-weight:600;line-height:18px;letter-spacing:-0.01em;text-decoration:none">${escapeEmailHtml(action.label)}</a>
            </td>
            ${secondaryAction ? `<td><a class="rz-link" href="${escapeEmailHtml(secondaryAction.href)}" style="display:inline-block;color:#1d1d1f;font-size:13px;font-weight:500;line-height:18px;text-decoration:underline;text-underline-offset:3px">${escapeEmailHtml(secondaryAction.label)}</a></td>` : ''}
          </tr>
        </table>
      </td></tr>`
    : '';
  const safeFooter = footer ? escapeEmailHtml(footer) : 'REZNEX ENGINEERING NETWORK';
  const safetyNote = locale === 'en'
    ? 'This is an automated security notification. Replies to this address are not monitored.'
    : 'Acesta este un mesaj automat despre contul tău. Răspunsurile nu sunt monitorizate.';

  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${safeTitle}</title>
<style>
  :root { color-scheme: light dark; supported-color-schemes: light dark; }
  .rz-logo-dark { display: none !important; max-height: 0 !important; overflow: hidden !important; mso-hide: all; }
  @media (prefers-color-scheme: dark) {
    body, .rz-bg { background-color: #09090b !important; color: #f5f5f7 !important; }
    .rz-card { background-color: #121215 !important; border-color: #27272a !important; box-shadow: none !important; }
    .rz-panel { background-color: #18181b !important; }
    .rz-note-box { border-color: #27272a !important; background-color: #121215 !important; }
    .rz-divider { border-bottom-color: #27272a !important; }
    .rz-title, .rz-strong, .rz-link, .rz-footer-title { color: #f5f5f7 !important; }
    .rz-text { color: #d4d4d8 !important; }
    .rz-muted { color: #a1a1aa !important; }
    .rz-btn { background-color: #ffffff !important; color: #09090b !important; }
    .rz-logo-light { display: none !important; max-height: 0 !important; overflow: hidden !important; }
    .rz-logo-dark { display: block !important; max-height: none !important; overflow: visible !important; }
  }
  [data-ogsc] body, [data-ogsc] .rz-bg { background-color: #09090b !important; color: #f5f5f7 !important; }
  [data-ogsc] .rz-card { background-color: #121215 !important; border-color: #27272a !important; }
  [data-ogsc] .rz-panel { background-color: #18181b !important; }
  [data-ogsc] .rz-note-box { border-color: #27272a !important; }
  [data-ogsc] .rz-divider { border-bottom-color: #27272a !important; }
  [data-ogsc] .rz-title, [data-ogsc] .rz-strong, [data-ogsc] .rz-link, [data-ogsc] .rz-footer-title { color: #f5f5f7 !important; }
  [data-ogsc] .rz-text { color: #d4d4d8 !important; }
  [data-ogsc] .rz-muted { color: #a1a1aa !important; }
  [data-ogsc] .rz-btn { background-color: #ffffff !important; color: #09090b !important; }
  [data-ogsc] .rz-logo-light { display: none !important; }
  [data-ogsc] .rz-logo-dark { display: block !important; max-height: none !important; overflow: visible !important; }
</style>
</head>
<body class="rz-bg" style="margin:0;padding:0;background:#f5f5f7;color:#1d1d1f;font-family:${FONT_STACK};-webkit-font-smoothing:antialiased">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;font-size:1px;line-height:1px">${safePreheader}${PREHEADER_PAD}</div>
<table class="rz-bg" role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f5f5f7">
  <tr>
    <td align="center" style="padding:40px 16px 48px">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:580px">
        <tr>
          <td align="center" style="padding:0 0 28px">
            <a href="https://www.reznex.ro" style="display:inline-block;text-decoration:none">
              <img class="rz-logo-light" src="https://www.reznex.ro/email-logo.png" width="132" height="31" alt="Reznex" style="display:block;width:132px;height:auto;border:0">
              <!--[if !mso]><!-->
              <img class="rz-logo-dark" src="https://www.reznex.ro/email-logo-dark.png" width="132" height="31" alt="Reznex" style="display:none;max-height:0;overflow:hidden;width:132px;height:auto;border:0">
              <!--<![endif]-->
            </a>
          </td>
        </tr>
        <tr>
          <td class="rz-card" style="background:#ffffff;border:1px solid #e5e5ea;border-radius:24px;padding:40px 36px 38px;box-shadow:0 2px 12px rgba(0,0,0,0.03)">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
              <tr>
                <td class="rz-muted" style="padding:0 0 10px;color:#86868b;font-size:11px;font-weight:600;line-height:16px;letter-spacing:0.08em;text-transform:uppercase">${safeEyebrow}</td>
              </tr>
              <tr>
                <td class="rz-title" style="padding:0 0 14px;color:#1d1d1f;font-size:28px;font-weight:700;line-height:1.15;letter-spacing:-0.025em">${safeTitle}</td>
              </tr>
              <tr>
                <td class="rz-text" style="color:#424245;font-size:15px;line-height:1.65;letter-spacing:-0.005em">${content}</td>
              </tr>
              ${actionMarkup}
            </table>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:26px 20px 0">
            <p class="rz-footer-title" style="margin:0 0 6px;color:#1d1d1f;font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase">${safeFooter}</p>
            <p class="rz-muted" style="margin:0 0 8px;color:#86868b;font-size:12px;line-height:1.55">${safetyNote}</p>
            <p style="margin:0"><a class="rz-muted" href="https://www.reznex.ro" style="color:#6e6e73;font-size:12px;font-weight:500;text-decoration:none">reznex.ro</a></p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}
