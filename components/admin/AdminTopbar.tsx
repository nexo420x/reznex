'use client';

import { ShieldCheck } from 'lucide-react';
import { useTranslations } from '@/context/LocaleContext';

export default function AdminTopbar() {
  const t = useTranslations();
  return <header className="admin-topbar">
    <p>Reznex <span aria-hidden="true">/</span> {t('admin.design.workspace', 'Administrare')}</p>
    <span className="flex items-center gap-2"><ShieldCheck size={14} strokeWidth={1.5} aria-hidden="true" />{t('admin.design.session', 'Acces proprietar · Autentificare în doi pași')}</span>
  </header>;
}
