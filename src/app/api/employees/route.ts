import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { Employee } from '@/lib/types'
import { getAll, create } from '@/lib/mock-store'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const activeOnly = searchParams.get('activeOnly') === 'true'
  const roleFilter = searchParams.get('role')

  let employees = getAll<Employee>('employees')
  if (activeOnly) employees = employees.filter((e) => e.active)
  if (roleFilter) employees = employees.filter((e) => e.role === roleFilter)

  return NextResponse.json(employees)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { name, email, phone, role, document, avatarUrl, bankAccount, active } = body

  if (!name || !email || !role) {
    return NextResponse.json({ error: 'missing required field' }, { status: 400 })
  }

  const existing = getAll<Employee>('employees').find((e) => e.email === email)
  if (existing) {
    return NextResponse.json({ error: 'email already registered' }, { status: 400 })
  }

  const created = create<Employee>('employees', {
    name,
    email,
    phone: phone ?? '',
    role,
    document,
    avatarUrl,
    bankAccount,
    active: active ?? true,
  })

  return NextResponse.json(created, { status: 201 })
}
