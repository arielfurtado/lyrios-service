import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { Apartment } from '@/lib/types'
import { getAll, create } from '@/lib/mock-store'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const activeOnly = searchParams.get('activeOnly') === 'true'

  let apartments = getAll<Apartment>('apartments')
  if (activeOnly) {
    apartments = apartments.filter((a) => a.active)
  }

  return NextResponse.json(apartments)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { code, name, address, baseCleaningValue, active } = body

  if (!code || !name) {
    return NextResponse.json({ error: 'missing required field' }, { status: 400 })
  }

  if (typeof baseCleaningValue !== 'number' || baseCleaningValue <= 0) {
    return NextResponse.json({ error: 'missing required field' }, { status: 400 })
  }

  const created = create<Apartment>('apartments', {
    code,
    name,
    address: address ?? '',
    baseCleaningValue,
    active: active ?? true,
  })

  return NextResponse.json(created, { status: 201 })
}
