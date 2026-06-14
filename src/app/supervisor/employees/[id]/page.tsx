'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import type { Employee, CleaningOrder } from '@/lib/types'
import { Header } from '@/components/layout/Header'
import { EmployeeDetail } from '@/components/employee/EmployeeDetail'

export default function SupervisorEmployeePage() {
  const { id } = useParams<{ id: string }>()
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [orders, setOrders] = useState<CleaningOrder[]>([])

  useEffect(() => {
    fetch(`/api/employees/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setEmployee(data.employee)
        setOrders(data.orders ?? [])
      })
  }, [id])

  if (!employee) {
    return (
      <div className="flex min-h-screen flex-col bg-gray-50">
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-6">
          <p className="text-muted-foreground">Loading...</p>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-6 max-w-3xl mx-auto w-full">
        <EmployeeDetail
          employee={employee}
          orders={orders}
          viewerRole="SUPERVISOR"
          editHref={`/supervisor/employees/${id}/edit`}
        />
      </main>
    </div>
  )
}
