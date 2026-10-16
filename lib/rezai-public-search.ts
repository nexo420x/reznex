import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { searchTerms, type KnowledgeSource } from '@/lib/rezai-knowledge';
import { redactCredentials } from '@/lib/rezai-safety';

export async function searchPublicContent(query: string): Promise<{ status: 'ok' | 'unavailable'; sources: KnowledgeSource[] }> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return { status: 'unavailable', sources: [] };
  // Isolated anonymous client: never forward auth cookies or use service_role.
  const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const terms = searchTerms(query).slice(0, 5);
  const results = await Promise.allSettled([
    { table: 'projects', path: '/projects' },
    { table: 'antennas', path: '/antene' },
  ].map(async source => {
    let request = client.from(source.table).select('title,slug,description').not('slug', 'is', null);
    // Terms contain only normalized ASCII letters/digits, never filter syntax.
    if (terms.length) request = request.or(terms.flatMap(term => [`title.ilike.%${term}%`, `description.ilike.%${term}%`]).join(','));
    const { data, error } = await request.order('created_at', { ascending: false }).limit(8).abortSignal(AbortSignal.timeout(4000));
    if (error) throw new Error('Public content unavailable');
    return (data || []).flatMap(row => {
      if (typeof row.slug !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,160}$/.test(row.slug) || ['wip','new'].includes(row.slug)) return [];
      return [{ path: `${source.path}/${row.slug}`, title: redactCredentials(String(row.title || '').slice(0, 180)), summary: redactCredentials(String(row.description || '').replace(/<[^>]*>/g, ' ').slice(0, 1800)) }];
    });
  }));
  return { status: results.some(r => r.status === 'rejected') ? 'unavailable' : 'ok', sources: results.flatMap(r=>r.status === 'fulfilled' ? r.value : []).slice(0, 12) };
}
