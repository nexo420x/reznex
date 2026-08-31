'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
import { LayoutDashboard, Users, FolderKanban, ShieldAlert, BarChart3, Menu, X } from 'lucide-react';

type AdminSidebarProps = {
  displayName: string;
  initial: string;
  role?: string;
};

// ─── CONFIGURARE REPREZENTARE MENIU ───
const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Analize Live', href: '/admin/analytics', icon: BarChart3 },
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
              size={18}
              strokeWidth={active ? 2.5 : 2}
              className={`transition-colors duration-200 ${
                active ? 'text-black' : 'text-slate-400 group-hover:text-slate-700'
              }`}
            />
            <span className="tracking-wide uppercase text-[11px]">{item.label}</span>
            {active && (
              <span className="ml-auto h-2 w-2 rounded-full bg-black shadow-sm" />
            )}
          </Link>
        );
      })}
    </nav>
  );

  const UserFooter = () => (
    <div className="p-4 border-t border-slate-100">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3">
        {/* AVATAR ROTUND CU ACCENT LIME */}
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
          aria-label="Deschide meniul"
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
                aria-label="Închide meniul"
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