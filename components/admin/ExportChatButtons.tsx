// src/components/ExportChatButtons.tsx
'use client';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from '@/lib/export-sheet';
import { FileText, FileSpreadsheet } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

interface ChatSession {
  id: string;
  title: string;
  created_at: string;
  username?: string;
  email?: string;
}

interface ChatMessage {
  id: string;
  chat_id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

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

export default function ExportChatButtons({
  chats,
  allMessagesDecrypted,
}: {
  chats: ChatSession[];
  allMessagesDecrypted: ChatMessage[];
}) {
  const toast = useToast();

  const saveExportLog = async (format: 'PDF' | 'EXCEL') => {
    try {
      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: format === 'PDF' ? 'audit_export_chat_pdf' : 'audit_export_chat_excel',
          description: `Adminul Petru Hârjabă a exportat registrul de conversații RezAI (${chats.length} sesiuni) în format ${format}.`,
        }),
      });
    } catch (err) {
      console.error('Eroare salvare audit:', err);
    }
  };

  const exportToPDF = async () => {
    if (!chats || chats.length === 0) {
      toast.info('Nu există conversații de exportat!');
      return;
    }

    const doc = new jsPDF('p', 'mm', 'a4');
    const now = new Date();
    const dateStr = now.toLocaleDateString('ro-RO', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // NASA Header
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 26, 'F');

    doc.setTextColor(200, 240, 68);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('REZNEX ENGINEERING NETWORK', 14, 14);

    doc.setTextColor(255, 255, 255);
    doc.setFont('courier', 'bold');
    doc.setFontSize(8);
    doc.text('REZAI DECRYPTED LOGS AUDIT', 196, 14, { align: 'right' });

    doc.setTextColor(148, 163, 184);
    doc.setFontSize(7);
    doc.text('CLASSIFIED // LEVEL-5 SYSTEM ACCESS ONLY', 14, 20);

    // Disclaimer Security Header
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(14, 30, 182, 44, 3, 3, 'F');
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(14, 30, 182, 44, 3, 3, 'D');

    doc.setFont('courier', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text('[ RESTRICTED LOGS // DECRYPTION KEY: AES-256-CBC VALIDATED ]', 18, 37);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(51, 65, 85);

    doc.text(clean(`OPERATOR AUDIT : Admin Petru Harjaba`), 18, 44);
    doc.text(clean(`TIMESTAMP      : ${dateStr} la ora ${timeStr}`), 18, 49);
    doc.text(clean(`TOTAL CHATS    : ${chats.length} sesiuni extrase`), 18, 54);

    doc.setTextColor(225, 29, 72);
    doc.setFont('courier', 'bold');
    doc.text('AVERTISMENT CONFIDENTIALITATE & SECURITATE:', 18, 61);
    doc.text('Acest raport contine transcripturi decriptate din baza de date.', 18, 65);
    doc.text('Difuzarea neautorizata este STRICT INTERZISA conform normelor GDPR.', 18, 69);

    const tableData: string[][] = [];

    chats.forEach((chat) => {
      const chatMsgs = allMessagesDecrypted.filter((m) => m.chat_id === chat.id);
      const userLabel = clean(chat.username || 'Anonim');
      const chatTitle = clean(chat.title || 'Conversatie fara titlu');

      if (chatMsgs.length === 0) {
        tableData.push([chatTitle, userLabel, 'SYSTEM', clean('[Fara mesaje stocate]')]);
      } else {
        chatMsgs.forEach((msg) => {
          const contentText = clean(msg.content);
          tableData.push([
            chatTitle,
            userLabel,
            msg.role === 'user' ? 'USER' : 'REZAI',
            contentText.length > 120 ? contentText.substring(0, 120) + '...' : contentText,
          ]);
        });
      }
    });

    autoTable(doc, {
      startY: 78,
      head: [['Titlu Sesiune', 'Utilizator', 'Expeditor', 'Continut Mesaj (Decriptat)']],
      body: tableData,
      theme: 'striped',
      headStyles: {
        fillColor: [15, 23, 42],
        textColor: [200, 240, 68],
        fontStyle: 'bold',
        fontSize: 8,
        font: 'helvetica',
      },
      styles: {
        font: 'helvetica',
        fontSize: 7.5,
        textColor: [30, 41, 59],
        cellPadding: 2.5,
        overflow: 'linebreak',
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
      columnStyles: {
        0: { cellWidth: 40, fontStyle: 'bold' },
        1: { cellWidth: 30 },
        2: { cellWidth: 20, halign: 'center', fontStyle: 'bold' },
        3: { cellWidth: 92 },
      },
      margin: { left: 14, right: 14 },
      didDrawPage: (data) => {
        const totalPages = doc.getNumberOfPages();
        doc.setFont('courier', 'normal');
        doc.setFontSize(7);
        doc.setTextColor(148, 163, 184);

        doc.text(
          clean(`CONFIDENTIAL // REZNEX AI LOGS | Decriptat de Admin la ora ${timeStr} (${dateStr})`),
          14,
          287
        );
        doc.text(`Pagina ${data.pageNumber} din ${totalPages}`, 196, 287, { align: 'right' });
      },
    });

    const fileName = `RezAI_Classified_Logs_${now.toISOString().slice(0, 10)}.pdf`;
    doc.save(fileName);
    await saveExportLog('PDF');
  };

  const exportToExcel = async () => {
    if (!chats || chats.length === 0) {
      toast.info('Nu există conversații de exportat!');
      return;
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString('ro-RO');
    const timeStr = now.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const formattedRows: Record<string, string>[] = [];

    chats.forEach((chat) => {
      const chatMsgs = allMessagesDecrypted.filter((m) => m.chat_id === chat.id);

      if (chatMsgs.length === 0) {
        formattedRows.push({
          'ID Sesiune': chat.id,
          'Titlu Conversatie': chat.title || 'Fara titlu',
          'Utilizator': chat.username || 'Anonim',
          'Expeditor': 'N/A',
          'Mesaj Decriptat': '[Fara mesaje stocate]',
          'Data Mesaj': new Date(chat.created_at).toLocaleString('ro-RO'),
          'Criptare BD': 'AES-256-CBC OK',
          'Solicitat De': 'Admin Petru Harjaba',
          'Export Time': `${dateStr} ${timeStr}`,
          'Security Flag': 'CLASSIFIED LOGS - REZNEX INTERNAL USE ONLY',
        });
      } else {
        chatMsgs.forEach((msg) => {
          formattedRows.push({
            'ID Sesiune': chat.id,
            'Titlu Conversatie': chat.title || 'Fara titlu',
            'Utilizator': chat.username || 'Anonim',
            'Expeditor': msg.role === 'user' ? 'UTILIZATOR' : 'REZAI ASSISTANT',
            'Mesaj Decriptat': msg.content,
            'Data Mesaj': new Date(msg.created_at).toLocaleString('ro-RO'),
            'Criptare BD': 'AES-256-CBC OK',
            'Solicitat De': 'Admin Petru Harjaba',
            'Export Time': `${dateStr} ${timeStr}`,
            'Security Flag': 'CLASSIFIED LOGS - REZNEX INTERNAL USE ONLY',
          });
        });
      }
    });

    const worksheet = XLSX.utils.json_to_sheet(formattedRows);
    const max_widths = formattedRows.reduce((w, r) => {
      return Object.keys(r).map((key, i) => {
        const val = String((r as Record<string, unknown>)[key] || '');
        return Math.max(w[i] || 10, val.length + 3);
      });
    }, [] as number[]);

    worksheet['!cols'] = max_widths.map((w) => ({ wch: Math.min(w, 60) }));

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Logs RezAI');

    const fileName = `RezAI_Classified_Logs_${now.toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(workbook, fileName);
    await saveExportLog('EXCEL');
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        onClick={exportToPDF}
        className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-[#c8f044] hover:bg-slate-800 transition-all shadow-sm active:scale-95 cursor-pointer"
      >
        <FileText size={15} />
        <span>Export PDF (Classified)</span>
      </button>

      <button
        onClick={exportToExcel}
        className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition-all shadow-sm active:scale-95 cursor-pointer"
      >
        <FileSpreadsheet size={15} />
        <span>Export Excel</span>
      </button>
    </div>
  );
}