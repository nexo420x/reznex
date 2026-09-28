'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';

type AdminSidebarProps = {
  displayName: string;
  initial: string;
  role?: string;
};

// ─── SVG-URI CUSTOM MINIMALISTE & TEHNICE ───
const Icons = {
  Dashboard: ({ className }: { className?: string }) => (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  ),
  Chats: ({ className }: { className?: string }) => (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 0 0-7.07 17.07L3 21l1.93-1.93A10 10 0 1 0 12 2z" />
      <path d="M8 9h8" />
      <path d="M8 13h5" />
    </svg>
  ),
  Analytics: ({ className }: { className?: string }) => (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  ),
  Users: ({ className }: { className?: string }) => (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Projects: ({ className }: { className?: string }) => (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 7h-9" />
      <path d="M14 17H5" />
      <circle cx="17" cy="17" r="3" />
      <circle cx="7" cy="7" r="3" />
    </svg>
  ),
  Logs: ({ className }: { className?: string }) => (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  Shield: ({ className }: { className?: string }) => (
    <svg className={className} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  Mail: ({ className }: { className?: string }) => (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
};

// ─── CONFIGURARE REPREZENTARE MENIU (INCLUSIV REZAI CHATS) ───
const navItems = [
  { id: 'dashboard', href: '/admin', icon: Icons.Dashboard },
  { id: 'newsletter', href: '/admin/newsletter', icon: Icons.Mail },
  { id: 'rezaiLogs', href: '/admin/chats', icon: Icons.Chats },
  { id: 'analytics', href: '/admin/analytics', icon: Icons.Analytics },
  { id: 'users', href: '/admin/users', icon: Icons.Users },
  { id: 'projects', href: '/admin/projects', icon: Icons.Projects },
  { id: 'auditLogs', href: '/admin/logs', icon: Icons.Logs },
];

export default function AdminSidebar({ displayName, initial, role }: AdminSidebarProps) {
  const pathname = usePathname();
  const { locale } = useLocale();
  const labels: Record<string, string> = locale === 'en'
    ? { dashboard: 'Dashboard', newsletter: 'Newsletter', rezaiLogs: 'RezAI chats', analytics: 'Live analytics', users: 'Users', projects: 'Projects', auditLogs: 'Audit logs' }
    : { dashboard: 'Dashboard', newsletter: 'Newsletter', rezaiLogs: 'Jurnale RezAI', analytics: 'Analize live', users: 'Utilizatori', projects: 'Proiecte', auditLogs: 'Jurnal de audit' };
  const [open, setOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  const isActive = (href: string) =>
    href === '/admin' ? pathname === '/admin' : pathname?.startsWith(href);

  const NavList = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex flex-col gap-1.5 px-4">
      {navItems.map((item) => {
        const active = isActive(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-black transition-all duration-200 ${
              active
                ? 'bg-[#c8f044] text-black shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Icon
              className={`transition-colors duration-200 ${
                active ? 'text-black' : 'text-slate-400 group-hover:text-slate-700'
              }`}
            />
            <span className="tracking-wide uppercase text-[11px]">{labels[item.id]}</span>
            {active && (
              <span className="ml-auto h-2 w-2 rounded-full bg-black shadow-sm" />
            )}
          </Link>
        );
      })}
    </nav>
  );

  const UserFooter = () => (
    <div className="p-4 border-t border-slate-100 space-y-3">
      {/* BADGE SECURIZAT REZNEX ENGINEERING NETWORK */}
      <div className="rounded-xl bg-slate-900 p-2.5 text-white border border-slate-800">
        <div className="flex items-center gap-2">
          <Icons.Shield className="text-[#c8f044]" />
          <span className="text-[9px] font-black uppercase tracking-wider text-[#c8f044]">
            {locale === 'en' ? 'Secure // Internal node' : 'Securizat // Nod intern'}
          </span>
        </div>
        <p className="mt-1 text-[8px] font-bold font-mono text-slate-400 leading-tight tracking-tight">
          REZNEX ENGINEERING NETWORK
        </p>
      </div>

      {/* FOOTER USER PROFIL */}
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-[#c8f044] p-0.5 bg-white shadow-sm">
          {!imageError ? (
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image
                src="/petru2.png"
                alt={displayName}
                fill
                sizes="40px"
                className="object-cover"
                priority
                onError={() => setImageError(true)}
              />
            </div>
          ) : (
            <span className="text-xs font-black tracking-wider text-slate-900">
              {initial}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-black tracking-tight text-slate-900">{displayName}</p>
          <p className="truncate text-[10px] font-bold uppercase tracking-wider text-[#7aa200]">
            {role || 'Administrator'}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* ─── TOPBAR MOBIL ─── */}
      <div className="flex items-center justify-between border-b border-slate-200/80 bg-white/90 backdrop-blur-md px-5 py-3.5 md:hidden sticky top-0 z-40">
        <span className="text-base font-black tracking-tight text-slate-900">
          Reznex <span className="text-[#7aa200]">ADMIN</span>
        </span>
        <button
          onClick={() => setOpen(true)}
          className="rounded-xl border border-slate-200 p-2 text-slate-700 transition-all hover:bg-slate-100 active:scale-95 cursor-pointer"
          aria-label={locale === 'en' ? 'Open menu' : 'Deschide meniul'}
        >
          <Menu size={18} />
        </button>
      </div>

      {/* ─── DRAWER MOBIL ─── */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setOpen(false)}
          />
          <div className="relative flex h-full w-72 max-w-[85%] flex-col bg-white border-r border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <span className="text-base font-black tracking-tight text-slate-900">
                Reznex <span className="text-[#7aa200]">ADMIN</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                className="rounded-xl p-2 text-slate-400 border border-transparent transition-all hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label={locale === 'en' ? 'Close menu' : 'Închide meniul'}
              >
                <X size={16} />
              </button>
            </div>
            <div className="mt-4 flex-1 overflow-y-auto">
              <NavList onNavigate={() => setOpen(false)} />
            </div>
            <UserFooter />
          </div>
        </div>
      )}

      {/* ─── SIDEBAR DESKTOP ─── */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white md:flex lg:w-72">
        <div className="px-7 py-6 mb-2 border-b border-slate-100">
          <span className="text-lg font-black tracking-tight text-slate-900">
            Reznex <span className="text-[#7aa200]">ADMIN</span>
          </span>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <NavList />
        </div>
        <UserFooter />
      </aside>
    </>
  );
}
