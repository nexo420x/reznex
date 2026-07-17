import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { action, description } = await request.json();

    // 1. Identificăm utilizatorul (dacă este logat)
    const { data: { session } } = await supabase.auth.getSession();
    
    let actorName = 'Vizitator / Anonim';
    let userId = null;

    if (session?.user) {
      userId = session.user.id;
      // Îi luăm numele prietenos din profil
      const { data: profile } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', session.user.id)
        .single();
      
      actorName = profile?.username || session.user.email || 'Utilizator';
    }

    // 2. Extragem IP-ul în mod sigur (pe baza headerelor din proxy/Vercel)
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
               request.headers.get('x-real-ip') || 
               '127.0.0.1';

    // 3. Salvăm în baza de date
    const { error } = await supabase.from('audit_logs').insert({
      user_id: userId,
      actor_name: actorName,
      action,
      description,
      ip_address: ip
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Eroare la înregistrarea logului:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}