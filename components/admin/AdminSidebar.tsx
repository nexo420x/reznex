'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { LayoutDashboard, Mail, MessageSquare, ChartNoAxesCombined, Users, FolderKanban, ShieldCheck, Menu, ArrowUpRight } from 'lucide-react';
import { useTranslations } from '@/context/LocaleContext';
import AdminPortrait from './AdminPortrait';

const items = [
  { href: '/admin', key: 'overview', label: 'Privire de ansamblu', icon: LayoutDashboard },
  { href: '/admin/users', key: 'members', label: 'Membri', icon: Users },
  { href: '/admin/projects', key: 'projects', label: 'Proiecte', icon: FolderKanban },
  { href: '/admin/chats', key: 'conversations', label: 'Conversații RezAI', icon: MessageSquare },
  { href: '/admin/analytics', key: 'analytics', label: 'Statistici', icon: ChartNoAxesCombined },
  { href: '/admin/newsletter', key: 'newsletter', label: 'Newsletter', icon: Mail },
  { href: '/admin/logs', key: 'audit', label: 'Jurnal de audit', icon: ShieldCheck },
];

export default function AdminSidebar({ displayName, initial }: { displayName: string; initial: string; role?: string }) {
  const pathname = usePathname();
  const t = useTranslations();
  const mobile = useRef<HTMLDetailsElement>(null);
  const brand = <><Image src="/logo-circle.png" alt="Reznex" width={30} height={30} /><span>Reznex<small>{t('admin.design.workspace', 'Administrare')}</small></span></>;
  const navigation = <nav className="admin-navigation" aria-label={t('admin.design.navigation', 'Navigare administrare')}>
    {items.map(item => <Link key={item.href} href={item.href} aria-current={(item.href === '/admin' ? pathname === item.href : pathname.startsWith(item.href)) ? 'page' : undefined} onClick={() => { if (mobile.current) mobile.current.open = false; }}><item.icon size={17} strokeWidth={1.5} aria-hidden="true" />{t('admin.design.' + item.key, item.label)}</Link>)}
    <Link href="/" onClick={() => { if (mobile.current) mobile.current.open = false; }}><ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />{t('admin.design.website', 'Înapoi la site')}</Link>
  </nav>;
  return <>
    <details className="admin-mobile" ref={mobile} onKeyDown={event => { if (event.key === 'Escape' && mobile.current) mobile.current.open = false; }}>
      <summary aria-label={t('admin.design.menu', 'Meniu administrare')}><span className="flex items-center gap-3 text-sm font-semibold">{brand}</span><span className="flex items-center gap-3"><AdminPortrait size={30} /><Menu size={20} aria-hidden="true" /></span></summary>
      {navigation}
    </details>
    <aside className="admin-sidebar">
      <Link href="/admin" className="admin-brand">{brand}</Link>
      {navigation}
      <div className="admin-identity">
        <div className="flex items-center gap-3"><AdminPortrait size={40} /><div className="min-w-0"><p className="admin-identity-name truncate">{displayName}</p><p className="admin-identity-label">{t('admin.design.owner', 'Proprietar')}</p></div></div>
        <p className="admin-network">REZNEX ENGINEERING NETWORK</p>
      </div>
    </aside>
  </>;
}
