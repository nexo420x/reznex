import { sameOrigin, json, failure, HttpError } from '@/lib/security';
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { generateRawApiKey, hashApiKey, formatKeyMasked, VALID_SCOPES } from '@/lib/api-key';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

// ─── GET: Preluarea cheilor API ale utilizatorului logat ─────────────────────────
export async function GET(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Neautorizat. Te rugăm să te autentifici.' }, { status: 401 });
    }

    const { data: keys, error: dbError } = await supabaseAdmin
      .from('user_api_keys')
      .select('id, name, key_prefix, scopes, is_active, last_used_at, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (dbError) {
      console.error('Eroare la preluarea cheilor API:', dbError);
      return NextResponse.json({ error: 'Eroare la preluarea cheilor API.' }, { status: 500 });
    }

    return NextResponse.json({ keys: keys || [] });
  } catch (err: any) {
    console.error('API Keys GET Error:', err);
    return failure(err);
  }
}

// ─── POST: Generarea unui API Key nou ───────────────────────────────────────────
export async function POST(req: Request) {
  try {
    sameOrigin(req);
    // Rate Limiting: Max 10 chei generate per minut per IP
    const clientIp = getClientIp(req);
    const rl = await checkRateLimit(`apikey-generate-${clientIp}`, { limit: 10, windowMs: 60 * 1000 });
    if (!rl.success) {
      return NextResponse.json(
        { error: `Prea multe cereri de generare. Așteaptă ${rl.resetInSeconds} secunde.` },
        { status: 429 }
      );
    }

    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Neautorizat. Te rugăm să te autentifici.' }, { status: 401 });
    }

    // Verificăm numărul maxim de chei active per utilizator (maxim 10 chei)
    const { count, error: countErr } = await supabaseAdmin
      .from('user_api_keys')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('is_active', true);

    if (countErr) throw new Error('Database unavailable');
    if ((count || 0) >= 10) {
      return NextResponse.json(
        { error: 'Ai atins limita maximă de 10 chei API active. Te rugăm să revoci o cheie veche înainte de a genera una nouă.' },
        { status: 400 }
      );
    }

    const body = await json(req, 2048);
    const keyName = (typeof body.name === 'string' ? body.name : 'Personal Portfolio Key').trim().slice(0, 50);
    if (body.scopes !== undefined && (!Array.isArray(body.scopes) || body.scopes.some(s => typeof s !== 'string' || !VALID_SCOPES.includes(s as any)))) throw new HttpError(400, 'Permisiuni invalide.');
    const rawScopes = Array.isArray(body.scopes) ? body.scopes : ['projects', 'antennas', 'profile'];
    
    // Filtrăm doar permisiunile valide
    const scopes = rawScopes.filter((s: string) => VALID_SCOPES.includes(s as any));
    if (scopes.length === 0) {
      throw new HttpError(400, 'Selectează o permisiune validă.');
    }

    // Generăm cheia brută și hash-ul SHA-256
    const rawApiKey = generateRawApiKey();
    const keyHash = hashApiKey(rawApiKey);
    const keyPrefix = formatKeyMasked(rawApiKey);

    // Salvăm doar hash-ul și metadatele în baza de date
    const { data: insertedKey, error: insertError } = await supabaseAdmin
      .from('user_api_keys')
      .insert({
        user_id: user.id,
        name: keyName,
        key_hash: keyHash,
        key_prefix: keyPrefix,
        scopes,
        is_active: true,
      })
      .select('id, name, key_prefix, scopes, is_active, created_at')
      .single();

    if (insertError) {
      console.error('Eroare la salvarea cheii API în Supabase:', insertError);
      return NextResponse.json({ error: 'Eroare la salvarea cheii API în baza de date.' }, { status: 500 });
    }

    // Returnăm cheia RAW o singură dată către utilizator
    return NextResponse.json({
      success: true,
      apiKey: rawApiKey,
      keyInfo: insertedKey,
    });
  } catch (err: any) {
    console.error('API Keys POST Error:', err);
    return failure(err);
  }
}

// ─── DELETE: Revocarea / Ștergerea unei chei API ────────────────────────────────
export async function DELETE(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Neautorizat.' }, { status: 401 });
    }

    sameOrigin(req);
    const { keyId } = await json(req, 1024);
    if (!keyId) {
      return NextResponse.json({ error: 'ID-ul cheii lipsește.' }, { status: 400 });
    }

    // Ștergem cheia dacă aparține utilizatorului logat
    const { error: deleteError } = await supabaseAdmin
      .from('user_api_keys')
      .delete()
      .eq('id', keyId)
      .eq('user_id', user.id);

    if (deleteError) {
      console.error('Eroare la ștergerea cheii API:', deleteError);
      return NextResponse.json({ error: 'Nu s-a putut revoca cheia API.' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Cheia API a fost revocată cu succes.' });
  } catch (err: any) {
    console.error('API Keys DELETE Error:', err);
    return failure(err);
  }
}
