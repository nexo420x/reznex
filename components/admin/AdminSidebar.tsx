'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LayoutDashboard, Users, FolderKanban, Menu, X } from 'lucide-react';

type AdminSidebarProps = {
  displayName: string;
  initial: string;
  role?: string;
};

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Utilizatori', href: '/admin/users', icon: Users },
  { label: 'Proiecte', href: '/admin/projects', icon: FolderKanban },
];

export default function AdminSidebar({ displayName, initial, role }: AdminSidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/admin' ? pathname === '/admin' : pathname?.startsWith(href);

  const NavList = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex flex-col gap-1 px-3">
      {navItems.map((item) => {
        const active = isActive(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
              active
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Icon
              size={18}
              strokeWidth={active ? 2 : 1.7}
              className={active ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}
            />
            <span>{item.label}</span>
            {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-500" />}
          </Link>
        );
      })}
    </nav>
  );

  const UserFooter = () => (
    <div className="border-t border-slate-100 p-4">
      <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-800 to-slate-950 text-sm font-bold text-white">
          {initial}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-800">{displayName}</p>
          <p className="truncate text-xs text-slate-400">{role || 'Administrator'}</p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Topbar mobil */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:hidden">
        <span className="rz-font-display bg-gradient-to-r from-slate-900 to-indigo-600 bg-clip-text text-lg font-bold text-transparent">
          Admin Reznex
        </span>
        <button
          onClick={() => setOpen(true)}
          className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-50"
          aria-label="Deschide meniul"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Drawer mobil */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-slate-900/25 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative flex h-full w-72 max-w-[80%] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4">
              <span className="rz-font-display bg-gradient-to-r from-slate-900 to-indigo-600 bg-clip-text text-lg font-bold text-transparent">
                Admin Reznex
              </span>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-700"
                aria-label="Închide meniul"
              >
                <X size={18} />
              </button>
            </div>
            <div className="mt-2 flex-1 overflow-y-auto">
              <NavList onNavigate={() => setOpen(false)} />
            </div>
            <UserFooter />
          </div>
        </div>
      )}

      {/* Sidebar desktop */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white md:flex lg:w-72">
        <div className="px-6 py-6">
          <span className="rz-font-display bg-gradient-to-r from-slate-900 to-indigo-600 bg-clip-text text-xl font-bold text-transparent">
            Admin Reznex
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