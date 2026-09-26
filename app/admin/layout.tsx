import { redirect } from 'next/navigation';
import { verifyAdminServer } from '@/lib/admin-auth';
import AdminSidebar from '@/components/admin/AdminSidebar';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // ─── Guard Server Side imuabil pentru întreaga secțiune /admin ───
  const authResult = await verifyAdminServer();

  if (!authResult.isAdmin) {
    if (authResult.error === 'MFA_REQUIRED') redirect('/auth/mfa');
    // Dacă utilizatorul nu este autentificat ca admin pe server, îl trimitem pe pagina principală
    redirect('/');
  }

  const displayName = authResult.profile?.username || authResult.user?.email || 'Admin';
  const role = authResult.profile?.role || 'Administrator';
  const initial = displayName?.[0]?.toUpperCase() || 'A';

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f8fb] md:flex-row">
      {/* ─── Design tokens comune: fonturi + clase utilitare partajate ─── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@500;600&family=Inter:wght@400;500;600&display=swap');

        .rz-font-display { font-family: 'Space Grotesk', ui-sans-serif, system-ui, sans-serif; }
        .rz-font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
        .rz-font-body { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }

        .rz-card {
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 10px 24px -14px rgba(15, 23, 42, 0.12);
        }

        .rz-rise { animation: rz-rise 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes rz-rise { 0% { opacity: 0; transform: translateY(10px); } 100% { opacity: 1; transform: translateY(0); } }
      `}</style>

      <AdminSidebar displayName={displayName} initial={initial} role={role} />

      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1600px] p-3 sm:p-5 md:p-8">{children}</div>
      </main>
    </div>
  );
}
