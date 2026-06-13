import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getPerfilFromCookie, rotaPermitida, dashboardPorPerfil, COOKIE_NAME } from '@/lib/auth'

const ROTAS_PROTEGIDAS = ['/admin', '/supervisor', '/funcionario']

function isRotaProtegida(pathname: string): boolean {
  return ROTAS_PROTEGIDAS.some((p) => pathname.startsWith(p))
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!isRotaProtegida(pathname)) {
    return NextResponse.next()
  }

  const cookieValue = request.cookies.get(COOKIE_NAME)?.value
  const perfil = getPerfilFromCookie(cookieValue)

  if (!perfil) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (!rotaPermitida(pathname, perfil)) {
    return NextResponse.redirect(new URL(dashboardPorPerfil(perfil), request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/supervisor/:path*', '/funcionario/:path*'],
}
