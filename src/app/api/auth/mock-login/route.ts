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

  const ROLE_EMPLOYEE_ID: Record<Role, string> = {
    ADMIN: 'user-admin',
    SUPERVISOR: 'user-supervisor',
    EMPLOYEE: 'user-emp-1',
  }
  const employeeId = ROLE_EMPLOYEE_ID[role as Role]

  const sessionData = JSON.stringify({ role, employeeId })

  const response = NextResponse.json({
    ok: true,
    role,
    employeeId,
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
