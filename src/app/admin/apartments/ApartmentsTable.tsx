'use client'

import { useState } from 'react'
import type { Apartment } from '@/lib/types'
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

interface ApartmentsTableProps {
  apartments: Apartment[]
  onEdit: (apartment: Apartment) => void
  onToggleActive: (apartment: Apartment) => void
}

export function ApartmentsTable({ apartments, onEdit, onToggleActive }: ApartmentsTableProps) {
  const [search, setSearch] = useState('')

  const filtered = search.trim()
    ? apartments.filter(
        (a) =>
          a.code.toLowerCase().includes(search.toLowerCase()) ||
          a.name.toLowerCase().includes(search.toLowerCase())
      )
    : apartments

  return (
    <div className="flex flex-col gap-4">
      <Input
        type="search"
        placeholder="Search by code or name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search apartment"
        className="max-w-sm"
      />

      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Cleaning Fee</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((apt) => (
              <TableRow key={apt.id}>
                <TableCell className="font-mono">{apt.code}</TableCell>
                <TableCell>{apt.name}</TableCell>
                <TableCell className="text-muted-foreground">{apt.address}</TableCell>
                <TableCell>${apt.baseCleaningValue.toFixed(2)}</TableCell>
                <TableCell>
                  {apt.active ? (
                    <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
                  ) : (
                    <Badge variant="secondary">Inactive</Badge>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button size="xs" variant="outline" onClick={() => onEdit(apt)}>Edit</Button>
                    <Button size="xs" variant="outline" onClick={() => onToggleActive(apt)}>
                      {apt.active ? 'Deactivate' : 'Activate'}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                  No apartments found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
