'use client'

import { useState } from 'react'
import type { Employee } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'

function employeeInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

interface AssignEmployeeProps {
  employees: Employee[]
  assignedEmployee?: Employee
  onAssign: (employeeId: string) => Promise<void>
}

export function AssignEmployee({ employees, assignedEmployee, onAssign }: AssignEmployeeProps) {
  const [selectedId, setSelectedId] = useState<string>('')
  const [isReassigning, setIsReassigning] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const showDropdown = !assignedEmployee || isReassigning

  async function handleAssign() {
    if (!selectedId) return
    setIsLoading(true)
    try {
      await onAssign(selectedId)
      setIsReassigning(false)
      setSelectedId('')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Assign Employee</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {assignedEmployee && !isReassigning && (
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={assignedEmployee.avatarUrl} alt={assignedEmployee.name} />
              <AvatarFallback>{employeeInitials(assignedEmployee.name)}</AvatarFallback>
            </Avatar>
            <span className="font-medium text-gray-900" data-testid="assigned-employee-name">
              {assignedEmployee.name}
            </span>
          </div>
        )}

        {showDropdown && (
          <div className="flex flex-col gap-3">
            <Label htmlFor="employee-select">Employee</Label>
            <Select value={selectedId} onValueChange={(v) => setSelectedId(v ?? '')}>
              <SelectTrigger id="employee-select">
                <SelectValue placeholder="Select an employee..." />
              </SelectTrigger>
              <SelectContent>
                {employees.map((emp) => (
                  <SelectItem key={emp.id} value={emp.id}>
                    {emp.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex gap-2">
              <Button onClick={handleAssign} disabled={!selectedId || isLoading}>
                {isReassigning ? 'Reassign' : 'Assign'}
              </Button>
              {isReassigning && (
                <Button variant="outline" onClick={() => { setIsReassigning(false); setSelectedId('') }}>
                  Cancel
                </Button>
              )}
            </div>
          </div>
        )}

        {assignedEmployee && !isReassigning && (
          <Button variant="outline" onClick={() => setIsReassigning(true)}>
            Reassign
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
