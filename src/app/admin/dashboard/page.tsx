'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { CleaningOrder, Apartment } from '@/lib/types'

export default function AdminDashboard() {
  const [upcomingOrders, setUpcomingOrders] = useState<CleaningOrder[]>([])
  const [apartments, setApartments] = useState<Map<string, Apartment>>(new Map())

  useEffect(() => {
    Promise.all([
      fetch('/api/orders').then((r) => r.json()),
      fetch('/api/apartments').then((r) => r.json()),
    ]).then(([orders, apts]: [CleaningOrder[], Apartment[]]) => {
      const now = new Date()
      const upcoming = orders
        .filter((o) => new Date(o.scheduledAt) >= now)
        .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
      setUpcomingOrders(upcoming)
      setApartments(new Map(apts.map((a) => [a.id, a])))
    })
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <Link
            href="/admin/orders/new"
            className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-medium h-8 px-2.5 transition-all hover:bg-primary/80"
          >
            New Cleaning Order
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Cleanings</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingOrders.length === 0 ? (
              <p className="text-gray-500 text-sm">No upcoming cleanings scheduled.</p>
            ) : (
              <ul className="flex flex-col gap-3">
                {upcomingOrders.map((order) => {
                  const apt = apartments.get(order.apartmentId)
                  return (
                    <li key={order.id} className="flex items-center justify-between py-2 border-b last:border-0">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-medium text-gray-900">
                          {apt ? `${apt.name} (${apt.code})` : order.apartmentId}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(order.scheduledAt).toLocaleString('en-US', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={order.employeeId ? 'secondary' : 'outline'}>
                          {order.employeeId ? 'Allocated' : 'Created'}
                        </Badge>
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="text-sm text-blue-600 hover:underline"
                        >
                          View
                        </Link>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
