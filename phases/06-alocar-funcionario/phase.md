---
phase: "06-alocar-funcionario"
title: "Supervisor aloca Funcionário"
status: "pending"
depends_on: ["03-funcionarios", "05-criar-ordem"]
parallel_with: ["10-dashboard-supervisor"]
completed_at: null
---

# Phase 06 — Supervisor aloca Funcionário

## Objetivo
Supervisor (ou Admin) atribui um funcionário a uma Ordem com status CRIADA, movendo-a para ALOCADA.

## Entregas
- [ ] Seção de alocação na página da Ordem (quando status = CRIADA)
- [ ] Dropdown de funcionários ativos com perfil FUNCIONARIO
- [ ] Botão "Alocar" — muda status para `ALOCADA`, salva `funcionarioId`
- [ ] Após alocar: exibe nome e avatar do funcionário; botão "Reatribuir" disponível
- [ ] Route Handler `PATCH /api/ordens/[id]` com suporte a `{ funcionarioId, status }`

## Testes Unitários

Arquivo: `tests/unit/components/alocar-funcionario.test.tsx`  
Cobertura mínima: ≥ 80%

```
- renderiza dropdown com funcionários de perfil FUNCIONARIO
- não exibe funcionários com perfil ADMIN ou SUPERVISOR no dropdown
- não exibe funcionários inativos
- botão "Alocar" desabilitado sem seleção
- após selecionar funcionário e clicar "Alocar", chama onAlocar com o funcionarioId
- exibe nome e avatar do funcionário após alocação
- botão "Reatribuir" visível após alocação
- "Reatribuir" exibe o dropdown novamente para nova seleção
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/06-alocar-funcionario.spec.ts`

```
DADO login como Supervisor
QUANDO acessar uma Ordem com status CRIADA
ENTÃO ver seção "Alocar Funcionário" com dropdown

DADO dropdown aberto
QUANDO ver as opções
ENTÃO apenas funcionários ativos com perfil FUNCIONARIO aparecem

DADO selecionar um funcionário e clicar "Alocar"
QUANDO a ação for confirmada
ENTÃO status da Ordem muda para "Alocada"
  E nome do funcionário aparece na página
  E Ordem some da seção "Para Alocar" do dashboard do Supervisor

DADO Ordem já alocada
QUANDO clicar em "Reatribuir"
ENTÃO dropdown aparece novamente para nova seleção
  E ao confirmar nova seleção, funcionarioId é atualizado

DADO login como Admin
QUANDO acessar Ordem com status CRIADA
ENTÃO também conseguir alocar funcionário
```

## Critério de Conclusão (/goal)

```
Phase 06 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; AlocarFuncionario ≥ 80%
3. `npx playwright test tests/e2e/06-alocar-funcionario.spec.ts` verde
4. Apenas perfil FUNCIONARIO (ativo) aparece no dropdown
5. Status muda de CRIADA para ALOCADA após alocar
6. Reatribuição atualiza funcionarioId sem criar nova Ordem
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/06-alocar-funcionario.spec.ts` verde
- [ ] PATCH `/api/ordens/[id]` valida que o funcionário existe e tem perfil FUNCIONARIO
- [ ] Admin também consegue alocar (hierarquia ADMIN ⊃ SUPERVISOR)
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
