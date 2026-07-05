import { createBrowserClient } from '@supabase/ssr'

// Această funcție va fi folosită în componentele "use client" (cum e forgot-password și account)
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// Păstrăm și exportul static pentru paginile vechi, ca să nu dea erori la build
export const supabase = createClient()