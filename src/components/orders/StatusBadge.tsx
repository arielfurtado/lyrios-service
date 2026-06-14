import { Badge } from '@/components/ui/badge'
import type { OrderStatus } from '@/lib/types'

const STATUS_LABELS: Record<OrderStatus, string> = {
  CREATED: 'Created',
  ALLOCATED: 'Allocated',
  AWAITING_APPROVAL: 'In Review',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
}

const STATUS_CLASSES: Record<OrderStatus, string> = {
  CREATED: 'bg-gray-100 text-gray-800 border-gray-200',
  ALLOCATED: 'bg-blue-100 text-blue-800 border-blue-200',
  AWAITING_APPROVAL: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  APPROVED: 'bg-green-100 text-green-800 border-green-200',
  REJECTED: 'bg-red-100 text-red-800 border-red-200',
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant="outline" className={STATUS_CLASSES[status]} data-testid={`status-badge-${status}`}>
      {STATUS_LABELS[status]}
    </Badge>
  )
}
