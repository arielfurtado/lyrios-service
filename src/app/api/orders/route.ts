import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { CleaningOrder } from '@/lib/types'
import { getAll, getById, create } from '@/lib/mock-store'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const employeeId = searchParams.get('employeeId')
  const orders = getAll<CleaningOrder>('orders')
  const filtered = employeeId ? orders.filter((o) => o.employeeId === employeeId) : orders
  return NextResponse.json(filtered)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { apartmentId, scheduledAt, notes } = body

  if (!apartmentId || !getById('apartments', apartmentId)) {
    return NextResponse.json({ error: 'apartment not found' }, { status: 400 })
  }

  if (!scheduledAt || new Date(scheduledAt) <= new Date()) {
    return NextResponse.json({ error: 'invalid or past date' }, { status: 400 })
  }

  const order = create<CleaningOrder>('orders', {
    apartmentId,
    employeeId: undefined,
    status: 'CREATED',
    scheduledAt,
    notes: notes || undefined,
    createdAt: new Date().toISOString(),
  })

  return NextResponse.json(order, { status: 201 })
}
