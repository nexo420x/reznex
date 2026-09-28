'use client';

import { useEffect, useState } from 'react';
import { useLocale } from '@/context/LocaleContext';
import { createClient } from '@/lib/supabase';
import { Users, Trash2, ShieldCheck, User, Calendar, Mail, UserCheck, FileText, FileSpreadsheet } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from '@/lib/export-sheet';

// Definire interfață TypeScript pentru Utilizator
interface UserProfile {
  id: string;
  username: string | null;
  email: string | null;
  role: string;
  created_at: string;
}

// Sanitizare diacritice speciale pentru export PDF curat
const clean = (text: string | null | undefined): string => {
  if (!text) return '';
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ș/g, 's')
    .replace(/Ș/g, 'S')
    .replace(/ț/g, 't')
    .replace(/Ț/g, 'T');
};

export default function AdminUsersPage() {
  const { locale } = useLocale();
  const en = locale === 'en';
  const supabase = createClient();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Funcție ajutătoare pentru salvarea acțiunii în registrul de audit
  const saveExportLog = async (format: 'PDF' | 'EXCEL') => {
    try {
      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: format === 'PDF' ? 'audit_export_pdf' : 'audit_export_excel',
          description: `Adminul Petru Hârjabă a exportat registrul de utilizatori (${users.length} membri) în format ${format}.`
        }),
      });
    } catch (err) {
      console.error('Eroare la salvarea auditului:', err);
    }
  };

  // 1. Încărcarea utilizatorilor din baza de date
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('id, username, email, role, created_at')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setUsers((data as UserProfile[]) || []);
      } catch (err) {
        console.error('Eroare la încărcarea utilizatorilor:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [supabase]);

  // 2. Export PDF
  const exportToPDF = async () => {
    if (!users || users.length === 0) {
      alert(en ? 'There are no users to export.' : 'Nu există utilizatori de exportat!');
      return;
    }

    const doc = new jsPDF('p', 'mm', 'a4');
    const now = new Date();

    const dateStr = now.toLocaleDateString(en ? 'en-GB' : 'ro-RO', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // Header Reznex
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 26, 'F');

    doc.setTextColor(200, 240, 68);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text('REZNEX PLATFORM', 14, 17);

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('USER DATABASE & PRIVILEGES REPORT', 196, 17, { align: 'right' });

    // Casetă Disclaimer Confidentialitate
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(14, 32, 182, 44, 3, 3, 'F');
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(14, 32, 182, 44, 3, 3, 'D');

    doc.setFont('courier', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text('[ CLASSIFIED // SYSTEM USER REGISTRY SECURITY HEADER ]', 18, 39);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(51, 65, 85);

    doc.text(clean(en ? 'REQUESTED BY : Admin Petru Harjaba' : 'SOLICITAT DE : Admin Petru Harjaba'), 18, 46);
    doc.text(clean(en ? `TIMESTAMP    : ${dateStr} at ${timeStr}` : `TIMESTAMP    : ${dateStr} la ora ${timeStr}`), 18, 51);
    doc.text(clean(en ? `TOTAL USERS  : ${users.length} registered members` : `TOTAL USERS  : ${users.length} membri înregistrați`), 18, 56);

    doc.setTextColor(185, 28, 28);
    doc.setFont('courier', 'bold');
    doc.text(en ? 'WARNING: This document contains personal data protected by the GDPR.' : 'AVERTISMENT: Acest document conține date cu caracter personal (GDPR).', 18, 63);
    doc.text(en ? 'Unauthorized sharing, copying, or disclosure to third parties is STRICTLY PROHIBITED.' : 'Distribuirea, copierea sau transmiterea neautorizată către terți este STRICT INTERZISĂ.', 18, 67);
    doc.text(en ? 'Violations may result in civil and criminal liability under applicable law.' : 'Fapta poate atrage răspundere civilă și penală conform legislației în vigoare.', 18, 71);

    // Tabel Utilizatori
    const tableData = users.map((user) => [
      clean(user.username || (en ? 'No username' : 'Fără username')),
      clean(user.email || (en ? 'Not provided' : 'Nespecificat')),
      new Date(user.created_at).toLocaleDateString(en ? 'en-GB' : 'ro-RO', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      user.role === 'admin' ? 'ADMINISTRATOR' : (en ? 'USER' : 'UTILIZATOR')
    ]);

    autoTable(doc, {
      startY: 82,
      head: [en ? ['Username', 'Email address', 'Date joined', 'Current role'] : ['Nume utilizator', 'Adresă email', 'Data înscrierii', 'Rol curent']],
      body: tableData,
      theme: 'striped',
      headStyles: {
        fillColor: [15, 23, 42],
        textColor: [200, 240, 68],
        fontStyle: 'bold',
        fontSize: 8.5,
        font: 'helvetica'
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
        0: { cellWidth: 45, fontStyle: 'bold' },
        1: { cellWidth: 70 },
        2: { cellWidth: 35, halign: 'center' },
        3: { cellWidth: 32, halign: 'center', fontStyle: 'bold' }
      },
      margin: { left: 14, right: 14 },
      didDrawPage: (data) => {
        const totalPages = doc.getNumberOfPages();
        doc.setFont('courier', 'normal');
        doc.setFontSize(7);
        doc.setTextColor(148, 163, 184);

        doc.text(
          clean(en ? `STRICTLY CONFIDENTIAL | Requested by Admin Petru Harjaba at ${timeStr} (${dateStr})` : `STRICT CONFIDENTIAL | Solicitat de Admin Petru Harjaba la ora ${timeStr} (${dateStr})`),
          14,
          287
        );
        doc.text(
          en ? `Page ${data.pageNumber} of ${totalPages}` : `Pagina ${data.pageNumber} din ${totalPages}`,
          196,
          287,
          { align: 'right' }
        );
      }
    });

    const fileName = `Users_Registry_Reznex_${now.toISOString().slice(0, 10)}_${now.getHours()}-${now.getMinutes()}-${now.getSeconds()}.pdf`;
    doc.save(fileName);

    await saveExportLog('PDF');
  };

  // 3. Export Excel
  const exportToExcel = async () => {
    if (!users || users.length === 0) {
      alert(en ? 'There are no users to export.' : 'Nu există utilizatori de exportat!');
      return;
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString(en ? 'en-GB' : 'ro-RO');
    const timeStr = now.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const formattedData = users.map((user) => ({
      [en ? 'User ID' : 'ID utilizator']: user.id,
      [en ? 'Username' : 'Nume utilizator']: user.username || (en ? 'No username' : 'Fără username'),
      'Email': user.email || (en ? 'Not provided' : 'Nespecificat'),
      [en ? 'Role' : 'Rol']: user.role === 'admin' ? 'ADMINISTRATOR' : (en ? 'USER' : 'UTILIZATOR'),
      [en ? 'Date joined' : 'Data înscrierii']: new Date(user.created_at).toLocaleString(en ? 'en-GB' : 'ro-RO'),
      [en ? 'Requested by' : 'Solicitat de']: 'Admin Petru Harjaba',
      [en ? 'Exported at' : 'Data exportului']: en ? `${dateStr} at ${timeStr}` : `${dateStr} la ora ${timeStr}`,
      [en ? 'Security notice' : 'Avertisment de securitate']: en ? 'STRICTLY CONFIDENTIAL - GDPR-PROTECTED DATA - UNAUTHORIZED SHARING IS PROHIBITED' : 'STRICT CONFIDENTIAL - DATE PROTEJATE GDPR - DISTRIBUIREA NEAUTORIZATĂ ESTE INTERZISĂ'
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);

    const max_widths = formattedData.reduce((w, r) => {
      return Object.keys(r).map((key, i) => {
        const val = String((r as Record<string, unknown>)[key] || '');
        return Math.max(w[i] || 10, val.length + 3);
      });
    }, [] as number[]);

    worksheet['!cols'] = max_widths.map(w => ({ wch: Math.min(w, 50) }));

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, en ? 'Reznex Members' : 'Membri Reznex');

    const fileName = `Users_Registry_Reznex_${now.toISOString().slice(0, 10)}_${now.getHours()}-${now.getMinutes()}-${now.getSeconds()}.xlsx`;
    XLSX.writeFile(workbook, fileName);

    await saveExportLog('EXCEL');
  };

  // 4. Schimbare Rol
  const handleToggleRole = async (userId: string, currentRole: string, username: string | null) => {
    const displayName = username || (en ? 'Unnamed user' : 'Utilizator fără nume');
    const nextRole = currentRole === 'admin' ? 'user' : 'admin';
    const confirmChange = confirm(en ? `Change ${displayName}'s role to ${nextRole.toUpperCase()}?` : `Sigur vrei să schimbi rolul lui "${displayName}" în ${nextRole.toUpperCase()}?`);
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
          description: `Adminul a modificat rolul utilizatorului "${displayName}" din "${currentRole}" în "${nextRole}".`
        }),
      });

      alert(en ? `Role updated to ${nextRole.toUpperCase()}.` : `Rolul a fost actualizat cu succes în ${nextRole.toUpperCase()}!`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : (en ? 'Unknown error' : 'Eroare necunoscută');
      alert(en ? `Could not update the role: ${message}` : `Eroare la actualizarea rolului: ${message}`);
    }
  };

  // 5. Ștergere Utilizator
  const handleDeleteUser = async (userId: string, username: string | null) => {
    const displayName = username || (en ? 'Unnamed user' : 'Utilizator fără nume');
    const confirmDelete = confirm(en ? `⚠️ WARNING! Permanently delete ${displayName}'s profile? This action cannot be undone.` : `⚠️ ATENȚIE! Sigur vrei să ștergi definitiv profilul lui "${displayName}"? Această acțiune este ireversibilă.`);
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
          description: `Adminul a șters definitiv contul/profilul utilizatorului: "${displayName}" (ID: ${userId}).`
        }),
      });

      alert(en ? 'The user was removed successfully.' : 'Utilizatorul a fost eliminat cu succes!');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : (en ? 'Unknown error' : 'Eroare necunoscută');
      alert(en ? `Could not delete the user: ${message}` : `Eroare la ștergerea utilizatorului: ${message}`);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 bg-slate-50/50 p-4 sm:p-6 md:p-8 rounded-3xl min-h-screen text-slate-900">
      
      {/* HEADER LIGHT CU ACCENT LIME & BUTOANE EXPORT */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-white border border-slate-200/80 shadow-sm">
        <div className="pointer-events-none absolute -left-10 -top-10 h-64 w-64 rounded-full bg-[#c8f044]/20 blur-[80px]" />
        
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              {en ? 'User management' : 'Management utilizatori'}
            </h1>
            <p className="max-w-xl text-xs sm:text-sm font-semibold text-slate-500">
              {en ? 'Manage Reznex community members, update administrator permissions, or remove abusive accounts.' : 'Gestionează membrii comunității Reznex, modifică permisiunile administrative sau elimină conturile abuzive.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={exportToPDF}
              disabled={loading || users.length === 0}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-[#c8f044] hover:bg-slate-800 transition-all shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <FileText size={15} />
              <span>Export PDF</span>
            </button>

            <button
              onClick={exportToExcel}
              disabled={loading || users.length === 0}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition-all shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <FileSpreadsheet size={15} />
              <span>Export Excel</span>
            </button>

            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 px-3.5 py-2.5 text-xs font-black uppercase tracking-wider text-slate-700">
              <Users size={14} className="text-[#88ad05]" />
              <span>{users.length} {en ? 'members' : 'membri'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* TABEL UTILIZATORI LIGHT */}
      <div className="overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-sm">
        <div className="border-b border-slate-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-black text-slate-900 uppercase tracking-wide">{en ? 'Member directory' : 'Registru membri'}</h2>
            <p className="mt-0.5 text-xs font-semibold text-slate-500">{en ? 'All accounts registered on the platform' : 'Lista completă a conturilor create pe platformă'}</p>
          </div>

          <div className="text-right">
            <span className="text-[11px] font-bold text-slate-400 block">
              {en ? 'Active session:' : 'Sesiune activă:'} <strong className="text-slate-700">Petru Hârjabă</strong>
            </span>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs font-bold text-slate-400 animate-pulse">
            {en ? 'Loading users...' : 'Se încarcă lista de utilizatori...'}
          </div>
        ) : users.length === 0 ? (
          <div className="p-12 text-center text-xs font-bold text-slate-400">
            {en ? 'No users were found in the database.' : 'Nu a fost găsit niciun utilizator în baza de date.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  <th className="py-4 px-6">{en ? 'User / email' : 'Utilizator / email'}</th>
                  <th className="py-4 px-6">{en ? 'Joined' : 'Dată înscriere'}</th>
                  <th className="py-4 px-6">{en ? 'Current role' : 'Rol curent'}</th>
                  <th className="py-4 px-6 text-right">{en ? 'Actions' : 'Acțiuni'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-bold text-slate-700">
                {users.map((user) => (
                  <tr key={user.id} className="transition-colors hover:bg-slate-50/50">
                    
                    {/* Username & Email */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="font-extrabold text-slate-900">{user.username || (en ? 'No username' : 'Fără username')}</div>
                      <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400 mt-0.5">
                        <Mail size={12} />
                        <span>{user.email || (en ? 'Not provided' : 'Nespecificat')}</span>
                      </div>
                    </td>

                    {/* Data Înscrierii */}
                    <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs font-semibold">
                        <Calendar size={13} className="text-slate-400" />
                        <span>
                          {new Date(user.created_at).toLocaleDateString(en ? 'en-GB' : 'ro-RO', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </td>

                    {/* Rol */}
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

                    {/* Acțiuni */}
                    <td className="py-4 px-6 text-right whitespace-nowrap text-xs">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleToggleRole(user.id, user.role, user.username)}
                          title={en ? 'Change role' : 'Schimbă rol'}
                          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 bg-slate-100 border border-slate-200 text-slate-700 font-bold hover:bg-slate-200 hover:text-slate-900 transition-all cursor-pointer"
                        >
                          <UserCheck size={14} />
                          <span>{en ? 'Change role' : 'Schimbă rolul'}</span>
                        </button>

                        <button 
                          onClick={() => handleDeleteUser(user.id, user.username)}
                          title={en ? 'Delete permanently' : 'Șterge definitiv'}
                          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 bg-rose-50 border border-rose-100 text-rose-600 font-bold hover:bg-rose-100 transition-all cursor-pointer"
                        >
                          <Trash2 size={14} />
                          <span>{en ? 'Delete' : 'Șterge'}</span>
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
