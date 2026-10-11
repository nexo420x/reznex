import { verifyAdminServer } from '@/lib/admin-auth';
import AdminMfaForm from './AdminMfaForm';
import AccessDenied from './AccessDenied';

export const dynamic = 'force-dynamic';

export default async function AdminMfaPage() {
  const auth = await verifyAdminServer();
  // The database restricts the admin role to its immutable owner.
  // MFA_REQUIRED is returned only after authenticated profile/role validation.
  const eligible = auth.user && auth.profile?.role === 'admin'
    && (auth.isAdmin || auth.error === 'MFA_REQUIRED');
  if (!eligible) return <AccessDenied />;
  return <AdminMfaForm userId={auth.user.id} />;
}
