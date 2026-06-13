# SDD — Phase 13: Lista A Pagar

## Comportamentos

```
DADO carregar /admin/a-pagar
QUANDO fazer a requisição
ENTÃO GET /api/pagamentos/pendentes retorna Ordens APROVADAS sem pagamento ativo

DADO Ordem APROVADA com pagamento onde cancelado = false
QUANDO filtrar para a lista
ENTÃO não incluir (já foi paga)

DADO Ordem APROVADA com pagamento onde cancelado = true
QUANDO filtrar para a lista
ENTÃO incluir (pagamento cancelado = volta para fila)

DADO lista com 3 Ordens de valores $100, $150, $200
QUANDO calcular total
ENTÃO exibir "$450.00"

DADO lista ordenada
QUANDO renderizar
ENTÃO Ordem com dataAprovacao mais antiga aparece primeiro
```

## Contrato da API

```
GET /api/pagamentos/pendentes
  response: Array<{
    ordem: OrdemLimpeza,
    apartamento: Apartamento,
    funcionario: Funcionario,
    aprovacao: Aprovacao,
    valorBase: number
  }>
  // Retorna apenas Ordens APROVADAS onde não existe Pagamento com cancelado = false
```

## Arquivos

```
src/app/admin/a-pagar/page.tsx                         (criar)
src/components/pagamentos/ListaAPagar.tsx              (criar)
src/app/api/pagamentos/pendentes/route.ts              (criar — GET)
tests/unit/components/lista-a-pagar.test.tsx           (criar)
tests/e2e/13-lista-a-pagar.spec.ts                     (criar)
```
