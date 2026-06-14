import Link from 'next/link'
import type { Employee, CleaningOrder, Role } from '@/lib/types'
import { buttonVariants } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DadosBancarios } from './DadosBancarios'
import { HistoricoOrdens } from './HistoricoOrdens'

const ROLE_LABELS: Record<Role, string> = {
  ADMIN: 'Admin',
  SUPERVISOR: 'Supervisor',
  EMPLOYEE: 'Employee',
}

function initials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

interface EmployeeDetailProps {
  employee: Employee
  orders: CleaningOrder[]
  viewerRole: Role
  editHref: string
}

export function EmployeeDetail({ employee, orders, viewerRole, editHref }: EmployeeDetailProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 text-lg">
            <AvatarImage src={employee.avatarUrl} alt={employee.name} />
            <AvatarFallback>{initials(employee.name)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{employee.name}</h1>
            <Badge variant="secondary" className="mt-1">
              {ROLE_LABELS[employee.role]}
            </Badge>
          </div>
        </div>
        {viewerRole === 'ADMIN' && (
          <Link href={editHref} className={buttonVariants()}>
            Editar
          </Link>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Contact</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-muted-foreground text-xs">Email</p>
            <p className="font-medium">{employee.email}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Phone</p>
            <p className="font-medium">{employee.phone}</p>
          </div>
        </CardContent>
      </Card>

      {employee.document && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Document</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <p className="font-medium">{employee.document}</p>
          </CardContent>
        </Card>
      )}

      <DadosBancarios bankAccount={employee.bankAccount} />

      <HistoricoOrdens orders={orders} />
    </div>
  )
}
