---
phase: "07-dashboard-funcionario"
title: "Dashboard do Funcionário"
status: "pending"
depends_on: ["01-login", "06-alocar-funcionario"]
parallel_with: []
completed_at: null
---

# Phase 07 — Dashboard do Funcionário

## Objetivo
Visão inicial do funcionário logado. Mostra ordens alocadas (a executar), em revisão e histórico recente.

## Entregas
- [ ] Rota `/funcionario/dashboard`
- [ ] Header com nome e avatar do funcionário logado
- [ ] Seção "Minhas Limpezas": Ordens com status `ALOCADA`
- [ ] Seção "Em Revisão": Ordens com status `AGUARDANDO_APROVACAO`
- [ ] Seção "Histórico": últimas 10 Ordens APROVADA ou REJEITADA
- [ ] Badge de status colorido por Ordem
- [ ] Link "Abrir" por Ordem → `/funcionario/ordens/[id]`
- [ ] Estado vazio com mensagem contextual por seção

## Testes Unitários

Arquivo: `tests/unit/components/dashboard-funcionario.test.tsx`  
Cobertura mínima: ≥ 80%

```
- renderiza nome do funcionário no header
- seção "Minhas Limpezas" exibe apenas Ordens com status ALOCADA
- seção "Em Revisão" exibe apenas Ordens com status AGUARDANDO_APROVACAO
- seção "Histórico" exibe apenas Ordens APROVADA ou REJEITADA (máximo 10)
- estado vazio: seção sem ordens exibe mensagem "Nenhuma limpeza..."
- badge ALOCADA exibe cor azul
- badge AGUARDANDO_APROVACAO exibe cor amarela
- badge APROVADA exibe cor verde
- badge REJEITADA exibe cor vermelha
- link "Abrir" navega para /funcionario/ordens/[id]
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/07-dashboard-funcionario.spec.ts`

```
DADO login como Funcionário
QUANDO acessar /funcionario/dashboard
ENTÃO ver nome do funcionário no header

DADO funcionário com Ordem alocada
QUANDO ver o dashboard
ENTÃO Ordem aparece em "Minhas Limpezas" com status "Alocada"

DADO funcionário sem ordens em nenhuma seção
QUANDO ver o dashboard
ENTÃO cada seção exibe mensagem de estado vazio

DADO clicar em "Abrir" em uma Ordem
QUANDO navegar
ENTÃO ir para /funcionario/ordens/[id]
```

## Critério de Conclusão (/goal)

```
Phase 07 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; DashboardFuncionario ≥ 80%
3. `npx playwright test tests/e2e/07-dashboard-funcionario.spec.ts` verde
4. Cada seção exibe apenas Ordens do status correto
5. Estado vazio renderiza em cada seção quando sem dados
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/07-dashboard-funcionario.spec.ts` verde
- [ ] Funcionário só vê suas próprias Ordens (filtrado por funcionarioId da sessão)
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
