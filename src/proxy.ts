import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getRoleFromCookie, isRouteAllowed, dashboardByRole, COOKIE_NAME } from '@/lib/auth'

const PROTECTED_ROUTES = ['/admin', '/supervisor', '/employee']

function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES.some((p) => pathname.startsWith(p))
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!isProtectedRoute(pathname)) {
    return NextResponse.next()
  }

  const cookieValue = request.cookies.get(COOKIE_NAME)?.value
  const role = getRoleFromCookie(cookieValue)

  if (!role) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (!isRouteAllowed(pathname, role)) {
    return NextResponse.redirect(new URL(dashboardByRole(role), request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/supervisor/:path*', '/employee/:path*'],
}
