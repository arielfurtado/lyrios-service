'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { OrderDetail } from '@/components/orders/OrderDetail'
import type { CleaningOrder, Apartment, Employee } from '@/lib/types'

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [order, setOrder] = useState<CleaningOrder | null>(null)
  const [apartment, setApartment] = useState<Apartment | undefined>()
  const [employee, setEmployee] = useState<Employee | undefined>()

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((r) => r.json())
      .then(async (o: CleaningOrder) => {
        setOrder(o)
        const [apt, emp] = await Promise.all([
          fetch(`/api/apartments/${o.apartmentId}`).then((r) => r.json()),
          o.employeeId
            ? fetch(`/api/employees/${o.employeeId}`).then((r) => r.json())
            : Promise.resolve(undefined),
        ])
        setApartment(apt)
        setEmployee(emp)
      })
  }, [id])

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 p-6 max-w-xl mx-auto w-full">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Order Details</h1>
          <Link
            href="/admin/orders/new"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-background text-sm font-medium h-8 px-2.5 hover:bg-muted transition-all"
          >
            New Order
          </Link>
        </div>
        {order ? (
          <OrderDetail order={order} apartment={apartment} employee={employee} />
        ) : (
          <p className="text-gray-500">Loading...</p>
        )}
      </main>
    </div>
  )
}
