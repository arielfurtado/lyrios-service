import type { Role } from './types'

const COOKIE_NAME = 'session'

const ROUTE_ROLE: Record<string, Role> = {
  '/admin': 'ADMIN',
  '/supervisor': 'SUPERVISOR',
  '/employee': 'EMPLOYEE',
}

export function getEmployeeIdFromCookie(cookieValue: string | undefined): string | null {
  if (!cookieValue) return null
  try {
    const data = JSON.parse(cookieValue)
    return data?.employeeId ?? null
  } catch {
    return null
  }
}

export function getRoleFromCookie(cookieValue: string | undefined): Role | null {
  if (!cookieValue) return null
  try {
    const data = JSON.parse(cookieValue)
    if (data && (data.role === 'ADMIN' || data.role === 'SUPERVISOR' || data.role === 'EMPLOYEE')) {
      return data.role as Role
    }
    return null
  } catch {
    return null
  }
}

export function isRouteAllowed(route: string, role: Role): boolean {
  for (const [prefix, required] of Object.entries(ROUTE_ROLE)) {
    if (route.startsWith(prefix)) {
      return role === required
    }
  }
  return true
}

export function dashboardByRole(role: Role): string {
  switch (role) {
    case 'ADMIN': return '/admin/dashboard'
    case 'SUPERVISOR': return '/supervisor/dashboard'
    case 'EMPLOYEE': return '/employee/dashboard'
  }
}

export { COOKIE_NAME }
