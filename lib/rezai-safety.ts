// Defense in depth, not a claim to detect every possible secret.
export function redactCredentials(value: string): string {
  return value
    .replace(/-----BEGIN [^-]*PRIVATE KEY-----[\s\S]*?-----END [^-]*PRIVATE KEY-----/g, '[REDACTED PRIVATE KEY]')
    .replace(/\b(?:sk-(?:proj-)?[A-Za-z0-9_-]{16,}|sb_secret_[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9_]{20,}|github_pat_[A-Za-z0-9_]{20,}|eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)\b/g, '[REDACTED TOKEN]')
    .replace(/\b(Bearer)\s+[A-Za-z0-9._~+/-]{12,}/gi, '$1 [REDACTED]')
    .replace(/\b(password|parola|api[_ -]?key|access[_ -]?token|refresh[_ -]?token|service[_ -]?role|client[_ -]?secret|authorization)\s*[:=]\s*["']?[^\s"',;]{4,}["']?/gi, '$1=[REDACTED]');
}

// Shared renderer policy also applies to old saved conversations. Images must not
// contact arbitrary hosts; URLs with query data cannot leak text via generated links.
export function safeRezaiUrl(value: string): string {
  try {
    if (!value.startsWith('/') && !value.startsWith('https://')) return '';
    const url = new URL(value, 'https://www.reznex.ro');
    if (!['reznex.ro', 'www.reznex.ro'].includes(url.hostname) || url.protocol !== 'https:' || url.username || url.password || url.port || url.search || url.hash) return '';
    if (!/^\/[a-zA-Z0-9/_-]*$/.test(url.pathname) || /^\/(api|admin|auth)(\/|$)/.test(url.pathname)) return '';
    return url.pathname;
  } catch { return ''; }
}

