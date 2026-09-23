

import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { verifyAdminServer } from '@/lib/admin-auth';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { action, description } = await request.json();

    if (!action || typeof action !== 'string') {
      return NextResponse.json({ error: 'Acțiunea este obligatorie.' }, { status: 400 });
    }

    // 1. Pentru acțiuni administrative sau de export, verificăm strict rolul de admin pe server
    if (action.startsWith('audit_export_') || action.startsWith('admin_')) {
      const authResult = await verifyAdminServer();
      if (!authResult.isAdmin) {
        return NextResponse.json({ error: 'Neautorizat. Doar administratorul poate genera loguri de audit admin.' }, { status: 403 });
      }
    }

    // 2. Identificăm utilizatorul (dacă este logat)
    const { data: { user } } = await supabase.auth.getUser();
    
    let actorName = 'Vizitator / Anonim';
    let userId = null;

    if (user) {
      userId = user.id;
      const { data: profile } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', user.id)
        .single();
      
      actorName = profile?.username || user.email || 'Utilizator';
    }

    // 3. Extragem IP-ul în mod sigur
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
               request.headers.get('x-real-ip') || 
               '127.0.0.1';

    // 4. Salvăm în baza de date
    const { error } = await supabase.from('audit_logs').insert({
      user_id: userId,
      actor_name: actorName,
      action,
      description: description || 'Log de sistem înregistrat',
      ip_address: ip
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Eroare la înregistrarea logului:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}