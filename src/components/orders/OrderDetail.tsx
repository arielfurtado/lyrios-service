import type { CleaningOrder, Apartment, Employee } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const STATUS_LABELS: Record<string, string> = {
  CREATED: 'Created',
  ALLOCATED: 'Allocated',
  AWAITING_APPROVAL: 'Awaiting Approval',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
}

const STATUS_VARIANTS: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  CREATED: 'outline',
  ALLOCATED: 'secondary',
  AWAITING_APPROVAL: 'secondary',
  APPROVED: 'default',
  REJECTED: 'destructive',
}

interface OrderDetailProps {
  order: CleaningOrder
  apartment?: Apartment
  employee?: Employee
}

export function OrderDetail({ order, apartment, employee }: OrderDetailProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Cleaning Order</span>
          <Badge variant={STATUS_VARIANTS[order.status] ?? 'outline'}>
            {STATUS_LABELS[order.status] ?? order.status}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500">Apartment</p>
          <p className="text-gray-900">
            {apartment ? `${apartment.name} (${apartment.code})` : order.apartmentId}
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Scheduled At</p>
          <p className="text-gray-900">
            {new Date(order.scheduledAt).toLocaleString('en-US', {
              dateStyle: 'medium',
              timeStyle: 'short',
            })}
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Assigned Employee</p>
          <p className="text-gray-900">{employee ? employee.name : 'Not assigned'}</p>
        </div>
        {order.notes && (
          <div>
            <p className="text-sm font-medium text-gray-500">Notes</p>
            <p className="text-gray-900">{order.notes}</p>
          </div>
        )}
        <div>
          <p className="text-sm font-medium text-gray-500">Created At</p>
          <p className="text-gray-500 text-sm">
            {new Date(order.createdAt).toLocaleString('en-US', {
              dateStyle: 'medium',
              timeStyle: 'short',
            })}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
