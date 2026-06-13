---
phase: "15-historico-pagamentos"
title: "Histórico de Pagamentos"
status: "pending"
depends_on: ["14-registrar-pagamento"]
parallel_with: []
completed_at: null
---

# Phase 15 — Histórico de Pagamentos

## Objetivo
Admin consulta todos os pagamentos com filtros por funcionário e período. Pagamentos cancelados aparecem diferenciados. Export CSV do filtro atual.

## Entregas
- [ ] Rota `/admin/historico`
- [ ] Tabela: funcionário, apartamento, valor base, valor extra, total, data, status (Pago/Cancelado), Admin que registrou
- [ ] Filtro por Funcionário (dropdown, opcional)
- [ ] Filtro por período: Diário, Semanal, Quinzenal, Mensal, Custom (date range)
- [ ] Total do período filtrado (excluindo cancelados)
- [ ] Pagamentos cancelados com visual diferenciado (linha riscada + badge "Cancelado")
- [ ] Botão "Exportar CSV" — download do filtro atual via `Blob + URL.createObjectURL`

## Testes Unitários

Arquivo: `tests/unit/components/historico-pagamentos.test.tsx`  
Cobertura mínima: ≥ 80%

```
- tabela exibe todos os pagamentos do mock por padrão
- filtro por funcionário reduz a lista para apenas pagamentos daquele funcionário
- filtro "Diário" exibe apenas pagamentos de hoje
- filtro "Semanal" exibe pagamentos dos últimos 7 dias
- filtro "Quinzenal" exibe pagamentos dos últimos 15 dias
- filtro "Mensal" exibe pagamentos do mês corrente (1º ao último dia)
- filtro "Custom" com date range filtra entre as duas datas (inclusive)
- total exclui pagamentos cancelados do cálculo
- pagamento cancelado tem classe CSS de linha riscada
- pagamento cancelado exibe badge "Cancelado"
```

Arquivo: `tests/unit/lib/export-csv.test.ts`
```
- exportToCsv gera string com cabeçalho correto (colunas em inglês)
- exportToCsv inclui uma linha por pagamento
- pagamento cancelado inclui coluna "Cancelled" = "Yes"
- valores monetários formatados com 2 casas decimais
- exportToCsv com lista vazia gera apenas o cabeçalho
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/15-historico-pagamentos.spec.ts`

```
DADO login como Admin
QUANDO acessar /admin/historico
ENTÃO ver tabela com todos os pagamentos do mock

DADO selecionar um funcionário no filtro
QUANDO aplicar filtro
ENTÃO lista mostra apenas pagamentos daquele funcionário
  E total atualiza

DADO selecionar filtro "Mensal"
QUANDO aplicar
ENTÃO lista mostra apenas pagamentos do mês corrente

DADO selecionar filtro "Custom" com range de 3 dias
QUANDO aplicar
ENTÃO lista mostra apenas pagamentos dentro do range

DADO pagamento cancelado na lista
QUANDO renderizar
ENTÃO linha aparece riscada com badge "Cancelado"
  E não incluído no total

DADO clicar em "Exportar CSV"
QUANDO download iniciar
ENTÃO arquivo .csv baixado com nome descritivo (ex: pagamentos-2026-06.csv)
  E conteúdo do arquivo reflete o filtro ativo
```

## Critério de Conclusão (/goal)

```
Phase 15 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; HistoricoPagamentos e export-csv ≥ 80%
3. `npx playwright test tests/e2e/15-historico-pagamentos.spec.ts` verde
4. Todos os 5 filtros de período funcionam corretamente
5. Export CSV download disparado no browser com conteúdo correto
6. Pagamentos cancelados excluídos do total mas visíveis na tabela
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/15-historico-pagamentos.spec.ts` verde
- [ ] Filtro "Quinzenal" usa 15 dias (não duas semanas de calendário)
- [ ] Export CSV sem biblioteca externa (apenas Blob + createObjectURL)
- [ ] Nome do arquivo CSV inclui período filtrado (ex: `pagamentos-semanal-2026-06-13.csv`)
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
