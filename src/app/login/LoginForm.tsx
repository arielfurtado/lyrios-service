'use client'

import { useState } from 'react'
import type { Perfil } from '@/lib/types'

const OPCOES: { valor: Perfil; label: string }[] = [
  { valor: 'ADMIN', label: 'Admin' },
  { valor: 'SUPERVISOR', label: 'Supervisor' },
  { valor: 'FUNCIONARIO', label: 'Funcionário' },
]

interface LoginFormProps {
  onSubmit: (perfil: Perfil) => void
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [perfil, setPerfil] = useState<Perfil | ''>('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!perfil) return
    onSubmit(perfil)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-sm">
      <div className="flex flex-col gap-1">
        <label htmlFor="perfil" className="text-sm font-medium text-gray-700">
          Perfil
        </label>
        <select
          id="perfil"
          value={perfil}
          onChange={(e) => setPerfil(e.target.value as Perfil | '')}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Selecione um perfil</option>
          {OPCOES.map((op) => (
            <option key={op.valor} value={op.valor}>
              {op.label}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        disabled={!perfil}
        className="bg-blue-600 text-white rounded-md px-4 py-2 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
      >
        Entrar
      </button>
    </form>
  )
}
