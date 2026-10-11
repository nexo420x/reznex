import { redirect } from 'next/navigation';
import { verifyAdminServer } from '@/lib/admin-auth';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminWelcome from '@/components/admin/AdminWelcome';
import AdminTopbar from '@/components/admin/AdminTopbar';
import AdminDeparture from '@/components/admin/AdminDeparture';
import './admin.css';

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
    <AdminWelcome>
    <AdminDeparture>
    <div className="admin-workspace">
      <AdminSidebar displayName={displayName} initial={initial} role={role} />

      <main className="admin-content">
        <AdminTopbar />
        <div className="admin-pages">{children}</div>
      </main>
    </div>
    </AdminDeparture>
    </AdminWelcome>
  );
}
