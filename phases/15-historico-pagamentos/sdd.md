# SDD — Phase 15: Histórico de Pagamentos

## Comportamentos

```
DADO carregar /admin/historico sem filtros
QUANDO fazer a requisição
ENTÃO GET /api/pagamentos retorna todos os pagamentos (paginados ou sem limite no mock)

DADO filtro por funcionário selecionado
QUANDO aplicar
ENTÃO GET /api/pagamentos?funcionarioId=[id]

DADO filtro "Diário" selecionado
QUANDO calcular range
ENTÃO inicio = hoje 00:00:00, fim = hoje 23:59:59

DADO filtro "Semanal" selecionado
QUANDO calcular range
ENTÃO inicio = 7 dias atrás 00:00:00, fim = hoje 23:59:59

DADO filtro "Quinzenal" selecionado
QUANDO calcular range
ENTÃO inicio = 15 dias atrás 00:00:00, fim = hoje 23:59:59

DADO filtro "Mensal" selecionado
QUANDO calcular range
ENTÃO inicio = dia 1 do mês corrente, fim = último dia do mês corrente

DADO filtro "Custom" com dataInicio e dataFim selecionados
QUANDO aplicar
ENTÃO GET /api/pagamentos?de=[dataInicio]&ate=[dataFim]

DADO pagamento com cancelado = true
QUANDO calcular total do período
ENTÃO não incluir no somatório

DADO clicar em "Exportar CSV"
QUANDO executar
ENTÃO gerar string CSV com os dados filtrados
  E criar Blob('text/csv')
  E criar URL.createObjectURL
  E disparar download com <a> programático
  E revogar URL após download
```

## Contrato da API

```
GET /api/pagamentos
  query: funcionarioId?, de? (ISO date), ate? (ISO date)
  response: Array<{
    pagamento: Pagamento,
    ordem: OrdemLimpeza,
    apartamento: Apartamento,
    funcionario: Funcionario,
    admin: Funcionario,    // quem registrou o pagamento
    total: number          // valorBase + valorExtra
  }>
```

## Arquivos

```
src/app/admin/historico/page.tsx                       (criar)
src/components/pagamentos/HistoricoPagamentos.tsx      (criar)
src/components/pagamentos/FiltroPeriodo.tsx            (criar — Diário/Semanal/Quinzenal/Mensal/Custom)
src/lib/export-csv.ts                                  (criar — exportToCsv(rows, filename))
src/app/api/pagamentos/route.ts                        (modificar — adicionar GET com filtros)
tests/unit/components/historico-pagamentos.test.tsx    (criar)
tests/unit/lib/export-csv.test.ts                      (criar)
tests/e2e/15-historico-pagamentos.spec.ts              (criar)
```

### Estrutura do CSV exportado

```
Date,Cleaner,Apartment,Base Value,Extra Value,Total,Observation,Status,Registered By
06/13/2026,John Doe,Apt 204,$150.00,$50.00,$200.00,Laundry,Paid,Admin
06/12/2026,Jane Smith,Apt 301,$120.00,$0.00,$120.00,,Cancelled,Admin
```
