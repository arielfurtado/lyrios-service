'use client'

import { useEffect, useState } from 'react'
import type { Employee } from '@/lib/types'
import { Header } from '@/components/layout/Header'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { EmployeesTable } from './EmployeesTable'
import { EmployeeForm } from './EmployeeForm'

type ModalState =
  | { type: 'new' }
  | { type: 'edit'; employee: Employee }
  | null

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [modal, setModal] = useState<ModalState>(null)

  useEffect(() => {
    fetch('/api/employees')
      .then((r) => r.json())
      .then(setEmployees)
  }, [])

  async function handleSave(data: Omit<Employee, 'id'>) {
    if (modal?.type === 'edit') {
      const res = await fetch(`/api/employees/${modal.employee.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        const updated: Employee = await res.json()
        setEmployees((prev) => prev.map((e) => (e.id === updated.id ? updated : e)))
      }
    } else {
      const res = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        const created: Employee = await res.json()
        setEmployees((prev) => [created, ...prev])
      }
    }
    setModal(null)
  }

  async function handleToggleActive(emp: Employee) {
    const res = await fetch(`/api/employees/${emp.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !emp.active }),
    })
    const updated: Employee = await res.json()
    setEmployees((prev) => prev.map((e) => (e.id === updated.id ? updated : e)))
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Employees</h1>
          <Button onClick={() => setModal({ type: 'new' })}>New Employee</Button>
        </div>

        <EmployeesTable
          employees={employees}
          onEdit={(emp) => setModal({ type: 'edit', employee: emp })}
          onToggleActive={handleToggleActive}
        />
      </main>

      <Dialog
        open={modal !== null}
        onOpenChange={(open) => {
          if (!open) setModal(null)
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {modal?.type === 'new' ? 'New Employee' : 'Edit Employee'}
            </DialogTitle>
          </DialogHeader>
          {modal && (
            <EmployeeForm
              employee={modal.type === 'edit' ? modal.employee : undefined}
              onSubmit={handleSave}
              onCancel={() => setModal(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
