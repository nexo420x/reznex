import { createClient } from '@/lib/supabase/server';
import { Radio, ShieldAlert, Calendar, User, Key, Server } from 'lucide-react';

function maskIp(ip: string | null): string {
  if (!ip || ip === '127.0.0.1' || ip === '::1') return 'localhost';
  const parts = ip.split('.');
  if (parts.length === 4) {
    return `${parts[0]}.${parts[1]}.${parts[2]}.XX`;
  }
  return 'IP Securizat';
}

function getActionBadge(action: string) {
  switch (action) {
    case 'maintenance_on':
      return { bg: 'bg-rose-50 text-rose-700 border-rose-100', label: 'Mentenanță ACTIVATĂ', icon: ShieldAlert };
    case 'maintenance_off':
      return { bg: 'bg-emerald-50 text-emerald-700 border-emerald-100', label: 'Mentenanță DEZACTIVATĂ', icon: Server };
    case 'password_change':
      return { bg: 'bg-amber-50 text-amber-700 border-amber-100', label: 'Cheie Bypass Schimbată', icon: Key };
    case 'bypass_success':
      return { bg: 'bg-blue-50 text-blue-700 border-blue-100', label: 'Bypass Inițiat', icon: User };
    
    // NOILE INSIGNE PENTRU UTILIZATORI
    case 'auth_login':
      return { bg: 'bg-violet-50 text-violet-700 border-violet-100', label: 'Utilizator Logat', icon: User };
    case 'auth_signup':
      return { bg: 'bg-teal-50 text-teal-700 border-teal-100', label: 'Cont Nou Creat', icon: User };
    case 'auth_password_reset':
      return { bg: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100', label: 'Parolă Cont Schimbată', icon: Key };
    case 'auth_logout':
      return { bg: 'bg-slate-100 text-slate-700 border-slate-200', label: 'Utilizator Deconectat', icon: User };
      
    default:
      return { bg: 'bg-slate-50 text-slate-700 border-slate-100', label: action, icon: Radio };
  }
}

export default async function AuditLogsPage() {
  const supabase = await createClient();

  // Extragem ultimele 50 de înregistrări din Supabase, ordonate descrescător după dată
  const { data: logs, error } = await supabase
    .from('audit_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    console.error('Eroare la preluarea logurilor din baza de date:', error);
  }

  return (
    <div className="space-y-6 md:space-y-8">
      {/* HEADER PREMIUM */}
      <div className="rz-card rz-rise relative overflow-hidden rounded-[24px] p-6 sm:p-8">
        <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-slate-100 blur-[80px]" />
        
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h1 className="rz-font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Audit Logs & Securitate
            </h1>
            <p className="rz-font-body max-w-xl text-xs font-medium text-slate-500 sm:text-sm">
              Istoricul modificărilor sensibile de sistem pe Reznex. Toate acțiunile sunt stocate securizat conform normativelor GDPR.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
            <Radio size={12} className="animate-pulse text-emerald-500" />
            <span>Monitorizare Live</span>
          </div>
        </div>
      </div>

      {/* TABEL REGISTRU */}
      <div className="rz-card rz-rise overflow-hidden rounded-2xl">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <h2 className="rz-font-display text-base font-semibold text-slate-900 sm:text-lg">Jurnal Activități</h2>
          <p className="rz-font-body mt-0.5 text-xs text-slate-500">Vizualizezi istoricul acțiunilor recente de infrastructură</p>
        </div>

        {!logs || logs.length === 0 ? (
          <div className="rz-font-body p-12 text-center text-sm font-medium text-slate-400">
            Nicio acțiune înregistrată în baza de date până acum.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="rz-font-body border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-6">Dată & Oră</th>
                  <th className="py-3.5 px-6">Autor (Actor)</th>
                  <th className="py-3.5 px-6">Tip Eveniment</th>
                  <th className="py-3.5 px-6">Descriere Detaliată</th>
                  <th className="py-3.5 px-6">IP Securizat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 rz-font-body text-sm text-slate-700">
                {logs.map((log: any) => {
                  const badge = getActionBadge(log.action);
                  const Icon = badge.icon;
                  
                  return (
                    <tr key={log.id} className="transition-colors hover:bg-slate-50/40">
                      {/* Dată și oră în format românesc */}
                      <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-slate-400" />
                          <span>
                            {new Date(log.created_at).toLocaleString('ro-RO', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                              second: '2-digit'
                            })}
                          </span>
                        </div>
                      </td>

                      {/* Autor (Cine a inițiat acțiunea) */}
                      <td className="py-4 px-6 font-medium text-slate-900 whitespace-nowrap">
                        {log.actor_name}
                      </td>

                      {/* Insignă eveniment */}
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.bg}`}>
                          <Icon size={12} />
                          {badge.label}
                        </span>
                      </td>

                      {/* Detalii text */}
                      <td className="py-4 px-6 text-slate-600 min-w-[280px] max-w-[400px] break-words whitespace-normal font-medium">
  {log.description}
</td>

                      {/* IP-ul Mascat Legal */}
                      <td className="py-4 px-6 rz-font-mono text-xs text-slate-400 whitespace-nowrap">
                        {maskIp(log.ip_address)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}