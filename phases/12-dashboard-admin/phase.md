---
phase: "12-dashboard-admin"
title: "Dashboard do Admin"
status: "pending"
depends_on: ["02-apartamentos", "05-criar-ordem", "11-revisar-limpeza"]
parallel_with: ["13-lista-a-pagar"]
completed_at: null
---

# Phase 12 — Dashboard do Admin

## Objetivo
Visão executiva para o Admin. Cards com métricas operacionais e tabela de próximas limpezas.

## Entregas
- [ ] Rota `/admin/dashboard`
- [ ] Card "Apartamentos Ativos" (total)
- [ ] Card "Limpezas Hoje" (Ordens com data = hoje, qualquer status)
- [ ] Card "A Alocar" (Ordens status = CRIADA)
- [ ] Card "Aguardando Aprovação" (Ordens status = AGUARDANDO_APROVACAO)
- [ ] Card "A Pagar" (Ordens APROVADAS sem Pagamento ativo)
- [ ] Card "Pagas este Mês" (soma em USD dos Pagamentos do mês corrente, não cancelados)
- [ ] Tabela "Próximas Limpezas": Ordens não concluídas ordenadas por data
- [ ] Links rápidos: "Nova Limpeza", "Ver A Pagar", "Ver Fila de Aprovação"

## Testes Unitários

Arquivo: `tests/unit/components/dashboard-admin.test.tsx`  
Cobertura mínima: ≥ 80%

```
- card "Apartamentos Ativos" exibe o total correto do mock
- card "Limpezas Hoje" conta apenas Ordens com data = data atual
- card "A Alocar" conta apenas Ordens com status CRIADA
- card "A Pagar" conta Ordens APROVADAS sem pagamento ativo
- card "Pagas este Mês" soma valores apenas do mês corrente
- card "Pagas este Mês" não inclui pagamentos cancelados
- tabela "Próximas Limpezas" exibe Ordens não concluídas ordenadas por data asc
- link "Nova Limpeza" navega para /admin/ordens/nova
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/12-dashboard-admin.spec.ts`

```
DADO login como Admin
QUANDO acessar /admin/dashboard
ENTÃO ver todos os 6 cards com valores

DADO mock com 3 apartamentos ativos e 1 inativo
QUANDO ver card "Apartamentos Ativos"
ENTÃO exibir 3

DADO mock com 2 Ordens com data = hoje
QUANDO ver card "Limpezas Hoje"
ENTÃO exibir 2

DADO clicar em "Nova Limpeza"
QUANDO navegar
ENTÃO ir para /admin/ordens/nova

DADO clicar em "Ver A Pagar"
QUANDO navegar
ENTÃO ir para /admin/a-pagar
```

## Critério de Conclusão (/goal)

```
Phase 12 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; DashboardAdmin ≥ 80%
3. `npx playwright test tests/e2e/12-dashboard-admin.spec.ts` verde
4. Todos os 6 cards exibem valores consistentes com o mock data
5. "Pagas este Mês" exclui pagamentos cancelados do cálculo
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/12-dashboard-admin.spec.ts` verde
- [ ] "Limpezas Hoje" compara por data local (não UTC)
- [ ] "Pagas este Mês" usa mês/ano do sistema (não hardcoded)
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
