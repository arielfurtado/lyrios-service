'use client'

import { useState } from 'react'
import type { Employee } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AvatarUpload } from './AvatarUpload'

interface EmployeeFormProps {
  employee?: Employee
  onSubmit: (data: Omit<Employee, 'id'>) => void
  onCancel: () => void
}

interface FormErrors {
  name?: string
  email?: string
  role?: string
  routingNumber?: string
}

const ROLE_OPTIONS = [
  { value: 'ADMIN', label: 'Admin' },
  { value: 'SUPERVISOR', label: 'Supervisor' },
  { value: 'EMPLOYEE', label: 'Employee' },
]

export function EmployeeForm({ employee, onSubmit, onCancel }: EmployeeFormProps) {
  const [name, setName] = useState(employee?.name ?? '')
  const [email, setEmail] = useState(employee?.email ?? '')
  const [phone, setPhone] = useState(employee?.phone ?? '')
  const [role, setRole] = useState(employee?.role ?? '')
  const [document, setDocument] = useState(employee?.document ?? '')
  const [avatarBase64, setAvatarBase64] = useState(employee?.avatarUrl ?? '')

  const [bankName, setBankName] = useState(employee?.bankAccount?.bankName ?? '')
  const [routingNumber, setRoutingNumber] = useState(employee?.bankAccount?.routingNumber ?? '')
  const [accountNumber, setAccountNumber] = useState(employee?.bankAccount?.accountNumber ?? '')
  const [accountType, setAccountType] = useState(employee?.bankAccount?.accountType ?? '')

  const [errors, setErrors] = useState<FormErrors>({})

  function validate(): FormErrors {
    const e: FormErrors = {}
    if (!name.trim()) e.name = 'Name is required'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      e.email = 'Invalid email'
    }
    if (!role) e.role = 'Profile is required'
    if (routingNumber && routingNumber.length !== 9) {
      e.routingNumber = 'Routing number must have 9 digits'
    }
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    const hasBankData = bankName || routingNumber || accountNumber || accountType
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      role: role as Employee['role'],
      document: document.trim() || undefined,
      avatarUrl: avatarBase64 || undefined,
      bankAccount: hasBankData
        ? {
            bankName,
            routingNumber,
            accountNumber,
            accountType: accountType as 'checking' | 'savings',
          }
        : undefined,
      active: employee?.active ?? true,
    })
  }

  function digitsOnly(setter: (v: string) => void) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setter(e.target.value.replace(/\D/g, ''))
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <AvatarUpload
        preview={avatarBase64 || null}
        name={name}
        onChange={setAvatarBase64}
      />

      <fieldset className="flex flex-col gap-4 rounded-lg border border-border p-4">
        <legend className="px-1 text-sm font-medium">Personal Data</legend>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="emp-name">Name</Label>
          <Input id="emp-name" value={name} onChange={(e) => setName(e.target.value)} />
          {errors.name && (
            <span role="alert" className="text-xs text-destructive">{errors.name}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="emp-email">Email</Label>
          <Input
            id="emp-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && (
            <span role="alert" className="text-xs text-destructive">{errors.email}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="emp-phone">Phone</Label>
          <Input id="emp-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="emp-role">Profile</Label>
          <Select value={role} onValueChange={(v) => setRole(v ?? '')}>
            <SelectTrigger id="emp-role" className="w-full">
              <SelectValue placeholder="Select profile" />
            </SelectTrigger>
            <SelectContent>
              {ROLE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.role && (
            <span role="alert" className="text-xs text-destructive">{errors.role}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="emp-document">Document</Label>
          <Input
            id="emp-document"
            value={document}
            onChange={(e) => setDocument(e.target.value)}
          />
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-4 rounded-lg border border-border p-4">
        <legend className="px-1 text-sm font-medium">Banking Data (US)</legend>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bank-name">Bank Name</Label>
          <Input id="bank-name" value={bankName} onChange={(e) => setBankName(e.target.value)} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="routing-number">Routing Number</Label>
          <Input
            id="routing-number"
            inputMode="numeric"
            maxLength={9}
            value={routingNumber}
            onChange={digitsOnly(setRoutingNumber)}
          />
          {errors.routingNumber && (
            <span role="alert" className="text-xs text-destructive">{errors.routingNumber}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="account-number">Account Number</Label>
          <Input
            id="account-number"
            inputMode="numeric"
            value={accountNumber}
            onChange={digitsOnly(setAccountNumber)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="account-type">Account Type</Label>
          <Select value={accountType} onValueChange={(v) => setAccountType(v ?? '')}>
            <SelectTrigger id="account-type" className="w-full">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="checking">Checking</SelectItem>
              <SelectItem value="savings">Savings</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </fieldset>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  )
}
