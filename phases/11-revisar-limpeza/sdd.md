# SDD — Phase 11: Revisar Limpeza

## Comportamentos

```
DADO Ordem com status != AGUARDANDO_APROVACAO
QUANDO tentar acessar /supervisor/ordens/[id]
ENTÃO redirecionar para /supervisor/dashboard

DADO clicar em "Rejeitar"
QUANDO modal abrir
ENTÃO campo de comentário obrigatório; botão "Confirmar Rejeição" está disabled

DADO campo de comentário vazio
QUANDO tentar submeter rejeição
ENTÃO botão permanece disabled e não faz request

DADO comentário preenchido e clicar "Confirmar Rejeição"
QUANDO submeter
ENTÃO POST /api/ordens/[id]/aprovacao com { decisao: 'REJEITADA', comentario }
  E status da Ordem muda para REJEITADA
  E Aprovacao salva no store com supervisorId = id do usuário logado

DADO clicar em "Aprovar" e confirmar
QUANDO submeter
ENTÃO POST /api/ordens/[id]/aprovacao com { decisao: 'APROVADA' }
  E status da Ordem muda para APROVADA
  E redirecionar para /supervisor/dashboard

DADO Ordem com histórico de ciclos (foi rejeitada, corrigida e resubmetida)
QUANDO renderizar
ENTÃO exibir seção "Histórico" com cada ciclo: data, decisão e comentário (se rejeitada)
```

## Contrato da API

```
POST /api/ordens/[id]/aprovacao
  request:  { decisao: 'APROVADA' | 'REJEITADA', comentario?: string }
  response: { aprovacao: Aprovacao, ordem: OrdemLimpeza }
  erro:     400 { error: 'comentário obrigatório para rejeição' }
           400 { error: 'ordem não está aguardando aprovação' }
           404 { error: 'ordem não encontrada' }

GET /api/ordens/[id]/aprovacoes
  response: Aprovacao[]  // todas as aprovações da ordem (histórico de ciclos)
```

## Arquivos

```
src/app/supervisor/ordens/[id]/page.tsx                (criar)
src/components/ordens/RevisarLimpeza.tsx               (criar)
src/components/ordens/HistoricoCiclos.tsx              (criar)
src/components/ordens/ModalRejeicao.tsx                (criar)
src/app/api/ordens/[id]/aprovacao/route.ts             (criar — POST)
src/app/api/ordens/[id]/aprovacoes/route.ts            (criar — GET)
tests/unit/components/revisar-limpeza.test.tsx         (criar)
tests/e2e/11-revisar-limpeza.spec.ts                   (criar)
```
