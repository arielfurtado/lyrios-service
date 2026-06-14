---
phase: "02-apartments"
title: "CRUD de Apartments"
status: "completed"
depends_on: ["01-login"]
parallel_with: ["03-employees"]
completed_at: "2026-06-13T17:52:00Z"
---

# Phase 02 — CRUD de Apartments

## Objetivo
Admin gerencia o cadastro de apartments. Apartments inativos não aparecem na criação de Ordens.

## Entregas
- [ ] Tabela `/admin/apartments`: código, nome, endereço, valor base (USD), status
- [ ] Busca em tempo real por nome ou código
- [ ] Modal "Novo Apartamento" com formulário validado
- [ ] Editar apartamento (modal pré-preenchido)
- [ ] Toggle ativo/inativo (sem deleção)
- [ ] Route Handlers CRUD completos

## Testes Unitários

Arquivo: `tests/unit/components/apartamento-form.test.tsx`  
Cobertura mínima: ≥ 80%

```
- renderiza todos os campos: código, nome, endereço, valor base, toggle ativo
- submit sem código mostra erro de validação
- submit sem nome mostra erro de validação
- valor base negativo mostra erro de validação
- valor base zero mostra erro de validação
- submit válido chama onSubmit com os dados corretos
- ao editar, campos são pré-preenchidos com os dados existentes
```

Arquivo: `tests/unit/components/apartments-table.test.tsx`
```
- renderiza lista de apartments do mock
- busca filtra resultados em tempo real (case insensitive)
- busca vazia mostra todos os apartments
- apartamento inativo exibe badge "Inativo"
- clicar em "Editar" abre modal com dados do apartamento
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/02-apartments.spec.ts`

```
DADO login como Admin
QUANDO acessar /admin/apartments
ENTÃO ver tabela com apartments do mock data

DADO estar na listagem
QUANDO digitar na busca
ENTÃO a lista filtra em tempo real

DADO clicar em "Novo Apartamento"
QUANDO preencher e submeter formulário válido
ENTÃO novo apartamento aparece na tabela

DADO clicar em "Editar" em um apartamento
QUANDO alterar o nome e salvar
ENTÃO nome atualizado aparece na tabela

DADO um apartamento ativo
QUANDO clicar no toggle para desativar
ENTÃO badge muda para "Inativo"
  E apartamento não aparece no dropdown de nova Ordem (verificar em 05-create-order)
```

## Critério de Conclusão (/goal)

```
Phase 02 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; ApartamentoForm e ApartmentsTable ≥ 80%
3. `npx playwright test tests/e2e/02-apartments.spec.ts` verde
4. CRUD completo: criar, editar e toggle ativo/inativo funcionando via Route Handlers
5. Busca filtra em tempo real sem requisição ao servidor
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/02-apartments.spec.ts` verde
- [ ] Valor base aceita apenas números positivos (> 0)
- [ ] Apartamento inativo não retorna em `GET /api/apartments?apenasAtivos=true`
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
