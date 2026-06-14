'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { OrderCard } from '@/components/orders/OrderCard'
import type { CleaningOrder, Employee } from '@/lib/types'

interface OrderSectionProps {
  title: string
  orders: CleaningOrder[]
  emptyMessage: string
}

function OrderSection({ title, orders, emptyMessage }: OrderSectionProps) {
  return (
    <section data-testid={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      {orders.length === 0 ? (
        <p className="text-muted-foreground text-sm" data-testid="empty-message">{emptyMessage}</p>
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              openHref={`/employee/orders/${order.id}`}
            />
          ))}
        </div>
      )}
    </section>
  )
}

interface DashboardEmployeeProps {
  employee: Employee
}

export function DashboardEmployee({ employee }: DashboardEmployeeProps) {
  const [allOrders, setAllOrders] = useState<CleaningOrder[]>([])

  useEffect(() => {
    fetch(`/api/orders?employeeId=${employee.id}`)
      .then((r) => r.json())
      .then(setAllOrders)
  }, [employee.id])

  const myCleanings = allOrders.filter((o) => o.status === 'ALLOCATED')
  const inReview = allOrders.filter((o) => o.status === 'AWAITING_APPROVAL')
  const history = allOrders
    .filter((o) => o.status === 'APPROVED' || o.status === 'REJECTED')
    .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime())
    .slice(0, 10)

  const initials = employee.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardContent className="flex items-center gap-4 p-4">
          <Avatar>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold" data-testid="employee-name">{employee.name}</p>
            <p className="text-sm text-muted-foreground">{employee.email}</p>
          </div>
        </CardContent>
      </Card>

      <OrderSection
        title="My Cleanings"
        orders={myCleanings}
        emptyMessage="No cleaning allocated at the moment."
      />
      <OrderSection
        title="In Review"
        orders={inReview}
        emptyMessage="No orders awaiting approval."
      />
      <OrderSection
        title="History"
        orders={history}
        emptyMessage="No completed cleanings yet."
      />
    </div>
  )
}
