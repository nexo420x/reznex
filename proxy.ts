import { validBypass } from '@/lib/maintenance';
import { contentSecurityPolicy } from '@/lib/content-security-policy';
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

// 1. Mărit de la 15s la 60s (sau 300_000 pentru 5 minute)
const MAINTENANCE_CACHE_TTL_MS = 60_000;
let cachedMaintenance: { value: boolean; expiresAt: number } | null = null;

async function getMaintenanceMode(request: NextRequest): Promise<boolean> {
  const now = Date.now();
  if (cachedMaintenance && cachedMaintenance.expiresAt > now) {
    return cachedMaintenance.value;
  }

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

  const { data: settings, error } = await supabaseCheck
    .from('site_settings')
    .select('maintenance_mode')
    .eq('id', 'global')
    .single()

  if (error) {
    // Dacă DB-ul e offline, nu mai încerca din nou în fiecare secundă — pune în cache eroarea scurt
    cachedMaintenance = { value: cachedMaintenance?.value ?? false, expiresAt: now + 30_000 };
    return cachedMaintenance.value;
  }

  const value = settings?.maintenance_mode || false;
  cachedMaintenance = { value, expiresAt: now + MAINTENANCE_CACHE_TTL_MS };
  return value;
}

async function handleRequest(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (["/atelier", "/sw.js", "/manifest.json", "/offline.html"].includes(pathname)) {
    return NextResponse.next({ request: { headers: request.headers } })
  }

  const localeMatch = pathname.match(/^\/(ro|en)(?=\/|$)/)
  const locale = localeMatch?.[1] as 'ro' | 'en' | undefined
  const appPathname = localeMatch
    ? pathname.replace(/^\/(ro|en)(?=\/|$)/, '') || '/'
    : pathname

  if (locale) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = appPathname
    const redirectResponse = NextResponse.redirect(redirectUrl)
    redirectResponse.cookies.set('NEXT_LOCALE', locale, {
      maxAge: 31536000,
      path: '/',
      sameSite: 'lax',
    })
    return redirectResponse
  }

  const hasBypass = validBypass(request.cookies.get('maintenance_bypass')?.value)

  const isExcludedFromMaintenance =
    appPathname.startsWith('/_next') ||
    appPathname.startsWith('/api') ||
    appPathname.startsWith('/static') ||
    appPathname === '/favicon.ico' ||
    appPathname.startsWith('/admin') ||
    appPathname === '/login' || appPathname.startsWith('/auth/') ||
    appPathname === '/maintenance-login'

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const redirectWithCookies = (url: string | URL) => {
    const targetUrl = typeof url === 'string' ? new URL(url, request.url) : url
    const redirectResponse = NextResponse.redirect(targetUrl)
    response.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie.name, cookie.value, cookie)
    })
    return redirectResponse
  }

  if (!hasBypass && (!isExcludedFromMaintenance || appPathname === '/maintenance-login')) {
    try {
      const isMaintenanceOn = await getMaintenanceMode(request)

      if (!isMaintenanceOn && appPathname === '/maintenance-login') {
        return redirectWithCookies('/')
      }

      if (isMaintenanceOn && !isExcludedFromMaintenance) {
        return redirectWithCookies('/maintenance-login')
      }
    } catch (err) {
      console.error('Error checking maintenance status in middleware:', err)
    }
  }

  // 2. Inițializăm Supabase doar dacă suntem pe /admin
  if (appPathname.startsWith('/admin')) {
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
    const { data: assurance, error: assuranceError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
    if (assuranceError || assurance?.currentLevel !== 'aal2') {
      return redirectWithCookies('/auth/mfa')
    }
    const { data: ownerAuthorized, error: ownerError } = await supabase.rpc('reznex_is_admin')
    if (ownerError || ownerAuthorized !== true) return redirectWithCookies('/')
  }

  return response
}

export async function proxy(request: NextRequest) {
  const isApi = request.nextUrl.pathname.startsWith('/api/');
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const csp = contentSecurityPolicy(nonce, process.env.NODE_ENV !== 'production');
  if (!isApi) {
    request.headers.set('x-nonce', nonce);
    request.headers.set('Content-Security-Policy', csp);
  }
  const response = await handleRequest(request);
  if (!isApi) response.headers.set('Content-Security-Policy', csp);
  if (isApi) response.headers.set('Cache-Control', 'private, no-store');
  if (/^\/(?:ro\/|en\/)?(?:admin|auth\/mfa)(?:\/|$)/.test(request.nextUrl.pathname)) {
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('Pragma', 'no-cache');
    response.headers.set('Expires', '0');
  }
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff2?|ico)$).*)',
  ],
}