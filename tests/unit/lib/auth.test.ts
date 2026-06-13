import { describe, it, expect } from 'vitest'
import { getPerfilFromCookie, rotaPermitida, dashboardPorPerfil } from '@/lib/auth'

describe('getPerfilFromCookie', () => {
  it('retorna null quando cookie ausente', () => {
    expect(getPerfilFromCookie(undefined)).toBeNull()
  })

  it('retorna null para cookie vazio', () => {
    expect(getPerfilFromCookie('')).toBeNull()
  })

  it('retorna null para JSON inválido', () => {
    expect(getPerfilFromCookie('not-json')).toBeNull()
  })

  it('retorna null para perfil desconhecido', () => {
    expect(getPerfilFromCookie(JSON.stringify({ perfil: 'GERENTE' }))).toBeNull()
  })

  it('retorna ADMIN quando cookie contém perfil ADMIN', () => {
    expect(getPerfilFromCookie(JSON.stringify({ perfil: 'ADMIN' }))).toBe('ADMIN')
  })

  it('retorna SUPERVISOR quando cookie contém perfil SUPERVISOR', () => {
    expect(getPerfilFromCookie(JSON.stringify({ perfil: 'SUPERVISOR' }))).toBe('SUPERVISOR')
  })

  it('retorna FUNCIONARIO quando cookie contém perfil FUNCIONARIO', () => {
    expect(getPerfilFromCookie(JSON.stringify({ perfil: 'FUNCIONARIO' }))).toBe('FUNCIONARIO')
  })
})

describe('rotaPermitida', () => {
  it('retorna true para Admin em /admin/dashboard', () => {
    expect(rotaPermitida('/admin/dashboard', 'ADMIN')).toBe(true)
  })

  it('retorna false para Funcionário em /admin/dashboard', () => {
    expect(rotaPermitida('/admin/dashboard', 'FUNCIONARIO')).toBe(false)
  })

  it('retorna false para Supervisor em /admin/dashboard', () => {
    expect(rotaPermitida('/admin/dashboard', 'SUPERVISOR')).toBe(false)
  })

  it('retorna true para Supervisor em /supervisor/dashboard', () => {
    expect(rotaPermitida('/supervisor/dashboard', 'SUPERVISOR')).toBe(true)
  })

  it('retorna true para Funcionário em /funcionario/dashboard', () => {
    expect(rotaPermitida('/funcionario/dashboard', 'FUNCIONARIO')).toBe(true)
  })

  it('retorna true para rota não protegida', () => {
    expect(rotaPermitida('/login', 'ADMIN')).toBe(true)
    expect(rotaPermitida('/public', 'FUNCIONARIO')).toBe(true)
  })
})

describe('dashboardPorPerfil', () => {
  it('retorna /admin/dashboard para ADMIN', () => {
    expect(dashboardPorPerfil('ADMIN')).toBe('/admin/dashboard')
  })

  it('retorna /supervisor/dashboard para SUPERVISOR', () => {
    expect(dashboardPorPerfil('SUPERVISOR')).toBe('/supervisor/dashboard')
  })

  it('retorna /funcionario/dashboard para FUNCIONARIO', () => {
    expect(dashboardPorPerfil('FUNCIONARIO')).toBe('/funcionario/dashboard')
  })
})
