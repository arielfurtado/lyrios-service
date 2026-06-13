import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { Role } from '@/lib/types'
import { COOKIE_NAME, dashboardByRole } from '@/lib/auth'

const VALID_ROLES: Role[] = ['ADMIN', 'SUPERVISOR', 'EMPLOYEE']

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { role } = body

  if (!VALID_ROLES.includes(role)) {
    return NextResponse.json({ ok: false, error: 'invalid role' }, { status: 400 })
  }

  const sessionData = JSON.stringify({ role, employeeId: `mock-${role.toLowerCase()}` })

  const response = NextResponse.json({
    ok: true,
    role,
    employeeId: `mock-${role.toLowerCase()}`,
    redirectTo: dashboardByRole(role as Role),
  })

  response.cookies.set(COOKIE_NAME, sessionData, {
    httpOnly: true,
    path: '/',
    sameSite: 'lax',
    maxAge: 60 * 60 * 8,
  })

  return response
}
