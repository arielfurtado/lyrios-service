'use client'

import { useState } from 'react'
import type { Apartment } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

interface ApartmentFormProps {
  apartment?: Apartment
  onSubmit: (data: Omit<Apartment, 'id'>) => void
  onCancel: () => void
}

interface FormErrors {
  code?: string
  name?: string
  baseCleaningValue?: string
}

export function ApartmentForm({ apartment, onSubmit, onCancel }: ApartmentFormProps) {
  const [code, setCode] = useState(apartment?.code ?? '')
  const [name, setName] = useState(apartment?.name ?? '')
  const [address, setAddress] = useState(apartment?.address ?? '')
  const [baseCleaningValue, setBaseCleaningValue] = useState(
    apartment?.baseCleaningValue != null ? String(apartment.baseCleaningValue) : ''
  )
  const [active, setActive] = useState(apartment?.active ?? true)
  const [errors, setErrors] = useState<FormErrors>({})

  function validate(): FormErrors {
    const e: FormErrors = {}
    if (!code.trim()) e.code = 'Code is required'
    if (!name.trim()) e.name = 'Name is required'
    const value = parseFloat(baseCleaningValue)
    if (isNaN(value) || value <= 0) e.baseCleaningValue = 'Value must be greater than zero'
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    onSubmit({
      code: code.trim(),
      name: name.trim(),
      address: address.trim(),
      baseCleaningValue: parseFloat(baseCleaningValue),
      active,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="code">Code</Label>
        <Input id="code" value={code} onChange={(e) => setCode(e.target.value)} />
        {errors.code && <span role="alert" className="text-destructive text-xs">{errors.code}</span>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">Name</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        {errors.name && <span role="alert" className="text-destructive text-xs">{errors.name}</span>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="address">Address</Label>
        <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="baseCleaningValue">Base Cleaning Value (USD)</Label>
        <Input
          id="baseCleaningValue"
          type="text"
          inputMode="decimal"
          value={baseCleaningValue}
          onChange={(e) => setBaseCleaningValue(e.target.value)}
        />
        {errors.baseCleaningValue && (
          <span role="alert" className="text-destructive text-xs">{errors.baseCleaningValue}</span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="active"
          checked={active}
          onCheckedChange={(checked) => setActive(Boolean(checked))}
        />
        <Label htmlFor="active">Active</Label>
      </div>

      <div className="flex gap-2 justify-end pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  )
}
