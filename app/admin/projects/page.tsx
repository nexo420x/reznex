'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase';
import { FolderKanban, Eye, Trash2, Calendar, FileText, FileSpreadsheet } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from '@/lib/export-sheet';

// Helper pentru eliminarea diacriticelor speciale (previne artefactele grafice în jsPDF)
const clean = (text: string) => {
  if (!text) return '';
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ș/g, 's')
    .replace(/Ș/g, 'S')
    .replace(/ț/g, 't')
    .replace(/Ț/g, 'T');
};

export default function AdminProjectsPage() {
  const supabase = createClient();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Funcție ajutătoare pentru salvarea acțiunii în registrul de audit
  const saveExportLog = async (format: 'PDF' | 'EXCEL') => {
    try {
      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: format === 'PDF' ? 'audit_export_pdf' : 'audit_export_excel',
          description: `Adminul Petru Hârjabă a exportat registrul de proiecte (${projects.length} proiecte) în format ${format}.`
        }),
      });
    } catch (err) {
      console.error('Eroare la salvarea auditului:', err);
    }
  };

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

  // ─── EXPORT PDF PROFESIONAL CU DISCLAIMER RETRO (COURIER) ───
  const exportToPDF = async () => {
    if (projects.length === 0) return alert('Nu exista date de exportat!');

    const doc = new jsPDF('p', 'mm', 'a4');
    const now = new Date();
    
    const dateStr = now.toLocaleDateString('ro-RO', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // 1. HEADER REZNEX
    doc.setFillColor(15, 23, 42); // Slate-900
    doc.rect(0, 0, 210, 26, 'F');

    doc.setTextColor(200, 240, 68); // Lime #c8f044
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text('REZNEX PLATFORM', 14, 17);

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('RAPORT OFICIAL PROIECTE', 196, 17, { align: 'right' });

    // 2. CASETA DISCLAIMER SECURITY (FONT RETRO COURIER)
    doc.setFillColor(248, 250, 252); // Slate-50
    doc.roundedRect(14, 32, 182, 42, 3, 3, 'F');
    doc.setDrawColor(203, 213, 225); // Slate-300
    doc.roundedRect(14, 32, 182, 42, 3, 3, 'D');

    // Font Retro Monospace pentru Disclaimer
    doc.setFont('courier', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text('[ RESTRICTED ACCESS & CONFIDENTIALITY DISCLAIMER ]', 18, 40);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(51, 65, 85);

    const line1 = clean(`SOLICITAT DE : Admin Petru Harjaba`);
    const line2 = clean(`TIMESTAMP    : ${dateStr} @ ${timeStr}`);
    const line3 = clean(`TOTAL INREG. : ${projects.length} proiecte publicate`);

    doc.text(line1, 18, 47);
    doc.text(line2, 18, 52);
    doc.text(line3, 18, 57);

    // Banda roșie de avertisment retro
    doc.setTextColor(185, 28, 28); // Dark Red
    doc.setFont('courier', 'bold');
    doc.text('AVERTISMENT: Document intern confidential. Distribuirea, copierea sau', 18, 64);
    doc.text('retransmiterea neautorizata este strict interzisa conform legii.', 18, 68);

    // 3. TABEL CU FORMATING CURAT
    const tableData = projects.map((p, idx) => [
      idx + 1,
      clean(p.title || 'Fara titlu'),
      clean(p.profiles?.username || 'Maker Anonim'),
      clean(p.profiles?.email || 'Nespecificat'),
      new Date(p.created_at).toLocaleDateString('ro-RO')
    ]);

    autoTable(doc, {
      startY: 80,
      head: [['#', 'Titlu Proiect', 'Creator (Maker)', 'Email Contact', 'Data Pub.']],
      body: tableData,
      theme: 'striped',
      headStyles: {
        fillColor: [15, 23, 42],
        textColor: [200, 240, 68],
        fontStyle: 'bold',
        fontSize: 8.5,
        font: 'helvetica',
        halign: 'left'
      },
      styles: {
        font: 'helvetica',
        fontSize: 8,
        textColor: [30, 41, 59],
        cellPadding: 3,
        overflow: 'linebreak'
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252]
      },
      columnStyles: {
        0: { cellWidth: 10, halign: 'center' },
        1: { cellWidth: 70 },
        2: { cellWidth: 38 },
        3: { cellWidth: 44 },
        4: { cellWidth: 20, halign: 'center' }
      },
      margin: { left: 14, right: 14 },
      didDrawPage: (data) => {
        const totalPages = (doc as any).internal.getNumberOfPages();
        doc.setFont('courier', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(148, 163, 184);

        doc.text(
          clean(`CONFIDENTIAL | Petru Harjaba | ${dateStr} ${timeStr}`),
          14,
          287
        );
        doc.text(
          `Pagina ${data.pageNumber} din ${totalPages}`,
          196,
          287,
          { align: 'right' }
        );
      }
    });

    const fileName = `Raport_Proiecte_Reznex_${now.toISOString().slice(0, 10)}_${now.getHours()}-${now.getMinutes()}-${now.getSeconds()}.pdf`;
    doc.save(fileName);

    // Inregistrare audit
    await saveExportLog('PDF');
  };

  // ─── EXPORT EXCEL ───
  const exportToExcel = async () => {
    if (projects.length === 0) return alert('Nu exista date de exportat!');

    const now = new Date();
    const dateStr = now.toLocaleDateString('ro-RO');
    const timeStr = now.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const formattedData = projects.map((p, index) => ({
      'Nr. Crt.': index + 1,
      'ID Proiect': p.id,
      'Titlu Proiect': p.title,
      'Slug': p.slug || '-',
      'Descriere': p.description || 'Fara descriere',
      'Creator': p.profiles?.username || 'Anonim',
      'Email Creator': p.profiles?.email || 'Nespecificat',
      'Data Publicarii': new Date(p.created_at).toLocaleDateString('ro-RO'),
      'Solicitat De': 'Admin Petru Harjaba',
      'Data & Ora Export': `${dateStr} ${timeStr}`,
      'Nivel Securitate': 'CONFIDENTIAL / STRICT INTERN'
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    
    const max_widths = formattedData.reduce((w, r) => {
      return Object.keys(r).map((key, i) => {
        const val = String((r as any)[key] || '');
        return Math.max(w[i] || 10, val.length + 3);
      });
    }, [] as number[]);

    worksheet['!cols'] = max_widths.map(w => ({ wch: Math.min(w, 50) }));

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Proiecte Reznex');

    const fileName = `Proiecte_Reznex_${now.toISOString().slice(0, 10)}_${now.getHours()}-${now.getMinutes()}-${now.getSeconds()}.xlsx`;
    XLSX.writeFile(workbook, fileName);

    // Inregistrare audit
    await saveExportLog('EXCEL');
  };

  const handleDelete = async (projectId: string, projectTitle: string) => {
    const confirmDelete = confirm(`Sigur vrei sa stergi definitiv proiectul "${projectTitle}"?`);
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
          description: `Adminul Petru Harjaba a sters definitiv proiectul "${projectTitle}" (ID: ${projectId}).`
        }),
      });

      alert('Proiectul a fost sters cu succes!');
    } catch (err: any) {
      alert(`Eroare la stergere: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 bg-slate-50/50 p-4 sm:p-6 md:p-8 rounded-3xl min-h-screen text-slate-900">
      
      {/* HEADER PAGE */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-white border border-slate-200/80 shadow-sm">
        <div className="pointer-events-none absolute -left-10 -top-10 h-64 w-64 rounded-full bg-[#c8f044]/20 blur-[80px]" />
        
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Management Proiecte
              </h1>
              <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[10px] font-black uppercase text-slate-600">
                Admin Mode
              </span>
            </div>
            <p className="max-w-xl text-xs sm:text-sm font-semibold text-slate-500">
              Moderează proiectele comunității Reznex sau generează rapoarte oficiale securizate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={exportToPDF}
              disabled={loading || projects.length === 0}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-[#c8f044] hover:bg-slate-800 transition-all shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <FileText size={15} />
              <span>Export PDF (Securizat)</span>
            </button>

            <button
              onClick={exportToExcel}
              disabled={loading || projects.length === 0}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition-all shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <FileSpreadsheet size={15} />
              <span>Export Excel</span>
            </button>

            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-100/80 px-3.5 py-2.5 text-xs font-black uppercase tracking-wider text-slate-700">
              <FolderKanban size={14} className="text-[#88ad05]" />
              <span>{projects.length} Total</span>
            </div>
          </div>
        </div>
      </div>

      {/* TABEL PROIECTE */}
      <div className="overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-sm">
        <div className="border-b border-slate-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-black text-slate-900 uppercase tracking-wide">Toate Proiectele</h2>
            <p className="mt-0.5 text-xs font-semibold text-slate-500">Registru complet actualizat în timp real</p>
          </div>

          <div className="text-right">
            <span className="text-[11px] font-bold text-slate-400 block">
              Sesiune activă: <strong className="text-slate-700">Petru Hârjabă</strong>
            </span>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs font-bold text-slate-400 animate-pulse">
            Se încarcă proiectele...
          </div>
        ) : projects.length === 0 ? (
          <div className="p-12 text-center text-xs font-bold text-slate-400">
            Nu a fost găsit niciun proiect în baza de date.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  <th className="py-4 px-6">Detalii Proiect</th>
                  <th className="py-4 px-6">Creator (Maker)</th>
                  <th className="py-4 px-6">Dată Publicare</th>
                  <th className="py-4 px-6 text-right">Acțiuni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-bold text-slate-700">
                {projects.map((project) => (
                  <tr key={project.id} className="transition-colors hover:bg-slate-50/50">
                    <td className="py-4 px-6 min-w-[240px] max-w-[340px]">
                      <div className="font-extrabold text-slate-900 break-words line-clamp-1">{project.title}</div>
                      <div className="text-[11px] font-medium text-slate-400 break-words line-clamp-2 mt-0.5">
                        {project.description || 'Fără descriere.'}
                      </div>
                    </td>

                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="font-bold text-slate-800">{project.profiles?.username || 'Maker Anonim'}</div>
                      <div className="text-[11px] font-medium text-slate-400">{project.profiles?.email || '-'}</div>
                    </td>

                    <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs font-semibold">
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

                    <td className="py-4 px-6 text-right whitespace-nowrap text-xs font-medium">
                      <div className="flex items-center justify-end gap-2">
                        <a 
                          href={`/projects/${project.slug || project.id}`} 
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 bg-slate-100 border border-slate-200 text-slate-700 font-bold hover:bg-slate-200 hover:text-slate-900 transition-all cursor-pointer"
                        >
                          <Eye size={14} />
                          <span>Vezi</span>
                        </a>

                        <button 
                          onClick={() => handleDelete(project.id, project.title)}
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