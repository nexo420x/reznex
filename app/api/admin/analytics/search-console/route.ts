import { createSign } from 'node:crypto';
import { verifyAdminServer } from '@/lib/admin-auth';
import { failure, HttpError } from '@/lib/security';

export const dynamic = 'force-dynamic';
const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';

type ServiceAccount = { client_email?: string; private_key?: string };
type SearchRow = { keys: string[]; clicks: number; impressions: number; ctr: number; position: number };

function base64url(value: string | Uint8Array) {
  return Buffer.from(value).toString('base64url');
}

async function accessToken(account: ServiceAccount) {
  if (!account.client_email || !account.private_key) throw new Error('Invalid Search Console service account credentials.');
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64url(JSON.stringify({ iss: account.client_email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 }));
  const unsigned = `${header}.${claim}`;
  const signer = createSign('RSA-SHA256');
  signer.update(unsigned);
  signer.end();
  const assertion = `${unsigned}.${signer.sign(account.private_key.replace(/\\n/g, '\n')).toString('base64url')}`;
  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error('Google authorization failed. Check the service account and Search Console access.');
  const payload = await response.json() as { access_token?: string };
  if (!payload.access_token) throw new Error('Google did not return an access token.');
  return payload.access_token;
}

async function query(token: string, property: string, startDate: string, endDate: string, dimensions: string[]) {
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(property)}/searchAnalytics/query`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ startDate, endDate, dimensions, rowLimit: 250 }),
    cache: 'no-store',
  });
  if (!response.ok) {
    if (response.status === 403 || response.status === 404) throw new Error('Search Console denied access to this property. Verify the property URL and grant the service account read access.');
    throw new Error('Search Console could not return performance data. Try again later.');
  }
  const payload = await response.json() as { rows?: SearchRow[] };
  return payload.rows ?? [];
}

export async function GET() {
  try {
    const auth = await verifyAdminServer();
    if (!auth.isAdmin) throw new HttpError(403, auth.error === 'MFA_REQUIRED' ? 'MFA_REQUIRED' : 'Admin access required.');
    const credentials = process.env.GOOGLE_SEARCH_CONSOLE_SERVICE_ACCOUNT;
    const property = process.env.GOOGLE_SEARCH_CONSOLE_SITE_URL;
    if (!credentials || !property) return Response.json({ configured: false }, { headers: { 'Cache-Control': 'private, no-store' } });

    const account = JSON.parse(credentials) as ServiceAccount;
    const token = await accessToken(account);
    const end = new Date();
    end.setUTCDate(end.getUTCDate() - 3);
    const start = new Date(end);
    start.setUTCDate(start.getUTCDate() - 27);
    const toIso = (date: Date) => date.toISOString().slice(0, 10);
    const startDate = toIso(start);
    const endDate = toIso(end);
    const [daily, queries, pages] = await Promise.all([
      query(token, property, startDate, endDate, ['date']),
      query(token, property, startDate, endDate, ['query']),
      query(token, property, startDate, endDate, ['page']),
    ]);
    const totals = daily.reduce((sum, row) => ({ clicks: sum.clicks + row.clicks, impressions: sum.impressions + row.impressions }), { clicks: 0, impressions: 0 });
    const weightedPosition = daily.reduce((sum, row) => sum + row.position * row.impressions, 0);
    return Response.json({
      configured: true, property, startDate, endDate,
      clicks: totals.clicks, impressions: totals.impressions,
      ctr: totals.impressions ? totals.clicks / totals.impressions : 0,
      position: totals.impressions ? weightedPosition / totals.impressions : 0,
      daily, queries: queries.slice(0, 10), pages: pages.slice(0, 10), updatedAt: new Date().toISOString(),
    }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) { return failure(error); }
}
