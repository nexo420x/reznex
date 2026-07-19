'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
// 💡 Am adăugat icon-ul BarChart3 pentru secțiunea de analize
import { LayoutDashboard, Users, FolderKanban, ShieldAlert, BarChart3, Menu, X } from 'lucide-react';

type AdminSidebarProps = {
  displayName: string;
  initial: string;
  role?: string;
};

// ─── CONFIGURARE REPREZENTARE MENIU ───
const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Analize Live', href: '/admin/analytics', icon: BarChart3 }, // 👈 Noua pagină din Supabase
  { label: 'Utilizatori', href: '/admin/users', icon: Users },
  { label: 'Proiecte', href: '/admin/projects', icon: FolderKanban },
  { label: 'Audit Logs', href: '/admin/logs', icon: ShieldAlert },
];

export default function AdminSidebar({ displayName, initial, role }: AdminSidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  const isActive = (href: string) =>
    href === '/admin' ? pathname === '/admin' : pathname?.startsWith(href);

  const NavList = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex flex-col gap-1 px-4">
      {navItems.map((item) => {
        const active = isActive(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
              active
                ? 'bg-slate-900 text-white shadow-sm shadow-slate-900/10'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Icon
              size={18}
              strokeWidth={active ? 2 : 1.7}
              className={`transition-colors duration-200 ${
                active ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
              }`}
            />
            <span className="tracking-tight">{item.label}</span>
            {active && (
              <span className="ml-auto h-1 w-1 rounded-full bg-white/80" />
            )}
          </Link>
        );
      })}
    </nav>
  );

  const UserFooter = () => (
    <div className="p-4">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 p-3 backdrop-blur-md">
        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-tr from-slate-800 to-slate-950 shadow-sm border border-slate-200/50">
          {!imageError ? (
            <Image
              src="/petru.png"
              alt={displayName}
              fill
              sizes="36px"
              className="object-cover"
              priority
              onError={() => setImageError(true)}
            />
          ) : (
            <span className="text-xs font-bold tracking-wider text-white">
              {initial}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold tracking-tight text-slate-800">{displayName}</p>
          <p className="truncate text-[10px] font-medium uppercase tracking-wider text-slate-400">{role || 'Administrator'}</p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* ─── TOPBAR MOBIL ─── */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-white/80 backdrop-blur-md px-5 py-3.5 md:hidden sticky top-0 z-40">
        <span className="rz-font-display bg-gradient-to-r from-slate-950 to-slate-700 bg-clip-text text-base font-bold tracking-tight text-transparent">
          Reznex <span className="font-medium text-slate-400">ADMIN</span>
        </span>
        <button
          onClick={() => setOpen(true)}
          className="rounded-xl border border-slate-200/60 p-2 text-slate-700 transition-all hover:bg-slate-50 active:scale-95"
          aria-label="Deschide meniul"
        >
          <Menu size={18} />
        </button>
      </div>

      {/* ─── DRAWER MOBIL ─── */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-slate-950/20 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setOpen(false)}
          />
          <div className="relative flex h-full w-72 max-w-[85%] flex-col bg-white border-r border-slate-100 shadow-[25px_0_50px_-15px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between px-6 py-5">
              <span className="rz-font-display bg-gradient-to-r from-slate-950 to-slate-700 bg-clip-text text-base font-bold tracking-tight text-transparent">
                Reznex <span className="font-medium text-slate-400">ADMIN</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                className="rounded-xl p-2 text-slate-400 border border-transparent transition-all hover:bg-slate-50 hover:text-slate-700"
                aria-label="Închide meniul"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mt-2 flex-1 overflow-y-auto">
              <NavList onNavigate={() => setOpen(false)} />
            </div>
            <UserFooter />
          </div>
        </div>
      )}

      {/* ─── SIDEBAR DESKTOP ─── */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-100 bg-white md:flex lg:w-72">
        <div className="px-7 py-6 mb-2">
          <span className="rz-font-display bg-gradient-to-r from-slate-950 to-slate-700 bg-clip-text text-lg font-bold tracking-tight text-transparent">
            Reznex <span className="font-medium text-slate-400">ADMIN</span>
          </span>
        </div>
        <div className="flex-1 overflow-y-auto pb-4">
          <NavList />
        </div>
        <UserFooter />
      </aside>
    </>
  );
}