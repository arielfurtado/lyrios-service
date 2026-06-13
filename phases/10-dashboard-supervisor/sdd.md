# SDD — Phase 10: Dashboard do Supervisor

## Comportamentos

```
DADO carregar o dashboard
QUANDO fazer as requisições
ENTÃO GET /api/ordens?status=CRIADA
  E GET /api/ordens?status=AGUARDANDO_APROVACAO
  E exibir os resultados nos cards correspondentes

DADO Ordem com status CRIADA no card "Para Alocar"
QUANDO renderizar o item
ENTÃO exibir: nome do apartamento, data agendada, "Sem funcionário" e botão "Alocar"

DADO Ordem com status AGUARDANDO_APROVACAO no card "Fila"
QUANDO renderizar o item
ENTÃO exibir: miniatura da primeira foto, nome do apartamento, nome do funcionário, data

DADO card "Para Alocar" sem Ordens
QUANDO renderizar
ENTÃO exibir ícone + mensagem "Nenhuma ordem aguardando alocação"

DADO card "Fila de Aprovação" sem Ordens
QUANDO renderizar
ENTÃO exibir ícone + mensagem "Nenhuma limpeza aguardando revisão"
```

## Contrato da API

```
GET /api/ordens?status=CRIADA
  response: Array<OrdemLimpeza & { apartamento: Apartamento }>

GET /api/ordens?status=AGUARDANDO_APROVACAO
  response: Array<OrdemLimpeza & { apartamento: Apartamento, funcionario: Funcionario, primeiraFoto?: FotoLimpeza }>
```

## Arquivos

```
src/app/supervisor/dashboard/page.tsx                  (criar)
src/components/supervisor/DashboardSupervisor.tsx      (criar)
src/components/supervisor/CardParaAlocar.tsx           (criar)
src/components/supervisor/CardFilaAprovacao.tsx        (criar)
tests/unit/components/dashboard-supervisor.test.tsx    (criar)
tests/e2e/10-dashboard-supervisor.spec.ts              (criar)
```
