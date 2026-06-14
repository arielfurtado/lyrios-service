import type { CleaningOrder, OrderStatus } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const STATUS_LABELS: Record<OrderStatus, string> = {
  CREATED: 'Criada',
  ALLOCATED: 'Alocada',
  AWAITING_APPROVAL: 'Aguardando',
  APPROVED: 'Aprovada',
  REJECTED: 'Rejeitada',
}

const STATUS_VARIANT: Record<OrderStatus, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  CREATED: 'outline',
  ALLOCATED: 'secondary',
  AWAITING_APPROVAL: 'secondary',
  APPROVED: 'default',
  REJECTED: 'destructive',
}

function statusClass(status: OrderStatus): string {
  if (status === 'APPROVED') return 'bg-green-100 text-green-800 border-green-200'
  if (status === 'REJECTED') return 'bg-red-100 text-red-800 border-red-200'
  return ''
}

interface HistoricoOrdensProps {
  orders: CleaningOrder[]
}

export function HistoricoOrdens({ orders }: HistoricoOrdensProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Order History</CardTitle>
      </CardHeader>
      <CardContent>
        {orders.length === 0 ? (
          <p className="text-muted-foreground text-sm">No orders found.</p>
        ) : (
          <ul className="divide-y">
            {orders.map((order) => (
              <li key={order.id} className="flex items-center justify-between py-2 text-sm">
                <span className="text-muted-foreground">
                  {new Date(order.scheduledAt).toLocaleDateString('pt-BR')}
                </span>
                <Badge
                  variant={STATUS_VARIANT[order.status]}
                  className={statusClass(order.status)}
                >
                  {STATUS_LABELS[order.status]}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
