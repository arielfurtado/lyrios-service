'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/layout/Header'
import { ApartmentsTable } from './ApartmentsTable'
import { ApartmentForm } from './ApartmentForm'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Apartment } from '@/lib/types'

type ModalState =
  | { type: 'new' }
  | { type: 'edit'; apartment: Apartment }
  | null

export default function ApartmentsPage() {
  const [apartments, setApartments] = useState<Apartment[]>([])
  const [modal, setModal] = useState<ModalState>(null)

  useEffect(() => {
    fetch('/api/apartments')
      .then((r) => r.json())
      .then(setApartments)
  }, [])

  async function handleSave(data: Omit<Apartment, 'id'>) {
    if (modal?.type === 'edit') {
      const res = await fetch(`/api/apartments/${modal.apartment.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const updated: Apartment = await res.json()
      setApartments((prev) => prev.map((a) => (a.id === updated.id ? updated : a)))
    } else {
      const res = await fetch('/api/apartments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const created: Apartment = await res.json()
      setApartments((prev) => [created, ...prev])
    }
    setModal(null)
  }

  async function handleToggleActive(apt: Apartment) {
    const res = await fetch(`/api/apartments/${apt.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !apt.active }),
    })
    const updated: Apartment = await res.json()
    setApartments((prev) => prev.map((a) => (a.id === updated.id ? updated : a)))
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Apartments</h1>
          <Button onClick={() => setModal({ type: 'new' })}>New Apartment</Button>
        </div>

        <ApartmentsTable
          apartments={apartments}
          onEdit={(apt) => setModal({ type: 'edit', apartment: apt })}
          onToggleActive={handleToggleActive}
        />
      </main>

      <Dialog open={modal !== null} onOpenChange={(open) => { if (!open) setModal(null) }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {modal?.type === 'new' ? 'New Apartment' : 'Edit Apartment'}
            </DialogTitle>
          </DialogHeader>
          {modal && (
            <ApartmentForm
              apartment={modal.type === 'edit' ? modal.apartment : undefined}
              onSubmit={handleSave}
              onCancel={() => setModal(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
