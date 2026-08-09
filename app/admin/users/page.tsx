'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase';
import { Users, Trash2, ShieldCheck, User, Calendar, Mail, UserCheck } from 'lucide-react';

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

      setUsers(users.map(u => u.id === userId ? { ...u, role: nextRole } : u));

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
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', userId);

      if (error) throw error;

      setUsers(users.filter(u => u.id !== userId));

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
    <div className="space-y-6 md:space-y-8 bg-slate-50/50 p-4 sm:p-6 md:p-8 rounded-3xl min-h-screen text-slate-900">
      
      {/* ─── HEADER LIGHT CU ACCENT LIME ─── */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-white border border-slate-200/80 shadow-sm">
        <div className="pointer-events-none absolute -left-10 -top-10 h-64 w-64 rounded-full bg-[#c8f044]/20 blur-[80px]" />
        
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              Management Utilizatori
            </h1>
            <p className="max-w-xl text-xs sm:text-sm font-semibold text-slate-500">
              Gestionează membrii comunității Reznex, modifică permisiunile administrative sau elimină conturile abuzive.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-slate-700">
            <Users size={14} className="text-[#88ad05]" />
            <span>{users.length} Membri Înregistrați</span>
          </div>
        </div>
      </div>

      {/* ─── TABEL UTILIZATORI LIGHT ─── */}
      <div className="overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-sm">
        <div className="border-b border-slate-100 p-6">
          <h2 className="text-base font-black text-slate-900 uppercase tracking-wide">Registru Membri</h2>
          <p className="mt-0.5 text-xs font-semibold text-slate-500">Lista completă a conturilor create pe platformă</p>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs font-bold text-slate-400 animate-pulse">
            Se încarcă lista de utilizatori...
          </div>
        ) : users.length === 0 ? (
          <div className="p-12 text-center text-xs font-bold text-slate-400">
            Nu a fost găsit niciun utilizator în baza de date.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  <th className="py-4 px-6">Utilizator / Email</th>
                  <th className="py-4 px-6">Dată Înscriere</th>
                  <th className="py-4 px-6">Rol Curent</th>
                  <th className="py-4 px-6 text-right">Acțiuni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-bold text-slate-700">
                {users.map((user) => (
                  <tr key={user.id} className="transition-colors hover:bg-slate-50/50">
                    
                    {/* Username & Email */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="font-extrabold text-slate-900">{user.username || 'Fără username'}</div>
                      <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400 mt-0.5">
                        <Mail size={12} />
                        <span>{user.email || 'Nespecificat'}</span>
                      </div>
                    </td>

                    {/* Data Înscrierii */}
                    <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs font-semibold">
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

                    {/* Rol (Insignă Lime pentru Admin) */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      {user.role === 'admin' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#c8f044] px-2.5 py-0.5 text-[10px] font-black text-black">
                          <ShieldCheck size={12} />
                          Admin
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                          <User size={12} />
                          User
                        </span>
                      )}
                    </td>

                    {/* Butoane Acțiuni Administrative */}
                    <td className="py-4 px-6 text-right whitespace-nowrap text-xs">
                      <div className="flex items-center justify-end gap-2">
                        {/* Buton Schimbă Rolul */}
                        <button 
                          onClick={() => handleToggleRole(user.id, user.role, user.username)}
                          title="Schimbă rol" 
                          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 bg-slate-100 border border-slate-200 text-slate-700 font-bold hover:bg-slate-200 hover:text-slate-900 transition-all cursor-pointer"
                        >
                          <UserCheck size={14} />
                          <span>Schimbă Rol</span>
                        </button>

                        {/* Buton Ștergere Cont */}
                        <button 
                          onClick={() => handleDeleteUser(user.id, user.username)}
                          title="Șterge definitiv" 
                          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 bg-rose-50 border border-rose-100 text-rose-600 font-bold hover:bg-rose-100 transition-all cursor-pointer"
                        >
                          <Trash2 size={14} />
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