import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { Employee, CleaningOrder } from '@/lib/types'
import { getById, getAll, update } from '@/lib/mock-store'

type Params = { params: Promise<{ id: string }> }

export async function GET(_request: NextRequest, { params }: Params) {
  const { id } = await params
  const employee = getById<Employee>('employees', id)

  if (!employee) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }

  const orders = getAll<CleaningOrder>('orders')
    .filter((o) => o.employeeId === id)
    .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime())
    .slice(0, 10)

  return NextResponse.json({ employee, orders })
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const { id } = await params
  const body = await request.json()
  const updated = update<Employee>('employees', id, body)

  if (!updated) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }

  return NextResponse.json(updated)
}
