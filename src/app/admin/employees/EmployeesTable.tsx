'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Employee } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

interface EmployeesTableProps {
  employees: Employee[]
  detailBasePath?: string
  onEdit: (employee: Employee) => void
  onToggleActive: (employee: Employee) => void
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('')
}

export function EmployeesTable({ employees, detailBasePath = '/admin/employees', onEdit, onToggleActive }: EmployeesTableProps) {
  const [search, setSearch] = useState('')

  const filtered = search.trim()
    ? employees.filter(
        (e) =>
          e.name.toLowerCase().includes(search.toLowerCase()) ||
          e.email.toLowerCase().includes(search.toLowerCase())
      )
    : employees

  return (
    <div className="flex flex-col gap-4">
      <Input
        type="search"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search employee"
        className="max-w-sm"
      />

      <div className="overflow-hidden rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Avatar</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Profile</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((emp) => (
              <TableRow key={emp.id}>
                <TableCell>
                  <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-200 text-sm font-semibold text-gray-600">
                    {emp.avatarUrl ? (
                      <Image
                        src={emp.avatarUrl}
                        alt={emp.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <span>{getInitials(emp.name)}</span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="font-medium">
                  <Link
                    href={`${detailBasePath}/${emp.id}`}
                    className="hover:underline"
                  >
                    {emp.name}
                  </Link>
                </TableCell>
                <TableCell className="text-muted-foreground">{emp.email}</TableCell>
                <TableCell>
                  <Badge variant="outline">{emp.role}</Badge>
                </TableCell>
                <TableCell>{emp.phone}</TableCell>
                <TableCell>
                  {emp.active ? (
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-800 hover:bg-green-100"
                    >
                      Active
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Inactive</Badge>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button size="xs" variant="outline" onClick={() => onEdit(emp)}>
                      Edit
                    </Button>
                    <Button size="xs" variant="outline" onClick={() => onToggleActive(emp)}>
                      {emp.active ? 'Deactivate' : 'Activate'}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                  No employees found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
