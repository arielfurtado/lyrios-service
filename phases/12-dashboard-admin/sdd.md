# SDD — Phase 12: Dashboard do Admin

## Comportamentos

```
DADO carregar o dashboard
QUANDO fazer as requisições
ENTÃO GET /api/dashboard/stats retorna todos os agregados em uma chamada

DADO data atual = 2026-06-13
QUANDO calcular "Limpezas Hoje"
ENTÃO contar Ordens onde dataAgendada começa com "2026-06-13" (comparação de data local)

DADO pagamento com cancelado = true
QUANDO calcular "Pagas este Mês"
ENTÃO não incluir o valor desse pagamento na soma

DADO tabela "Próximas Limpezas"
QUANDO carregar
ENTÃO mostrar Ordens com status CRIADA, ALOCADA ou AGUARDANDO_APROVACAO, ordenadas por dataAgendada asc
```

## Contrato da API

```
GET /api/dashboard/stats
  response: {
    apartamentosAtivos: number,
    limpezasHoje: number,
    aAlocar: number,
    aguardandoAprovacao: number,
    aPagar: number,
    pagasMes: number,       // soma em USD
    proximasLimpezas: Array<OrdemLimpeza & { apartamento: Apartamento, funcionario?: Funcionario }>
  }
```

## Arquivos

```
src/app/admin/dashboard/page.tsx                       (criar)
src/components/admin/DashboardAdmin.tsx                (criar)
src/components/admin/MetricCard.tsx                    (criar — card reutilizável)
src/components/admin/ProximasLimpezas.tsx              (criar)
src/app/api/dashboard/stats/route.ts                   (criar — GET)
tests/unit/components/dashboard-admin.test.tsx         (criar)
tests/e2e/12-dashboard-admin.spec.ts                   (criar)
```
