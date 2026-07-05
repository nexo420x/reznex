import { createBrowserClient } from '@supabase/ssr'

// Domeniul pe care se împart cookie-urile între apex (reznex.ro) și www.
// Pe localhost lăsăm asta undefined (cookie host-only).
const COOKIE_DOMAIN = process.env.NEXT_PUBLIC_COOKIE_DOMAIN || undefined;

// Această funcție va fi folosită în componentele "use client" (cum e forgot-password și account)
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions: {
        domain: COOKIE_DOMAIN,
        path: '/',
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
      },
    }
  )
}

// Păstrăm și exportul static pentru paginile vechi, ca să nu dea erori la build
export const supabase = createClient()