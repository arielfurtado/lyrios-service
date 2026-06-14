import { NextResponse } from 'next/server'
import { resetStore } from '@/lib/mock-store'

export async function POST() {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'not allowed' }, { status: 403 })
  }
  resetStore()
  return NextResponse.json({ ok: true })
}
