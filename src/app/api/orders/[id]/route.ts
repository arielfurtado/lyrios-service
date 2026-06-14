import { NextResponse } from 'next/server'
import type { CleaningOrder } from '@/lib/types'
import { getById, update } from '@/lib/mock-store'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const order = getById<CleaningOrder>('orders', id)
  if (!order) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }
  return NextResponse.json(order)
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json()
  const updated = update<CleaningOrder>('orders', id, body)
  if (!updated) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }
  return NextResponse.json(updated)
}
