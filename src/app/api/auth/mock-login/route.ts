import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { Perfil } from '@/lib/types'
import { COOKIE_NAME, dashboardPorPerfil } from '@/lib/auth'

const PERFIS_VALIDOS: Perfil[] = ['ADMIN', 'SUPERVISOR', 'FUNCIONARIO']

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { perfil } = body

  if (!PERFIS_VALIDOS.includes(perfil)) {
    return NextResponse.json({ ok: false, error: 'perfil inválido' }, { status: 400 })
  }

  const sessionData = JSON.stringify({ perfil, funcionarioId: `mock-${perfil.toLowerCase()}` })

  const response = NextResponse.json({
    ok: true,
    perfil,
    funcionarioId: `mock-${perfil.toLowerCase()}`,
    redirectTo: dashboardPorPerfil(perfil as Perfil),
  })

  response.cookies.set(COOKIE_NAME, sessionData, {
    httpOnly: true,
    path: '/',
    sameSite: 'lax',
    maxAge: 60 * 60 * 8,
  })

  return response
}
