import { describe, it, expect } from 'vitest'
import { getEmployeeIdFromCookie, getRoleFromCookie, isRouteAllowed, dashboardByRole } from '@/lib/auth'

describe('getEmployeeIdFromCookie', () => {
  it('returns null when cookie is absent', () => {
    expect(getEmployeeIdFromCookie(undefined)).toBeNull()
  })

  it('returns null for empty cookie', () => {
    expect(getEmployeeIdFromCookie('')).toBeNull()
  })

  it('returns null for invalid JSON', () => {
    expect(getEmployeeIdFromCookie('not-json')).toBeNull()
  })

  it('returns null when employeeId is absent', () => {
    expect(getEmployeeIdFromCookie(JSON.stringify({ role: 'ADMIN' }))).toBeNull()
  })

  it('returns employeeId when present in cookie', () => {
    expect(getEmployeeIdFromCookie(JSON.stringify({ employeeId: 'user-emp-1' }))).toBe('user-emp-1')
  })
})

describe('getRoleFromCookie', () => {
  it('returns null when cookie is absent', () => {
    expect(getRoleFromCookie(undefined)).toBeNull()
  })

  it('returns null for empty cookie', () => {
    expect(getRoleFromCookie('')).toBeNull()
  })

  it('returns null for invalid JSON', () => {
    expect(getRoleFromCookie('not-json')).toBeNull()
  })

  it('returns null for unknown role', () => {
    expect(getRoleFromCookie(JSON.stringify({ role: 'MANAGER' }))).toBeNull()
  })

  it('returns ADMIN when cookie contains role ADMIN', () => {
    expect(getRoleFromCookie(JSON.stringify({ role: 'ADMIN' }))).toBe('ADMIN')
  })

  it('returns SUPERVISOR when cookie contains role SUPERVISOR', () => {
    expect(getRoleFromCookie(JSON.stringify({ role: 'SUPERVISOR' }))).toBe('SUPERVISOR')
  })

  it('returns EMPLOYEE when cookie contains role EMPLOYEE', () => {
    expect(getRoleFromCookie(JSON.stringify({ role: 'EMPLOYEE' }))).toBe('EMPLOYEE')
  })
})

describe('isRouteAllowed', () => {
  it('returns true for Admin on /admin/dashboard', () => {
    expect(isRouteAllowed('/admin/dashboard', 'ADMIN')).toBe(true)
  })

  it('returns false for Employee on /admin/dashboard', () => {
    expect(isRouteAllowed('/admin/dashboard', 'EMPLOYEE')).toBe(false)
  })

  it('returns false for Supervisor on /admin/dashboard', () => {
    expect(isRouteAllowed('/admin/dashboard', 'SUPERVISOR')).toBe(false)
  })

  it('returns true for Supervisor on /supervisor/dashboard', () => {
    expect(isRouteAllowed('/supervisor/dashboard', 'SUPERVISOR')).toBe(true)
  })

  it('returns true for Employee on /employee/dashboard', () => {
    expect(isRouteAllowed('/employee/dashboard', 'EMPLOYEE')).toBe(true)
  })

  it('returns true for unprotected routes', () => {
    expect(isRouteAllowed('/login', 'ADMIN')).toBe(true)
    expect(isRouteAllowed('/public', 'EMPLOYEE')).toBe(true)
  })
})

describe('dashboardByRole', () => {
  it('returns /admin/dashboard for ADMIN', () => {
    expect(dashboardByRole('ADMIN')).toBe('/admin/dashboard')
  })

  it('returns /supervisor/dashboard for SUPERVISOR', () => {
    expect(dashboardByRole('SUPERVISOR')).toBe('/supervisor/dashboard')
  })

  it('returns /employee/dashboard for EMPLOYEE', () => {
    expect(dashboardByRole('EMPLOYEE')).toBe('/employee/dashboard')
  })
})
