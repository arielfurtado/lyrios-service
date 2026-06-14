'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { CreateOrderForm } from '@/components/orders/CreateOrderForm'
import type { Apartment } from '@/lib/types'

export default function NewOrderPage() {
  const router = useRouter()
  const [apartments, setApartments] = useState<Apartment[]>([])

  useEffect(() => {
    fetch('/api/apartments?activeOnly=true')
      .then((r) => r.json())
      .then(setApartments)
  }, [])

  async function handleSubmit(data: { apartmentId: string; scheduledAt: string; notes?: string }) {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const order = await res.json()
    router.push(`/admin/orders/${order.id}`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 p-6 max-w-xl mx-auto w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">New Cleaning Order</h1>
        <CreateOrderForm apartments={apartments} onSubmit={handleSubmit} />
      </main>
    </div>
  )
}
