import { verifyAdminServer } from '@/lib/admin-auth';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { failure, HttpError } from '@/lib/security';

export const dynamic = 'force-dynamic';
type Visit = { path: string; referrer: string | null; country: string | null; device_type: string | null; visitor_id: string | null; created_at: string };
type Created = { created_at: string };
const MAX_ROWS = 50_000;

function group(rows: Visit[], field: 'path' | 'referrer' | 'country' | 'device_type', limit = 10) {
  const values = new Map<string, number>();
  for (const row of rows) {
    const key = row[field]?.trim() || 'Unknown';
    values.set(key, (values.get(key) ?? 0) + 1);
  }
  return [...values].map(([key, value]) => ({ key, value })).sort((a, b) => b.value - a.value).slice(0, limit);
}

async function readRecentRows(table: 'analytics_visits' | 'profiles' | 'projects', from: string) {
  const rows: (Created | Visit)[] = [];
  const pageSize = 1000;
  for (let offset = 0; offset < MAX_ROWS; offset += pageSize) {
    const columns = table === 'analytics_visits' ? 'path,referrer,country,device_type,visitor_id,created_at' : 'created_at';
    const { data, error } = await supabaseAdmin.from(table).select(columns).gte('created_at', from).order('created_at', { ascending: false }).range(offset, offset + pageSize - 1);
    if (error) throw error;
    const page = (data ?? []) as unknown as (Created | Visit)[];
    rows.push(...page);
    if (page.length < pageSize) return { rows, truncated: false };
  }
  return { rows, truncated: true };
}

export async function GET(request: Request) {
  try {
    const auth = await verifyAdminServer();
    if (!auth.isAdmin) throw new HttpError(403, auth.error === 'MFA_REQUIRED' ? 'MFA_REQUIRED' : 'Admin access required.');
    const requested = Number(new URL(request.url).searchParams.get('days') ?? 7);
    const days = requested === 30 ? 30 : 7;
    const now = new Date();
    const start = new Date(now);
    start.setUTCHours(0, 0, 0, 0);
    start.setUTCDate(start.getUTCDate() - days + 1);
    const from = start.toISOString();
    const [visitResult, userResult, projectResult] = await Promise.all([
      readRecentRows('analytics_visits', from), readRecentRows('profiles', from), readRecentRows('projects', from),
    ]);
    const visits = visitResult.rows as Visit[];
    const users = userResult.rows as Created[];
    const projects = projectResult.rows as Created[];
    const daily = Array.from({ length: days }, (_, index) => {
      const date = new Date(start);
      date.setUTCDate(date.getUTCDate() + index);
      const key = date.toISOString().slice(0, 10);
      return { date: key, visits: visits.filter((row) => row.created_at.slice(0, 10) === key).length, signups: users.filter((row) => row.created_at.slice(0, 10) === key).length, projects: projects.filter((row) => row.created_at.slice(0, 10) === key).length };
    });
    const visitorIds = new Set(visits.flatMap((row) => row.visitor_id ? [row.visitor_id] : []));
    return Response.json({
      period: days, pageViews: visits.length, visitors: visitorIds.size,
      visitorsWithId: visits.filter((row) => row.visitor_id).length, visitsWithoutId: visits.filter((row) => !row.visitor_id).length,
      signups: users.length, projects: projects.length, daily,
      paths: group(visits, 'path'), referrers: group(visits, 'referrer'), countries: group(visits, 'country', 5), devices: group(visits, 'device_type', 5),
      updatedAt: now.toISOString(), truncated: visitResult.truncated || userResult.truncated || projectResult.truncated,
    }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) { return failure(error); }
}
