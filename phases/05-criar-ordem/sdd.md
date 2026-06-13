# SDD — Phase 05: Admin cria Ordem de Limpeza

## Comportamentos

```
DADO dropdown de apartamentos
QUANDO carregar opções
ENTÃO chamar GET /api/apartamentos?apenasAtivos=true e exibir apenas ativos

DADO campo de data com valor no passado
QUANDO o usuário selecionar ou digitar
ENTÃO exibir erro "A data deve ser hoje ou no futuro"

DADO formulário sem apartamento selecionado
QUANDO clicar em "Criar Limpeza"
ENTÃO exibir erro "Selecione um apartamento" e não submeter

DADO formulário válido (apartamento + data/hora futura)
QUANDO submeter
ENTÃO POST /api/ordens com { apartamentoId, dataAgendada, observacoes? }
  E receber Ordem com status = CRIADA, funcionarioId = null
  E redirecionar para /admin/ordens/[id]

DADO campo de observações vazio
QUANDO submeter formulário válido
ENTÃO Ordem é criada normalmente (observações é opcional)
```

## Contrato da API

```
POST /api/ordens
  request:  { apartamentoId: string, dataAgendada: string (ISO 8601), observacoes?: string }
  response: OrdemLimpeza { id, apartamentoId, funcionarioId: null, status: 'CRIADA', dataAgendada, observacoes, criadaEm }
  erro:     400 { error: 'apartamento não encontrado' }
           400 { error: 'data inválida ou no passado' }

GET /api/ordens/[id]
  response: OrdemLimpeza
  erro:     404 { error: 'não encontrada' }
```

## Arquivos

```
src/app/admin/ordens/nova/page.tsx                     (criar)
src/app/admin/ordens/[id]/page.tsx                     (criar — detalhe da ordem)
src/components/ordens/CriarOrdemForm.tsx               (criar)
src/components/ordens/OrdemDetalhe.tsx                 (criar — reutilizado em outras fases)
src/app/api/ordens/route.ts                            (criar — GET list, POST)
src/app/api/ordens/[id]/route.ts                       (criar — GET, PATCH)
tests/unit/components/criar-ordem-form.test.tsx        (criar)
tests/e2e/05-criar-ordem.spec.ts                       (criar)
```
