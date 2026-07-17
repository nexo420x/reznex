'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase'; // Clientul tău de browser
import { FolderKanban, Eye, Trash2, Calendar } from 'lucide-react';

export default function AdminProjectsPage() {
  const supabase = createClient();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Încărcăm proiectele și adăugăm câmpul 'slug' în select
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select(`
            id,
            title,
            slug,
            description,
            created_at,
            profiles (
              username,
              email
            )
          `)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setProjects(data || []);
      } catch (err) {
        console.error('Eroare la preluarea proiectelor:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [supabase]);

  // 2. Funcția de Ștergere Proiect + Audit Logs
  const handleDelete = async (projectId: string, projectTitle: string) => {
    const confirmDelete = confirm(`Sigur vrei să ștergi definitiv proiectul "${projectTitle}"?`);
    if (!confirmDelete) return;

    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', projectId);

      if (error) throw error;

      setProjects(projects.filter((p) => p.id !== projectId));

      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'project_delete',
          description: `Adminul a șters definitiv proiectul cu titlul: "${projectTitle}" (ID: ${projectId}).`
        }),
      });

      alert('Proiectul a fost șters cu succes!');
    } catch (err: any) {
      alert(`Eroare la ștergere: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* ─── HEADER PREMIUM ─── */}
      <div className="rz-card rz-rise relative overflow-hidden rounded-[24px] p-6 sm:p-8 bg-white border border-slate-100">
        <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-slate-50 blur-[80px]" />
        
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h1 className="rz-font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Management Proiecte
            </h1>
            <p className="rz-font-body max-w-xl text-xs font-medium text-slate-500 sm:text-sm">
              Moderează și gestionează toate proiectele DIY, schemele electronice și automatizările publicate de comunitatea Reznex.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
            <FolderKanban size={14} className="text-slate-500" />
            <span>{projects.length} Proiecte Totale</span>
          </div>
        </div>
      </div>

      {/* ─── TABEL PROIECTE ─── */}
      <div className="rz-card rz-rise overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <h2 className="rz-font-display text-base font-semibold text-slate-900 sm:text-lg">Toate Proiectele</h2>
          <p className="rz-font-body mt-0.5 text-xs text-slate-500">Vizualizează sau șterge postările makerilor de pe site</p>
        </div>

        {loading ? (
          <div className="rz-font-body p-12 text-center text-sm font-medium text-slate-400 animate-pulse">
            Se încarcă proiectele...
          </div>
        ) : projects.length === 0 ? (
          <div className="rz-font-body p-12 text-center text-sm font-medium text-slate-400">
            Nu a fost găsit niciun proiect în baza de date în acest moment.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="rz-font-body border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-6">Detalii Proiect</th>
                  <th className="py-3.5 px-6">Creator (Maker)</th>
                  <th className="py-3.5 px-6">Dată Publicare</th>
                  <th className="py-3.5 px-6 text-right">Acțiuni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 rz-font-body text-sm text-slate-700">
                {projects.map((project) => (
                  <tr key={project.id} className="transition-colors hover:bg-slate-50/30">
                    
                    {/* Titlu & Descriere */}
                    <td className="py-4 px-6 min-w-[240px] max-w-[340px]">
                      <div className="font-semibold text-slate-900 break-words line-clamp-1">{project.title}</div>
                      <div className="text-xs text-slate-400 break-words line-clamp-2 mt-0.5">{project.description || 'Fără descriere.'}</div>
                    </td>

                    {/* Creator */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="font-medium text-slate-800">{project.profiles?.username || 'Maker Anonim'}</div>
                      <div className="text-[11px] text-slate-400">{project.profiles?.email || '-'}</div>
                    </td>

                    {/* Dată */}
                    <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-xs">
                        <Calendar size={13} className="text-slate-400" />
                        <span>
                          {new Date(project.created_at).toLocaleDateString('ro-RO', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </td>

                    {/* Acțiuni */}
                    <td className="py-4 px-6 text-right whitespace-nowrap text-xs font-medium">
                      <div className="flex items-center justify-end gap-2">
                        {/* Buton Vezi pe site - Modificat să folosească slug, cu fallback pe id dacă slug-ul e lipsă */}
                        <a 
                          href={`/projects/${project.slug || project.id}`} 
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                          <Eye size={13} />
                          <span>Vezi</span>
                        </a>

                        {/* Buton Ștergere definitivă */}
                        <button 
                          onClick={() => handleDelete(project.id, project.title)}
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