---
phase: "10-dashboard-supervisor"
title: "Dashboard do Supervisor"
status: "pending"
depends_on: ["01-login", "05-criar-ordem"]
parallel_with: ["06-alocar-funcionario"]
completed_at: null
---

# Phase 10 — Dashboard do Supervisor

## Objetivo
Visão operacional do Supervisor. Dois focos: ordens sem funcionário (para alocar) e ordens aguardando aprovação de fotos.

## Entregas
- [ ] Rota `/supervisor/dashboard`
- [ ] Card "Para Alocar": Ordens com status `CRIADA`, botão "Alocar" por item
- [ ] Card "Fila de Aprovação": Ordens com status `AGUARDANDO_APROVACAO`, miniatura da 1ª foto, botão "Revisar"
- [ ] Contador de pendências em cada card
- [ ] Estado vazio contextual por card
- [ ] Link para página do funcionário em cada Ordem com funcionário alocado

## Testes Unitários

Arquivo: `tests/unit/components/dashboard-supervisor.test.tsx`  
Cobertura mínima: ≥ 80%

```
- card "Para Alocar" exibe apenas Ordens com status CRIADA
- card "Fila de Aprovação" exibe apenas Ordens com status AGUARDANDO_APROVACAO
- contador "Para Alocar" reflete quantidade correta
- contador "Fila de Aprovação" reflete quantidade correta
- estado vazio em "Para Alocar": exibe "Nenhuma ordem aguardando alocação"
- estado vazio em "Fila": exibe "Nenhuma limpeza aguardando revisão"
- cada item da fila exibe apartamento, funcionário e data
- botão "Revisar" navega para /supervisor/ordens/[id]
- botão "Alocar" navega para /supervisor/ordens/[id]
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/10-dashboard-supervisor.spec.ts`

```
DADO login como Supervisor
QUANDO acessar /supervisor/dashboard
ENTÃO ver os dois cards com contadores

DADO mock com 2 Ordens CRIADAS e 3 AGUARDANDO_APROVACAO
QUANDO ver o dashboard
ENTÃO card "Para Alocar" mostra contador = 2
  E card "Fila de Aprovação" mostra contador = 3

DADO clicar em "Alocar" em uma Ordem
QUANDO navegar
ENTÃO ir para /supervisor/ordens/[id]

DADO clicar em "Revisar" em uma Ordem
QUANDO navegar
ENTÃO ir para /supervisor/ordens/[id]

DADO todas as Ordens sem pendências
QUANDO ver o dashboard
ENTÃO ambos os cards exibem estado vazio
```

## Critério de Conclusão (/goal)

```
Phase 10 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; DashboardSupervisor ≥ 80%
3. `npx playwright test tests/e2e/10-dashboard-supervisor.spec.ts` verde
4. Cada card exibe apenas Ordens do status correto
5. Contadores são consistentes com os dados do mock
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/10-dashboard-supervisor.spec.ts` verde
- [ ] Admin também consegue acessar `/supervisor/dashboard` (hierarquia ADMIN ⊃ SUPERVISOR)
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
