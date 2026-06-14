'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { OrderDetail } from '@/components/orders/OrderDetail'
import { AssignEmployee } from '@/components/orders/AssignEmployee'
import type { CleaningOrder, Apartment, Employee } from '@/lib/types'

export default function SupervisorOrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [order, setOrder] = useState<CleaningOrder | null>(null)
  const [apartment, setApartment] = useState<Apartment | undefined>()
  const [assignedEmployee, setAssignedEmployee] = useState<Employee | undefined>()
  const [availableEmployees, setAvailableEmployees] = useState<Employee[]>([])

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((r) => r.json())
      .then(async (o: CleaningOrder) => {
        setOrder(o)
        const [apt, employees] = await Promise.all([
          fetch(`/api/apartments/${o.apartmentId}`).then((r) => r.json()),
          fetch('/api/employees?activeOnly=true&role=EMPLOYEE').then((r) => r.json()),
        ])
        setApartment(apt)
        setAvailableEmployees(employees)

        if (o.employeeId) {
          const { employee: emp } = await fetch(`/api/employees/${o.employeeId}`).then((r) => r.json())
          setAssignedEmployee(emp)
        }
      })
  }, [id])

  async function handleAssign(employeeId: string) {
    const res = await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ employeeId, status: 'ALLOCATED' }),
    })
    const updatedOrder: CleaningOrder = await res.json()
    setOrder(updatedOrder)
    const { employee: emp } = await fetch(`/api/employees/${employeeId}`).then((r) => r.json())
    setAssignedEmployee(emp)
  }

  const canAssign = order?.status === 'CREATED' || order?.status === 'ALLOCATED'

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 p-6 max-w-xl mx-auto w-full">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Order Details</h1>
          <Link
            href="/supervisor/dashboard"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-background text-sm font-medium h-8 px-2.5 hover:bg-muted transition-all"
          >
            Back to Dashboard
          </Link>
        </div>
        {order ? (
          <div className="flex flex-col gap-4">
            <OrderDetail order={order} apartment={apartment} employee={assignedEmployee} />
            {canAssign && (
              <AssignEmployee
                employees={availableEmployees}
                assignedEmployee={assignedEmployee}
                onAssign={handleAssign}
              />
            )}
          </div>
        ) : (
          <p className="text-gray-500">Loading...</p>
        )}
      </main>
    </div>
  )
}
