import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // 1. Verificăm mai întâi dacă utilizatorul are deja cookie-ul de bypass valid
  const hasBypass = request.cookies.get('maintenance_bypass')?.value === 'true'

  // 2. Rute excluse complet de la verificările de mentenanță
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

  // 3. Dacă utilizatorul are bypass, ignorăm verificarea de mentenanță și trecem direct la Supabase Auth
  if (!hasBypass) {
    try {
      // Inițializare rapidă pentru verificarea mentenanței
      const supabaseCheck = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            get(name: string) {
              return request.cookies.get(name)?.value
            },
            set() {},
            remove() {},
          },
        }
      )

      const { data: settings } = await supabaseCheck
        .from('site_settings')
        .select('maintenance_mode')
        .eq('id', 'global')
        .single()

      const isMaintenanceOn = settings?.maintenance_mode || false

      // SITUAȚIA A: Site-ul e LIVE, dar cineva accesează manual /maintenance-login
      if (!isMaintenanceOn && pathname === '/maintenance-login') {
        return NextResponse.redirect(new URL('/', request.url))
      }

      // SITUAȚIA B: Mentenanța e PORNITĂ și ruta NU este exclusă
      if (isMaintenanceOn && !isExcludedFromMaintenance) {
        return NextResponse.redirect(new URL('/maintenance-login', request.url))
      }
    } catch (err) {
      console.error('Error checking maintenance status in middleware:', err)
    }
  }

  // 4. Inițializare Supabase Client cu gestionare corectă a cookie-urilor de sesiune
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

  // 5. Verificare protecție panou /admin
  if (pathname.startsWith('/admin')) {
    const { data: { session } } = await supabase.auth.getSession()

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

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}