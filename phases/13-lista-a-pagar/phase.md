---
phase: "13-lista-a-pagar"
title: "Lista A Pagar"
status: "pending"
depends_on: ["11-revisar-limpeza"]
parallel_with: ["12-dashboard-admin"]
completed_at: null
---

# Phase 13 — Lista A Pagar

## Objetivo
Admin visualiza todas as Ordens aprovadas aguardando pagamento, ordenadas por urgência (mais antigas primeiro).

## Entregas
- [ ] Rota `/admin/a-pagar`
- [ ] Tabela: avatar+nome do funcionário, apartamento, data da limpeza, valor base (USD), data de aprovação
- [ ] Ordenação: data de aprovação ascendente (mais antigas primeiro)
- [ ] Total a pagar no topo (soma dos valores base)
- [ ] Botão "Pagar" por linha → abre modal da Phase 14

## Testes Unitários

Arquivo: `tests/unit/components/lista-a-pagar.test.tsx`  
Cobertura mínima: ≥ 80%

```
- exibe apenas Ordens APROVADAS sem pagamento ativo
- não exibe Ordens com pagamento ativo (mesmo que não cancelado)
- não exibe Ordens com pagamento cancelado (cancelado = true volta para lista)
- total no topo é a soma correta dos valores base
- total exibido em formato USD (ex: $420.00)
- ordenação: Ordem aprovada há mais tempo aparece primeiro
- estado vazio: exibe "Nenhuma limpeza aguardando pagamento"
- botão "Pagar" presente em cada linha
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/13-lista-a-pagar.spec.ts`

```
DADO login como Admin
QUANDO acessar /admin/a-pagar
ENTÃO ver tabela de Ordens aprovadas sem pagamento
  E total no topo calculado corretamente

DADO Ordem na lista
QUANDO clicar em "Pagar"
ENTÃO modal de pagamento abre (Phase 14)

DADO pagamento registrado com sucesso (via mock)
QUANDO modal fechar
ENTÃO Ordem some da lista e total atualiza

DADO pagamento cancelado em uma Ordem (via mock)
QUANDO recarregar a lista
ENTÃO Ordem reaparece na lista com o valor original
```

## Critério de Conclusão (/goal)

```
Phase 13 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; ListaAPagar ≥ 80%
3. `npx playwright test tests/e2e/13-lista-a-pagar.spec.ts` verde
4. Lista exclui Ordens com pagamento ativo (cancelado = false)
5. Total calcula corretamente mesmo com Ordens de valores diferentes
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/13-lista-a-pagar.spec.ts` verde
- [ ] Ordem com pagamento cancelado reaparece na lista
- [ ] Valores exibidos em USD com 2 casas decimais
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
