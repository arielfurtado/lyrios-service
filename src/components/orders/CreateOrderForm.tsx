'use client'

import { useState } from 'react'
import type { Apartment } from '@/lib/types'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface OrderFormData {
  apartmentId: string
  scheduledAt: string
  notes?: string
}

interface CreateOrderFormProps {
  apartments: Apartment[]
  onSubmit: (data: OrderFormData) => void | Promise<void>
}

interface FormErrors {
  apartmentId?: string
  scheduledDate?: string
}

export function CreateOrderForm({ apartments, onSubmit }: CreateOrderFormProps) {
  const activeApartments = apartments.filter((a) => a.active)

  const [apartmentId, setApartmentId] = useState('')
  const [scheduledDate, setScheduledDate] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)

  function validate(): FormErrors {
    const e: FormErrors = {}

    if (!apartmentId) e.apartmentId = 'Select an apartment'

    if (!scheduledDate || !scheduledTime) {
      e.scheduledDate = 'Date and time are required'
    } else {
      const scheduled = new Date(`${scheduledDate}T${scheduledTime}`)
      if (scheduled <= new Date()) {
        e.scheduledDate = 'Date must be today or in the future'
      }
    }

    return e
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSubmitting(true)
    try {
      const scheduledAt = new Date(`${scheduledDate}T${scheduledTime}`).toISOString()
      await onSubmit({
        apartmentId,
        scheduledAt,
        notes: notes.trim() || undefined,
      })
      setApartmentId('')
      setScheduledDate('')
      setScheduledTime('')
      setNotes('')
      setErrors({})
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="apartment">Apartment</Label>
        <Select value={apartmentId} onValueChange={(v) => setApartmentId(v ?? '')}>
          <SelectTrigger id="apartment">
            <SelectValue placeholder="Select an apartment" />
          </SelectTrigger>
          <SelectContent>
            {activeApartments.map((apt) => (
              <SelectItem key={apt.id} value={apt.id}>
                {apt.name} ({apt.code})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.apartmentId && (
          <span role="alert" className="text-destructive text-xs">{errors.apartmentId}</span>
        )}
      </div>

      <div className="flex gap-4">
        <div className="flex flex-col gap-1.5 flex-1">
          <Label htmlFor="scheduledDate">Date</Label>
          <Input
            id="scheduledDate"
            type="date"
            value={scheduledDate}
            onChange={(e) => setScheduledDate(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5 flex-1">
          <Label htmlFor="scheduledTime">Time</Label>
          <Input
            id="scheduledTime"
            type="time"
            value={scheduledTime}
            onChange={(e) => setScheduledTime(e.target.value)}
          />
        </div>
      </div>
      {errors.scheduledDate && (
        <span role="alert" className="text-destructive text-xs">{errors.scheduledDate}</span>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="notes">Notes (optional)</Label>
        <Input
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="E.g. Guest checks out at 11am"
        />
      </div>

      <Button type="submit" disabled={submitting} className="mt-2">
        {submitting ? 'Creating...' : 'Create Cleaning Order'}
      </Button>
    </form>
  )
}
