import { createServerClient } from '@supabase/ssr'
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

  // Helper pentru păstrarea cookie-urilor de sesiune în caz de redirecționare (previne deconectarea)
  const redirectWithCookies = (url: string | URL) => {
    const targetUrl = typeof url === 'string' ? new URL(url, request.url) : url
    const redirectResponse = NextResponse.redirect(targetUrl)
    response.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie.name, cookie.value, cookie)
    })
    return redirectResponse
  }

  // 3. Dacă utilizatorul are bypass, ignorăm verificarea de mentenanță și trecem direct la Supabase Auth
  if (!hasBypass) {
    try {
      // Inițializare rapidă pentru verificarea mentenanței
      const supabaseCheck = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            getAll() {
              return request.cookies.getAll()
            },
            setAll() {},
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
        return redirectWithCookies('/')
      }

      // SITUAȚIA B: Mentenanța e PORNITĂ și ruta NU este exclusă
      if (isMaintenanceOn && !isExcludedFromMaintenance) {
        return redirectWithCookies('/maintenance-login')
      }
    } catch (err) {
      console.error('Error checking maintenance status in middleware:', err)
    }
  }

  // 4. Inițializare Supabase Client cu gestionare corectă a cookie-urilor de sesiune pe Server Response
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // 5. Verificare protecție panou /admin securizat
  if (pathname.startsWith('/admin')) {
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return redirectWithCookies('/login')
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!profile || profile.role !== 'admin') {
      return redirectWithCookies('/')
    }
  }

  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}