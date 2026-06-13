# SDD — Phase 04: Página do Funcionário

## Comportamentos

```
DADO funcionário com routingNumber = "021000021"
QUANDO exibir na seção bancária
ENTÃO mostrar "•••••0021" (5 pontos + últimos 4 dígitos)

DADO funcionário sem contaBancaria cadastrada
QUANDO renderizar seção bancária
ENTÃO exibir "Não informado" em cada campo bancário

DADO perfil do usuário logado = ADMIN
QUANDO renderizar a página do funcionário
ENTÃO exibir botão "Editar"

DADO perfil do usuário logado = SUPERVISOR
QUANDO renderizar a página do funcionário
ENTÃO não renderizar botão "Editar" (nem escondido, ausente do DOM)

DADO funcionário com 15 ordens no histórico
QUANDO renderizar seção de histórico
ENTÃO exibir apenas as 10 mais recentes ordenadas por data decrescente

DADO ordem com status = APROVADA
QUANDO renderizar no histórico
ENTÃO badge com cor verde e texto "Aprovada"

DADO ordem com status = REJEITADA
QUANDO renderizar no histórico
ENTÃO badge com cor vermelha e texto "Rejeitada"
```

## Contrato da API

```
GET /api/funcionarios/[id]
  response: {
    funcionario: Funcionario,
    ordens: OrdemLimpeza[]   // últimas 10, ordenadas por dataAgendada desc
  }
  erro: 404 { error: 'não encontrado' }
```

## Arquivos

```
src/app/admin/funcionarios/[id]/page.tsx               (criar)
src/app/supervisor/funcionarios/[id]/page.tsx          (criar — reutiliza componente)
src/components/funcionario/FuncionarioDetail.tsx       (criar)
src/components/funcionario/DadosBancarios.tsx          (criar — com máscara)
src/components/funcionario/HistoricoOrdens.tsx         (criar)
src/lib/utils/mask.ts                                  (criar — maskAccount, maskRouting)
tests/unit/components/funcionario-detail.test.tsx      (criar)
tests/unit/lib/mask.test.ts                            (criar)
tests/e2e/04-pagina-funcionario.spec.ts                (criar)
```

### Lógica de máscara

```typescript
// src/lib/utils/mask.ts
export function maskNumber(value: string, visibleDigits = 4): string {
  if (!value || value.length <= visibleDigits) return value
  const visible = value.slice(-visibleDigits)
  const dots = '•'.repeat(Math.min(5, value.length - visibleDigits))
  return dots + visible
}
```
