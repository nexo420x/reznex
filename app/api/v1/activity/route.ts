import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { hashApiKey } from '@/lib/api-key';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

// ─── Headers CORS universale pentru apeluri din site-uri externe ────────────────
const corsHeaders = {
  'Cache-Control': 'private, no-store',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-API-Key',
  'Access-Control-Max-Age': '86400',
};

// ─── OPTIONS: Suport CORS Preflight ─────────────────────────────────────────────
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

// ─── GET: Preluarea activității publice a utilizatorului ────────────────────────
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const clientIp = getClientIp(req);

    // Rate Limiting: Max 120 cereri per minut per IP pentru API public
    const rl = await checkRateLimit(`v1-activity-${clientIp}`, { limit: 120, windowMs: 60 * 1000 });
    if (!rl.success) {
      return NextResponse.json(
        {
          success: false,
          error: `Rată de cereri depășită. Reîncearcă în ${rl.resetInSeconds} secunde.`,
        },
        { status: 429, headers: corsHeaders }
      );
    }

    // 1. Extragerea cheii API din Header sau Query Param
    let rawApiKey = '';
    const authHeader = req.headers.get('authorization') || '';
    if (authHeader.toLowerCase().startsWith('bearer ')) {
      rawApiKey = authHeader.slice(7).trim();
    } else if (req.headers.get('x-api-key')) {
      rawApiKey = (req.headers.get('x-api-key') || '').trim();
    }

    if (!rawApiKey || rawApiKey.length > 256) {
      return NextResponse.json(
        {
          success: false,
          error: 'Lipsește cheia API. Trimite header-ul `Authorization: Bearer rzx_live_...` sau `X-API-Key`.',
          help: 'Generează o cheie gratuită pe https://www.reznex.ro/api-key',
        },
        { status: 401, headers: corsHeaders }
      );
    }

    // 2. Validarea cheii în baza de date prin SHA-256 Hash
    const keyHash = hashApiKey(rawApiKey);
    const { data: keyRecord, error: keyError } = await supabaseAdmin
      .from('user_api_keys')
      .select('id, user_id, name, scopes, is_active')
      .eq('key_hash', keyHash)
      .maybeSingle();

    if (keyError || !keyRecord || !keyRecord.is_active) {
      return NextResponse.json(
        {
          success: false,
          error: 'Cheie API invalidă sau revocată.',
          help: 'Verifică dacă ai copiat cheia corect sau generează una nouă pe https://www.reznex.ro/api-key',
        },
        { status: 401, headers: corsHeaders }
      );
    }

    const userId = keyRecord.user_id;
    const scopes: string[] = Array.isArray(keyRecord.scopes) && keyRecord.scopes.every((s: unknown) => typeof s === 'string' && ['profile','projects','antennas','memes'].includes(s)) ? keyRecord.scopes : [];
    const limitParam = parseInt(url.searchParams.get('limit') || '20', 10);
    const limit = Math.min(Math.max(1, isNaN(limitParam) ? 20 : limitParam), 50);

    // Actualizare timestamp `last_used_at`
    await supabaseAdmin
      .from('user_api_keys')
      .update({ last_used_at: new Date().toISOString() })
      .eq('id', keyRecord.id);

    // 3. Preluare Profil Utilizator
    const { data: profile, error: profileErr } = await supabaseAdmin
      .from('profiles')
      .select('username, full_name, avatar_url, bio, callsign, location, github_url, website_url, skills, community_role, created_at')
      .eq('id', userId)
      .maybeSingle();

    if (profileErr || !profile) {
      return NextResponse.json(
        { success: false, error: 'Profilul utilizatorului asociat nu a putut fi găsit.' },
        { status: 404, headers: corsHeaders }
      );
    }

    const baseUrl = process.env.NEXTAUTH_URL || 'https://www.reznex.ro';
    const profileUrl = `${baseUrl}/profile/${profile.username || userId}`;

    // 4. Interogare Proiecte (dacă scope-ul 'projects' este bifat)
    let projectsData: any[] = [];
    let totalProjects = 0;
    if (scopes.includes('projects')) {
      const { data: projects, count, error: projError } = await supabaseAdmin
        .from('projects')
        .select('*', { count: 'exact' })
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (projError) {
        console.error('Eroare interogare proiecte API v1:', projError);
      }

      if (projects) {
        projectsData = projects.map((p) => ({
          id: p.id,
          title: p.title,
          slug: p.slug,
          description: p.description,
          category: p.category,
          difficulty: p.difficulty || null,
          duration: p.duration || null,
          image_url: p.image_url || null,
          gallery: p.gallery || [],
          materials: p.materials || [],
          electronic_components: p.electronic_components || [],
          links: p.links || [],
          code: p.code || null,
          diagram_url: p.diagram_url || null,
          likes_count: p.likes_count || 0,
          created_at: p.created_at,
          url: `${baseUrl}/projects/${p.slug || p.id}`,
        }));
      }
      totalProjects = count !== null && count !== undefined ? count : projectsData.length;
    }

    // 5. Interogare Antene & Echipamente RF (dacă scope-ul 'antennas' este bifat)
    let antennasData: any[] = [];
    let totalAntennas = 0;
    if (scopes.includes('antennas')) {
      const { data: antennas, count, error: antError } = await supabaseAdmin
        .from('antennas')
        .select('*', { count: 'exact' })
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (antError) {
        console.error('Eroare interogare antene API v1:', antError);
      }

      if (antennas) {
        antennasData = antennas.map((a) => ({
          id: a.id,
          title: a.title,
          slug: a.slug,
          description: a.description,
          images: a.images || [],
          location: a.location || null,
          frequency: a.frequency || null,
          band: a.band || null,
          antenna_type: a.antenna_type || null,
          likes_count: a.likes_count || 0,
          created_at: a.created_at,
          url: `${baseUrl}/antene/${a.slug || a.id}`,
        }));
      }
      totalAntennas = count !== null && count !== undefined ? count : antennasData.length;
    }

    // 6. Construire Răspuns Structurat
    const responsePayload: any = {
      success: true,
      user: {
        username: profile.username || 'Maker',
        full_name: profile.full_name || null,
        avatar_url: profile.avatar_url || null,
        bio: profile.bio || null,
        callsign: profile.callsign || null,
        location: profile.location || null,
        github_url: profile.github_url || null,
        website_url: profile.website_url || null,
        skills: profile.skills || [],
        community_role: profile.community_role || 'Maker',
        profile_url: profileUrl,
        member_since: profile.created_at || null,
      },
      stats: {
        total_projects: totalProjects,
        total_antennas: totalAntennas,
      },
      data: {},
      meta: {
        api_key_name: keyRecord.name,
        scopes,
        generated_at: new Date().toISOString(),
        powered_by: 'Reznex Maker Platform (https://www.reznex.ro)',
      },
    };

    if (!scopes.includes('profile')) delete responsePayload.user;
    if (scopes.includes('projects')) {
      responsePayload.data.projects = projectsData;
    }
    if (scopes.includes('antennas')) {
      responsePayload.data.antennas = antennasData;
    }

    return NextResponse.json(responsePayload, {
      status: 200,
      headers: {
        ...corsHeaders,
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (err: any) {
    console.error('API v1 Activity Error:', err);
    return NextResponse.json(
      { success: false, error: 'Eroare internă de procesare a cererii.' },
      { status: 500, headers: corsHeaders }
    );
  }
}

