import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { buttonVariants } from '@/components/ui/button'
import { StatusBadge } from './StatusBadge'
import type { CleaningOrder } from '@/lib/types'

interface OrderCardProps {
  order: CleaningOrder
  openHref: string
}

export function OrderCard({ order, openHref }: OrderCardProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium">Order #{order.id.slice(-6)}</span>
          <span className="text-xs text-muted-foreground">
            {new Date(order.scheduledAt).toLocaleDateString('pt-BR')}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={order.status} />
          <Link href={openHref} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Open
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
