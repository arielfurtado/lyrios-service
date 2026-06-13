---
phase: "05-criar-ordem"
title: "Admin cria Ordem de Limpeza"
status: "pending"
depends_on: ["02-apartamentos"]
parallel_with: ["04-pagina-funcionario"]
completed_at: null
---

# Phase 05 — Admin cria Ordem de Limpeza

## Objetivo
Admin agenda uma limpeza escolhendo apartamento e data/hora. A Ordem nasce sem funcionário (status CRIADA), pronta para alocação pelo Supervisor.

## Entregas
- [ ] Rota `/admin/ordens/nova`
- [ ] Formulário: dropdown de apartamentos ativos, date picker, time picker, observações (opcional)
- [ ] Validação: data/hora passada inválida; apartamento obrigatório
- [ ] Submit cria Ordem com status `CRIADA` e `funcionarioId: null`
- [ ] Redirecionamento para `/admin/ordens/[id]` após criação
- [ ] Route Handlers: `POST /api/ordens`, `GET /api/ordens/[id]`

## Testes Unitários

Arquivo: `tests/unit/components/criar-ordem-form.test.tsx`  
Cobertura mínima: ≥ 80%

```
- renderiza dropdown de apartamentos
- dropdown não inclui apartamentos inativos
- submit sem apartamento selecionado mostra erro
- date picker com data no passado mostra erro "Data deve ser futura"
- date picker com data de hoje (hora futura) é válido
- submit válido chama onSubmit com apartamentoId, dataAgendada e observacoes
- campo observações é opcional (submit válido sem preenchê-lo)
- após submit bem-sucedido, formulário é limpo
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/05-criar-ordem.spec.ts`

```
DADO login como Admin
QUANDO acessar /admin/ordens/nova
ENTÃO ver formulário com dropdown de apartamentos e date/time picker

DADO dropdown de apartamentos
QUANDO abrir as opções
ENTÃO apenas apartamentos ativos aparecem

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
3. `npx playwright test tests/e2e/05-criar-ordem.spec.ts` verde
4. Ordem criada persiste no mock-store com funcionarioId = null e status = CRIADA
5. Dropdown exclui apartamentos inativos
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/05-criar-ordem.spec.ts` verde
- [ ] Data/hora passada é bloqueada (validação no cliente e no Route Handler)
- [ ] Ordem criada tem `funcionarioId: null`
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
