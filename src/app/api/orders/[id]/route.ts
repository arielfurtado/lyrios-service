import { NextResponse } from 'next/server'
import type { CleaningOrder, Employee } from '@/lib/types'
import { getById, getAll, update } from '@/lib/mock-store'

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

  const order = getById<CleaningOrder>('orders', id)
  if (!order) {
    return NextResponse.json({ error: 'ordem não encontrada' }, { status: 404 })
  }

  if (body.employeeId !== undefined) {
    const employee = getAll<Employee>('employees').find((e) => e.id === body.employeeId)
    if (!employee || !employee.active) {
      return NextResponse.json({ error: 'funcionário não encontrado ou inativo' }, { status: 400 })
    }
    if (employee.role !== 'EMPLOYEE') {
      return NextResponse.json({ error: 'funcionário não tem perfil FUNCIONARIO' }, { status: 400 })
    }
  }

  const updated = update<CleaningOrder>('orders', id, body)
  return NextResponse.json(updated)
}
