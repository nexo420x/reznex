import { createClient } from '@/lib/supabase/server';

export interface AdminAuthResult {
  isAdmin: boolean;
  user: any | null;
  profile: any | null;
  error: string | null;
}

export async function verifyAdminServer(): Promise<AdminAuthResult> {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        isAdmin: false,
        user: null,
        profile: null,
        error: 'Neautorizat. Sesiune lipsă sau expirată.',
      };
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, username, email, role')
      .eq('id', user.id)
      .single();

    if (profileError || !profile || profile.role !== 'admin') {
      return {
        isAdmin: false,
        user,
        profile: profile || null,
        error: 'Neautorizat. Nu aveți permisiuni de administrator.',
      };
    }

    const { data: assurance, error: assuranceError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assuranceError || assurance?.currentLevel !== 'aal2') {
      return { isAdmin: false, user, profile, error: 'MFA_REQUIRED' };
    }
    return {
      isAdmin: true,
      user,
      profile,
      error: null,
    };
  } catch (err: any) {
    console.error('Eroare critică la verificarea permisiunilor admin pe server:', err);
    return {
      isAdmin: false,
      user: null,
      profile: null,
      error: 'Eroare internă de autentificare server.',
    };
  }
}
