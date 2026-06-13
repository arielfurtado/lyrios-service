import type { Perfil } from './types'

const COOKIE_NAME = 'session'

const ROTA_PERFIL: Record<string, Perfil> = {
  '/admin': 'ADMIN',
  '/supervisor': 'SUPERVISOR',
  '/funcionario': 'FUNCIONARIO',
}

export function getPerfilFromCookie(cookieValue: string | undefined): Perfil | null {
  if (!cookieValue) return null
  try {
    const data = JSON.parse(cookieValue)
    if (data && (data.perfil === 'ADMIN' || data.perfil === 'SUPERVISOR' || data.perfil === 'FUNCIONARIO')) {
      return data.perfil as Perfil
    }
    return null
  } catch {
    return null
  }
}

export function rotaPermitida(rota: string, perfil: Perfil): boolean {
  for (const [prefixo, perfilRequerido] of Object.entries(ROTA_PERFIL)) {
    if (rota.startsWith(prefixo)) {
      return perfil === perfilRequerido
    }
  }
  return true
}

export function dashboardPorPerfil(perfil: Perfil): string {
  switch (perfil) {
    case 'ADMIN': return '/admin/dashboard'
    case 'SUPERVISOR': return '/supervisor/dashboard'
    case 'FUNCIONARIO': return '/funcionario/dashboard'
  }
}

export { COOKIE_NAME }
