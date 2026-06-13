'use client'

import { useRouter } from 'next/navigation'

interface HeaderProps {
  titulo?: string
}

export function Header({ titulo = 'Lyrios Admin' }: HeaderProps) {
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <span className="font-semibold text-gray-900">{titulo}</span>
      <button
        onClick={handleLogout}
        className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
      >
        Logout
      </button>
    </header>
  )
}
