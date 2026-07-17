import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function POST(request: Request) {
  try {
    const { pass } = await request.json();

    // 1. Inițializăm clientul Supabase
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false }
    });

    // 2. Tragem parola din tabelă
    const { data: settings } = await supabase
      .from('site_settings')
      .select('maintenance_password')
      .eq('id', 'global')
      .single();

    // 3. Verificăm dacă parola introdusă este corectă
    if (pass === settings?.maintenance_password) {
      // Extragem IP-ul vizitatorului în mod sigur pe server
      const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
                 request.headers.get('x-real-ip') || 
                 '127.0.0.1';

      // SCRIEM ÎN REGISTRUL DE AUDIT LOGS
      await supabase.from('audit_logs').insert({
        actor_name: 'Vizitator / Bypass',
        action: 'bypass_success',
        description: 'Un vizitator a accesat site-ul folosind codul corect de bypass pentru mentenanță.',
        ip_address: ip
      });

      const response = NextResponse.json({ success: true });
      
      // Setăm cookie-ul de bypass securizat pe 24h
      response.cookies.set('maintenance_bypass', 'true', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24, // 24h
        path: '/',
      });

      return response;
    }

    return NextResponse.json({ error: 'invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Eroare pe ruta maintenance-verify:', error);
    return NextResponse.json({ error: 'server error' }, { status: 500 });
  }
}