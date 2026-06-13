# SDD — Phase 07: Dashboard do Funcionário

## Comportamentos

```
DADO funcionário logado com id = "func-1"
QUANDO carregar o dashboard
ENTÃO GET /api/ordens?funcionarioId=func-1
  E distribuir as ordens nas seções por status

DADO lista de ordens retornada
QUANDO filtrar para "Minhas Limpezas"
ENTÃO exibir apenas status = ALOCADA

DADO lista de ordens retornada
QUANDO filtrar para "Em Revisão"
ENTÃO exibir apenas status = AGUARDANDO_APROVACAO

DADO lista de ordens retornada
QUANDO filtrar para "Histórico"
ENTÃO exibir apenas status APROVADA ou REJEITADA, limitado a 10, ordenado por data desc

DADO seção "Minhas Limpezas" sem ordens
QUANDO renderizar
ENTÃO exibir "Nenhuma limpeza alocada no momento"

DADO ordem na lista
QUANDO exibir badge de status
ENTÃO:
  ALOCADA             → azul
  AGUARDANDO_APROVACAO → amarelo
  APROVADA            → verde
  REJEITADA           → vermelho
```

## Contrato da API

```
GET /api/ordens?funcionarioId=[id]
  response: OrdemLimpeza[]  (todas as ordens do funcionário, sem paginação no mock)
```

## Arquivos

```
src/app/funcionario/dashboard/page.tsx                 (criar)
src/components/funcionario/DashboardFuncionario.tsx    (criar)
src/components/ordens/OrdemCard.tsx                    (criar — card reutilizável)
src/components/ordens/StatusBadge.tsx                  (criar — badge de status colorido)
tests/unit/components/dashboard-funcionario.test.tsx   (criar)
tests/unit/components/status-badge.test.tsx            (criar)
tests/e2e/07-dashboard-funcionario.spec.ts             (criar)
```
