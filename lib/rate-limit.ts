import { createHash } from 'node:crypto';
import { supabaseAdmin } from '@/lib/supabase-admin';
export interface RateLimitOptions { limit?: number; windowMs?: number; }
// Atomic shared counters. A missing migration or unavailable DB never permits an expensive action.
export async function checkRateLimit(identifier: string, options: RateLimitOptions = {}) {
  const windowSeconds = Math.ceil((options.windowMs ?? 60000) / 1000);
  try {
    const { data, error } = await supabaseAdmin.rpc('consume_security_quota', {
      bucket: createHash('sha256').update(identifier).digest('hex'),
      max_requests: options.limit ?? 20, window_seconds: windowSeconds,
    });
    if (error || !data || typeof data.allowed !== 'boolean') throw new Error('Quota unavailable');
    return { success: data.allowed, remaining: Number(data.remaining), resetInSeconds: Number(data.retry_after), unavailable: false };
  } catch { return { success: false, remaining: 0, resetInSeconds: 60, unavailable: true }; }
}
export function getClientIp(request: Request) {
  const header = process.env.VERCEL === '1' ? 'x-vercel-forwarded-for' : process.env.TRUSTED_PROXY_IP_HEADER;
  const value = header ? request.headers.get(header)?.split(',')[0].trim() : undefined;
  return value && /^[0-9a-fA-F:.]{3,64}$/.test(value) ? value : 'untrusted-ingress';
}
