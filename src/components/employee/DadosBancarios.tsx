import type { BankAccount } from '@/lib/types'
import { maskNumber } from '@/lib/utils/mask'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface DadosBancariosProps {
  bankAccount?: BankAccount
}

export function DadosBancarios({ bankAccount }: DadosBancariosProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Bank Details</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3 text-sm">
        {bankAccount ? (
          <>
            <div>
              <p className="text-muted-foreground text-xs">Bank</p>
              <p className="font-medium">{bankAccount.bankName}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Account Type</p>
              <p className="font-medium capitalize">{bankAccount.accountType}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Routing Number</p>
              <p className="font-mono font-medium">{maskNumber(bankAccount.routingNumber)}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Account Number</p>
              <p className="font-mono font-medium">{maskNumber(bankAccount.accountNumber)}</p>
            </div>
          </>
        ) : (
          <>
            <div>
              <p className="text-muted-foreground text-xs">Bank</p>
              <p className="text-muted-foreground">Não informado</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Account Type</p>
              <p className="text-muted-foreground">Não informado</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Routing Number</p>
              <p className="text-muted-foreground">Não informado</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Account Number</p>
              <p className="text-muted-foreground">Não informado</p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
