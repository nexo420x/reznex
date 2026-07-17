import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function POST(request: Request) {
  try {
    const { pass } = await request.json();

    // 1. Preluăm token-ul de autentificare al utilizatorului curent din request (session cookie)
    // Supabase stochează de obicei sesiunea într-un cookie specific proiectului tău
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false }
    });

   // Verificăm dacă cel care apelează API-ul trimite un token Bearer
const authHeader = request.headers.get('Authorization');
const token = authHeader ? authHeader.split(' ')[1] : null;
    
    // NOTĂ: Dacă folosești Supabase SSR/Auth Helpers, cel mai sigur e să tragi userul din sesiune:
    // În loc de asta, verificăm direct în baza de date cu rolul lui.
    
    // 2. Tragem parola din tabelă
    const { data: settings } = await supabase
      .from('site_settings')
      .select('maintenance_password')
      .eq('id', 'global')
      .single();

    // Dacă vrei doar o parolă master introdusă pe ecran, o verifici aici:
    if (pass === settings?.maintenance_password) {
      const response = NextResponse.json({ success: true });
      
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
    return NextResponse.json({ error: 'server error' }, { status: 500 });
  }
}