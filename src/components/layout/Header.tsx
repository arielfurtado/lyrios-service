'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

type NavLink = { href: string; label: string }

const NAV_LINKS: Record<string, NavLink[]> = {
  '/admin': [
    { href: '/admin/dashboard', label: 'Dashboard' },
    { href: '/admin/apartments', label: 'Apartments' },
    { href: '/admin/employees', label: 'Employees' },
    { href: '/admin/orders/new', label: 'Orders' },
  ],
  '/supervisor': [
    { href: '/supervisor/dashboard', label: 'Dashboard' },
  ],
  '/employee': [
    { href: '/employee/dashboard', label: 'Dashboard' },
  ],
}

export function Header() {
  const pathname = usePathname()
  const router = useRouter()

  const prefix = Object.keys(NAV_LINKS).find((p) => pathname.startsWith(p))
  const links = prefix ? NAV_LINKS[prefix] : []

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="px-6 h-14 flex items-center gap-8">
        <span className="font-semibold text-gray-900 shrink-0">Lyrios Admin</span>

        {links.length > 0 && (
          <nav className="flex items-center gap-1 flex-1">
            {links.map(({ href, label }) => {
              const active = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className={[
                    'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                    active
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50',
                  ].join(' ')}
                >
                  {label}
                </Link>
              )
            })}
          </nav>
        )}

        <div className="ml-auto">
          <Button variant="outline" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
