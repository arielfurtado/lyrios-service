'use client'

import { useRouter } from 'next/navigation'
import { LoginForm } from './LoginForm'
import type { Role } from '@/lib/types'

export default function LoginPage() {
  const router = useRouter()

  async function handleLogin(role: Role) {
    const res = await fetch('/api/auth/mock-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role }),
    })

    if (res.ok) {
      const data = await res.json()
      router.push(data.redirectTo)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white shadow-md rounded-lg p-8 flex flex-col items-center gap-6 w-full max-w-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Lyrios Admin</h1>
          <p className="text-sm text-gray-500 mt-1">Cleaning Management System</p>
        </div>
        <LoginForm onSubmit={handleLogin} />
      </div>
    </main>
  )
}
