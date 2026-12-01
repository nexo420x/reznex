'use client';

import { useRouter } from 'next/navigation';
import { useToast } from '@/context/ToastContext';
import { Radio, ShieldAlert, Calendar, User, Key, Server, FileText, FileSpreadsheet } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from '@/lib/export-sheet';

// Sanitizare diacritice pentru PDF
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
    // INSIGNE NOI PENTRU EXPORTURI
    case 'audit_export_pdf':
      return { bg: 'bg-slate-900 text-[#facc15] border-slate-800', label: 'Export Raport PDF', icon: FileText };
    case 'audit_export_excel':
      return { bg: 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:border-emerald-400/25', label: 'Export Tabel Excel', icon: FileSpreadsheet };

    // ALTE EVENIMENTE SISTEM
    case 'maintenance_on':
      return { bg: 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-400/10 dark:text-rose-300 dark:border-rose-400/25', label: 'Mentenanță ACTIVATĂ', icon: ShieldAlert };
    case 'maintenance_off':
      return { bg: 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:border-emerald-400/25', label: 'Mentenanță DEZACTIVATĂ', icon: Server };
    case 'user_role_change':
      return { bg: 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-400/10 dark:text-amber-300 dark:border-amber-400/25', label: 'Schimbare Rol Utilizator', icon: Key };
    case 'user_delete':
      return { bg: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-400/10 dark:text-rose-300 dark:border-rose-400/25', label: 'Utilizator Șters', icon: ShieldAlert };
    case 'auth_login':
      return { bg: 'bg-violet-50 text-violet-700 border-violet-100 dark:bg-violet-400/10 dark:text-violet-300 dark:border-violet-400/25', label: 'Utilizator Logat', icon: User };
    case 'auth_signup':
      return { bg: 'bg-teal-50 text-teal-700 border-teal-100 dark:bg-teal-400/10 dark:text-teal-300 dark:border-teal-400/25', label: 'Cont Nou Creat', icon: User };
    case 'auth_password_reset':
      return { bg: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100 dark:bg-fuchsia-400/10 dark:text-fuchsia-300 dark:border-fuchsia-400/25', label: 'Parolă Schimbată', icon: Key };
    case 'auth_logout':
      return { bg: 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-white/[0.08]', label: 'Utilizator Deconectat', icon: User };
    default:
      return { bg: 'bg-slate-50 dark:bg-[#18181b] text-slate-700 dark:text-zinc-300 border-slate-100 dark:border-white/[0.06]', label: action, icon: Radio };
  }
}

export default function AuditLogsClient({ logs }: { logs: any[] }) {
  const router = useRouter();
  const toast = useToast();

  // Funcție ajutătoare pentru trimiterea log-ului de export către baza de date
  const saveExportLog = async (format: 'PDF' | 'EXCEL') => {
    try {
      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: format === 'PDF' ? 'audit_export_pdf' : 'audit_export_excel',
          description: `Adminul Petru Hârjabă a solicitat și descărcat registrul de audit în format ${format}.`
        }),
      });
      
      // Re-invalidează Server Component-ul pentru a afișa log-ul proaspăt creat
      router.refresh();
    } catch (err) {
      console.error('Eroare la salvarea auditului pentru export:', err);
    }
  };

  // ─── EXPORT PDF AUDIT LOGS ───
  const exportToPDF = async () => {
    if (!logs || logs.length === 0) return toast.info('Nu există date de exportat!');

    const doc = new jsPDF('p', 'mm', 'a4');
    const now = new Date();
    
    const dateStr = now.toLocaleDateString('ro-RO', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // 1. Header Reznex
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 26, 'F');

    doc.setTextColor(200, 240, 68);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text('REZNEX PLATFORM', 14, 17);

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('AUDIT & SYSTEM LOGS', 196, 17, { align: 'right' });

    // 2. Caseta de Confidențialitate
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(14, 32, 182, 44, 3, 3, 'F');
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(14, 32, 182, 44, 3, 3, 'D');

    doc.setFont('courier', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text('[ CLASSIFIED // SYSTEM AUDIT LOGS SECURITY HEADER ]', 18, 39);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(51, 65, 85);

    doc.text(clean(`SOLICITAT DE : Admin Petru Harjaba`), 18, 46);
    doc.text(clean(`TIMESTAMP    : ${dateStr} la ora ${timeStr}`), 18, 51);
    doc.text(clean(`TOTAL EVENT  : ${logs.length} inregistrari extrase`), 18, 56);

    doc.setTextColor(185, 28, 28);
    doc.setFont('courier', 'bold');
    doc.text('AVERTISMENT SEVER: Acest document contine date confidentiale de operare.', 18, 63);
    doc.text('Distribuirea, copierea sau multiplicarea neautorizata este STRICT INTERZISA', 18, 67);
    doc.text('si se pedepseste conform legislatiei privind protectia datelor si secretul commercial.', 18, 71);

    // 3. Tabel Date Audit
    const tableData = logs.map((log) => [
      new Date(log.created_at).toLocaleString('ro-RO', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }),
      clean(log.actor_name || 'Sistem'),
      clean(getActionBadge(log.action).label),
      clean(log.description || '-'),
      maskIp(log.ip_address)
    ]);

    autoTable(doc, {
      startY: 82,
      head: [['Data & Ora', 'Autor (Actor)', 'Tip Eveniment', 'Descriere Detaliata', 'IP']],
      body: tableData,
      theme: 'striped',
      headStyles: {
        fillColor: [15, 23, 42],
        textColor: [200, 240, 68],
        fontStyle: 'bold',
        fontSize: 8,
        font: 'helvetica'
      },
      styles: {
        font: 'helvetica',
        fontSize: 7.5,
        textColor: [30, 41, 59],
        cellPadding: 2.5,
        overflow: 'linebreak'
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252]
      },
      columnStyles: {
        0: { cellWidth: 32 },
        1: { cellWidth: 30 },
        2: { cellWidth: 36 },
        3: { cellWidth: 62 },
        4: { cellWidth: 22, halign: 'center' }
      },
      margin: { left: 14, right: 14 },
      didDrawPage: (data) => {
        const totalPages = (doc as any).internal.getNumberOfPages();
        doc.setFont('courier', 'normal');
        doc.setFontSize(7);
        doc.setTextColor(148, 163, 184);

        doc.text(
          clean(`CONFIDENTIAL | Solicitat de Admin Petru Harjaba la ora ${timeStr} (${dateStr})`),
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

    const fileName = `Audit_Logs_Reznex_${now.toISOString().slice(0, 10)}_${now.getHours()}-${now.getMinutes()}-${now.getSeconds()}.pdf`;
    doc.save(fileName);

    // Înregistrăm acțiunea de export în audit
    await saveExportLog('PDF');
  };

  // ─── EXPORT EXCEL LOGS ───
  const exportToExcel = async () => {
    if (!logs || logs.length === 0) return toast.info('Nu există date de exportat!');

    const now = new Date();
    const dateStr = now.toLocaleDateString('ro-RO');
    const timeStr = now.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const formattedData = logs.map((log) => ({
      'Data & Ora': new Date(log.created_at).toLocaleString('ro-RO'),
      'Autor (Actor)': log.actor_name || 'Sistem',
      'Tip Eveniment': getActionBadge(log.action).label,
      'Descriere': log.description,
      'IP Mascat': maskIp(log.ip_address),
      'Solicitat De': 'Admin Petru Hârjabă',
      'Data Export': `${dateStr} la ora ${timeStr}`,
      'Avertisment Securitate': 'STRICT CONFIDENTIAL - DISTRIBUIREA NEAUTORIZATA ESTE INTERZISA'
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    
    const max_widths = formattedData.reduce((w, r) => {
      return Object.keys(r).map((key, i) => {
        const val = String((r as any)[key] || '');
        return Math.max(w[i] || 10, val.length + 3);
      });
    }, [] as number[]);

    worksheet['!cols'] = max_widths.map(w => ({ wch: Math.min(w, 55) }));

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Audit Logs');

    const fileName = `Audit_Logs_Reznex_${now.toISOString().slice(0, 10)}_${now.getHours()}-${now.getMinutes()}-${now.getSeconds()}.xlsx`;
    XLSX.writeFile(workbook, fileName);

    // Înregistrăm acțiunea de export în audit
    await saveExportLog('EXCEL');
  };

  return (
    <div className="space-y-6 md:space-y-8 bg-slate-50 dark:bg-[#18181b]/50 dark:bg-[#09090b] p-4 sm:p-6 md:p-8 rounded-3xl min-h-screen text-slate-900 dark:text-white dark:text-zinc-100">
      
      {/* HEADER LIGHT CU ACCENT LIME & BUTOANE EXPORT */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm">
        
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Audit Logs & Securitate
              </h1>
              <span className="rounded-full bg-slate-100 border border-slate-200 dark:border-white/[0.08] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-slate-600 dark:text-zinc-400 dark:bg-zinc-800">
                Admin Mode
              </span>
            </div>
            <p className="max-w-xl text-xs sm:text-sm font-semibold text-slate-500 dark:text-zinc-400">
              Istoricul modificărilor sensibile de sistem pe Reznex. Toate acțiunile sunt stocate securizat conform normativelor GDPR.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={exportToPDF}
              disabled={!logs || logs.length === 0}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 dark:bg-white px-4 py-2.5 text-xs font-bold text-[#facc15] dark:text-zinc-950 hover:bg-slate-800 dark:hover:bg-zinc-200 transition-all shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <FileText size={15} />
              <span>Export PDF (Securizat)</span>
            </button>

            <button
              onClick={exportToExcel}
              disabled={!logs || logs.length === 0}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition-all shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <FileSpreadsheet size={15} />
              <span>Export Excel</span>
            </button>

            <div className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#18181b] px-3.5 py-2.5 text-xs font-semibold text-slate-600 dark:text-zinc-400">
              <Radio size={12} className="motion-reduce:animate-none text-emerald-500" />
              <span>Live Monitor</span>
            </div>
          </div>
        </div>
      </div>

      {/* TABEL REGISTRU LOGS */}
      <div className="overflow-hidden rounded-3xl bg-white dark:bg-[#121215] border border-slate-200 dark:border-white/[0.08] dark:border-white/[0.08] shadow-sm">
        <div className="border-b border-slate-100 dark:border-white/[0.06] dark:border-white/[0.06] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white tracking-tight">Registre Audit</h2>
            <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-zinc-400">Vizualizezi istoricul acțiunilor recente de infrastructură</p>
          </div>

          <div className="text-right">
            <span className="text-[11px] font-bold text-slate-400 block">
              Sesiune activă: <strong className="text-slate-700 dark:text-zinc-300">Petru Hârjabă</strong>
            </span>
          </div>
        </div>

        {!logs || logs.length === 0 ? (
          <div className="p-12 text-center text-xs font-bold text-slate-400">
            Nicio acțiune înregistrată în baza de date până acum.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-white/[0.06] dark:border-white/[0.06] bg-slate-50 dark:bg-[#18181b]/80 dark:bg-white/[0.04] text-[10px] font-semibold tracking-wide text-slate-400">
                  <th className="py-4 px-6">Dată & Oră</th>
                  <th className="py-4 px-6">Autor (Actor)</th>
                  <th className="py-4 px-6">Tip Eveniment</th>
                  <th className="py-4 px-6">Descriere Detaliată</th>
                  <th className="py-4 px-6">IP Securizat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/[0.06] text-xs font-bold text-slate-700 dark:text-zinc-300">
                {logs.map((log: any) => {
                  const badge = getActionBadge(log.action);
                  const Icon = badge.icon;
                  
                  return (
                    <tr key={log.id} className="transition-colors hover:bg-slate-50 dark:bg-[#18181b]/50 dark:hover:bg-white/[0.04]">
                      <td className="py-4 px-6 text-slate-500 dark:text-zinc-400 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 text-xs font-semibold">
                          <Calendar size={13} className="text-slate-400" />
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

                      <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                        {log.actor_name || 'petru'}
                      </td>

                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${badge.bg}`}>
                          <Icon size={12} />
                          {badge.label}
                        </span>
                      </td>

                      <td className="py-4 px-6 text-slate-600 dark:text-zinc-400 min-w-[280px] max-w-[400px] break-words whitespace-normal font-medium">
                        {log.description}
                      </td>

                      <td className="py-4 px-6 font-mono text-[11px] text-slate-400 whitespace-nowrap">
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