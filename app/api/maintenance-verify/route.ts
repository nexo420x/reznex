import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Acceptă atât 'password' cât și 'pass' pentru a preveni erori de trimitere din frontend
    const inputPassword = body.password || body.pass;

    if (!inputPassword) {
      return NextResponse.json({ error: 'Parola este obligatorie' }, { status: 400 });
    }

    // 1. Inițializăm clientul Supabase
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false }
    });

    // 2. Extragem parola din baza de date
    const { data: settings, error: dbError } = await supabase
      .from('site_settings')
      .select('maintenance_password')
      .eq('id', 'global')
      .single();

    if (dbError || !settings) {
      console.error('Eroare la citirea setărilor de mentenanță:', dbError);
      return NextResponse.json({ error: 'Eroare la baza de date' }, { status: 500 });
    }

    // 3. Verificăm dacă parola introdusă este corectă
    if (inputPassword === settings.maintenance_password) {
      // Extragem IP-ul vizitatorului
      const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
                 request.headers.get('x-real-ip') || 
                 '127.0.0.1';

      // Salvare în audit log
      await supabase.from('audit_logs').insert({
        actor_name: 'Vizitator / Bypass',
        action: 'bypass_success',
        description: 'Accesat site-ul folosind codul de bypass pentru mentenanță.',
        ip_address: ip
      });

      const response = NextResponse.json({ success: true });

      // Setăm cookie-ul de bypass securizat pe 24h
      response.cookies.set('maintenance_bypass', 'true', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24, // 24 ore
        path: '/',
      });

      return response;
    }

    return NextResponse.json({ error: 'Parolă incorectă' }, { status: 401 });
  } catch (error) {
    console.error('Eroare pe ruta maintenance-verify:', error);
    return NextResponse.json({ error: 'Eroare de server' }, { status: 500 });
  }
}