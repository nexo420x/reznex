'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase'; // Clientul tău de browser
import { Users, Trash2, ShieldCheck, User, Calendar, Mail } from 'lucide-react';

export default function AdminUsersPage() {
  const supabase = createClient();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Încărcăm utilizatorii (profilele) la inițializare
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('id, username, email, role, created_at')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setUsers(data || []);
      } catch (err) {
        console.error('Eroare la încărcarea utilizatorilor:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [supabase]);

  // 2. Funcția de schimbare a rolului (User <-> Admin) + Audit Logs
  const handleToggleRole = async (userId: string, currentRole: string, username: string) => {
    const nextRole = currentRole === 'admin' ? 'user' : 'admin';
    const confirmChange = confirm(`Sigur vrei să schimbi rolul lui "${username}" în ${nextRole.toUpperCase()}?`);
    if (!confirmChange) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ role: nextRole })
        .eq('id', userId);

      if (error) throw error;

      // Actualizăm starea locală instant pentru feedback vizual rapid
      setUsers(users.map(u => u.id === userId ? { ...u, role: nextRole } : u));

      // Înregistrăm acțiunea în Audit Logs
      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'user_role_change',
          description: `Adminul a modificat rolul utilizatorului "${username}" din "${currentRole}" în "${nextRole}".`
        }),
      });

      alert(`Rolul a fost actualizat cu succes în ${nextRole.toUpperCase()}!`);
    } catch (err: any) {
      alert(`Eroare la actualizarea rolului: ${err.message}`);
    }
  };

  // 3. Funcția de Ștergere Utilizator (Profil) + Audit Logs
  const handleDeleteUser = async (userId: string, username: string) => {
    const confirmDelete = confirm(`⚠️ ATENȚIE! Sigur vrei să ștergi definitiv profilul lui "${username}"? Această acțiune este ireversibilă.`);
    if (!confirmDelete) return;

    try {
      // Ștergem profilul din tabela public.profiles
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', userId);

      if (error) throw error;

      // Îl eliminăm instant din tabelul de pe ecran
      setUsers(users.filter(u => u.id !== userId));

      // Înregistrăm acțiunea în Audit Logs
      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'user_delete',
          description: `Adminul a șters definitiv contul/profilul utilizatorului: "${username}" (ID: ${userId}).`
        }),
      });

      alert('Utilizatorul a fost eliminat cu succes!');
    } catch (err: any) {
      alert(`Eroare la ștergerea utilizatorului: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* ─── HEADER PREMIUM UNIFORMIZAT ─── */}
      <div className="rz-card rz-rise relative overflow-hidden rounded-[24px] p-6 sm:p-8 bg-white border border-slate-100">
        <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-slate-50 blur-[80px]" />
        
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h1 className="rz-font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Management Utilizatori
            </h1>
            <p className="rz-font-body max-w-xl text-xs font-medium text-slate-500 sm:text-sm">
              Gestionează membrii comunității Reznex, modifică permisiunile administrative sau elimină conturile abuzive.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
            <Users size={14} className="text-slate-500" />
            <span>{users.length} Membri Înregistrați</span>
          </div>
        </div>
      </div>

      {/* ─── TABEL UTILIZATORI ─── */}
      <div className="rz-card rz-rise overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <h2 className="rz-font-display text-base font-semibold text-slate-900 sm:text-lg">Registru Membri</h2>
          <p className="rz-font-body mt-0.5 text-xs text-slate-500">Lista completă a conturilor create pe platformă</p>
        </div>

        {loading ? (
          <div className="rz-font-body p-12 text-center text-sm font-medium text-slate-400 animate-pulse">
            Se încarcă lista de utilizatori...
          </div>
        ) : users.length === 0 ? (
          <div className="rz-font-body p-12 text-center text-sm font-medium text-slate-400">
            Nu a fost găsit niciun utilizator în baza de date.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="rz-font-body border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-6">Utilizator / Email</th>
                  <th className="py-3.5 px-6">Dată Înscriere</th>
                  <th className="py-3.5 px-6">Rol curent</th>
                  <th className="py-3.5 px-6 text-right">Acțiuni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 rz-font-body text-sm text-slate-700">
                {users.map((user) => (
                  <tr key={user.id} className="transition-colors hover:bg-slate-50/30">
                    
                    {/* Username & Email */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="font-semibold text-slate-900">{user.username || 'Fără username'}</div>
                      <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                        <Mail size={12} />
                        <span>{user.email || 'Nespecificat'}</span>
                      </div>
                    </td>

                    {/* Data Înscrierii */}
                    <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-xs">
                        <Calendar size={13} className="text-slate-400" />
                        <span>
                          {new Date(user.created_at).toLocaleDateString('ro-RO', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </td>

                    {/* Rolul sub formă de insignă premium */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      {user.role === 'admin' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-white shadow-sm">
                          <ShieldCheck size={12} />
                          Admin
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                          <User size={12} />
                          User
                        </span>
                      )}
                    </td>

                    {/* Butoane Acțiuni Administrative */}
                    <td className="py-4 px-6 text-right whitespace-nowrap text-xs font-medium">
                      <div className="flex items-center justify-end gap-2">
                        {/* Buton Schimbă Rolul */}
                        <button 
                          onClick={() => handleToggleRole(user.id, user.role, user.username)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                          <span>Schimbă Rol</span>
                        </button>

                        {/* Buton Ștergere Cont */}
                        <button 
                          onClick={() => handleDeleteUser(user.id, user.username)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-100 bg-white px-2.5 py-1.5 text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 size={13} />
                          <span>Șterge</span>
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}