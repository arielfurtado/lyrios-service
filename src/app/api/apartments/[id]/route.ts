import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { Apartment } from '@/lib/types'
import { getById, update } from '@/lib/mock-store'

type Params = { params: Promise<{ id: string }> }

export async function GET(_request: NextRequest, { params }: Params) {
  const { id } = await params
  const apartment = getById<Apartment>('apartments', id)

  if (!apartment) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }

  return NextResponse.json(apartment)
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const { id } = await params
  const body = await request.json()
  const updated = update<Apartment>('apartments', id, body)

  if (!updated) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }

  return NextResponse.json(updated)
}
