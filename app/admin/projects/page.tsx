import { createClient } from '@/lib/supabase/server';
import UsersExplorer from '@/components/admin/UsersExplorer';
import { Users } from 'lucide-react';

export default async function AdminUsersPage() {
  const supabase = await createClient();

  let users: any[] = [];

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, username, role, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Eroare la încărcarea utilizatorilor:', error);
    } else {
      users = data || [];
    }
  } catch (err) {
    console.error('Eroare critică la încărcarea utilizatorilor:', err);
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="rz-rise flex items-center gap-4">
        <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600">
          <Users size={22} />
        </div>
        <div>
          <h1 className="rz-font-display text-2xl font-bold text-slate-900 sm:text-3xl">Utilizatori</h1>
          <p className="rz-font-body mt-0.5 text-sm text-slate-500">Gestionează toți membrii înscriși pe platformă</p>
        </div>
      </div>

      <UsersExplorer users={users} />
    </div>
  );
}