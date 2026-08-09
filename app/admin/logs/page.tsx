import { createClient } from '@/lib/supabase/server';
import AuditLogsClient from '@/components/admin/AuditLogsClient';

export default async function AuditLogsPage() {
  const supabase = await createClient();

  const { data: logs, error } = await supabase
    .from('audit_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    console.error('Eroare la preluarea logurilor din baza de date:', error);
  }

  return <AuditLogsClient logs={logs || []} />;
}