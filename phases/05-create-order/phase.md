---
phase: "05-create-order"
title: "Admin cria Ordem de Limpeza"
status: "completed"
depends_on: ["02-apartments"]
parallel_with: ["04-employee-page"]
completed_at: "2026-06-13T23:25:00Z"
---

# Phase 05 — Admin cria Ordem de Limpeza

## Objetivo
Admin agenda uma limpeza escolhendo apartamento e data/hora. A Ordem nasce sem funcionário (status CRIADA), pronta para alocação pelo Supervisor.

## Entregas
- [ ] Rota `/admin/ordens/nova`
- [ ] Formulário: dropdown de apartments ativos, date picker, time picker, observações (opcional)
- [ ] Validação: data/hora passada inválida; apartamento obrigatório
- [ ] Submit cria Ordem com status `CRIADA` e `employeeId: null`
- [ ] Redirecionamento para `/admin/ordens/[id]` após criação
- [ ] Route Handlers: `POST /api/ordens`, `GET /api/ordens/[id]`

## Testes Unitários

Arquivo: `tests/unit/components/create-order-form.test.tsx`  
Cobertura mínima: ≥ 80%

```
- renderiza dropdown de apartments
- dropdown não inclui apartments inativos
- submit sem apartamento selecionado mostra erro
- date picker com data no passado mostra erro "Data deve ser futura"
- date picker com data de hoje (hora futura) é válido
- submit válido chama onSubmit com apartamentoId, dataAgendada e observacoes
- campo observações é opcional (submit válido sem preenchê-lo)
- após submit bem-sucedido, formulário é limpo
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/05-create-order.spec.ts`

```
DADO login como Admin
QUANDO acessar /admin/ordens/nova
ENTÃO ver formulário com dropdown de apartments e date/time picker

DADO dropdown de apartments
QUANDO abrir as opções
ENTÃO apenas apartments ativos aparecem

DADO selecionar data no passado
QUANDO tentar submeter
ENTÃO ver mensagem de erro de data inválida

DADO formulário preenchido corretamente
QUANDO submeter
ENTÃO ser redirecionado para /admin/ordens/[id]
  E Ordem exibida com status "Criada" e sem funcionário alocado

DADO Ordem criada
QUANDO verificar no dashboard do Admin
ENTÃO Ordem aparece em "Próximas Limpezas"
```

## Critério de Conclusão (/goal)

```
Phase 05 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; CriarOrdemForm ≥ 80%
3. `npx playwright test tests/e2e/05-create-order.spec.ts` verde
4. Ordem criada persiste no mock-store com employeeId = null e status = CRIADA
5. Dropdown exclui apartments inativos
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/05-create-order.spec.ts` verde
- [ ] Data/hora passada é bloqueada (validação no cliente e no Route Handler)
- [ ] Ordem criada tem `employeeId: null`
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
