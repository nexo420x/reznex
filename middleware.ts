import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // 1. Definim rutele excluse complet de la blocarea de mentenanță
  // Lăsăm libere resursele, API-urile, login-ul de bază și panoul tău de unde dezactivezi mentenanța
  const isExcludedFromMaintenance =
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    pathname === '/favicon.ico' ||
    pathname.startsWith('/admin') ||
    pathname === '/login' ||
    pathname === '/maintenance-login'

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name, value, ...options })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: '', ...options })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name, value: '', ...options })
        },
      },
    }
  )

  const { data: { session } } = await supabase.auth.getSession()

  // --- 2. CONTROLUL MENTENANȚEI (INSTANT) ---
  if (!isExcludedFromMaintenance) {
    try {
      const { data: settings } = await supabase
        .from('site_settings')
        .select('maintenance_mode')
        .eq('id', 'global')
        .single()

      if (settings?.maintenance_mode) {
        // Dacă e activă mentenanța și utilizatorul nu are cookie-ul de bypass
        const hasBypass = request.cookies.has('maintenance_bypass')
        if (!hasBypass) {
          return NextResponse.redirect(new URL('/maintenance-login', request.url))
        }
      }
    } catch (err) {
      console.error("error checking maintenance status:", err)
    }
  }

  // --- 3. PROTECȚIA PAGINII DE ADMIN (LOGICA TA EXISTENTĂ) ---
  if (pathname.startsWith('/admin')) {
    if (!session) {
      return NextResponse.redirect(new URL('/login', request.url))
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single()

    if (!profile || profile.role !== 'admin') {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  return response
}