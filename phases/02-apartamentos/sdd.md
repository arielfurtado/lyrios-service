# SDD — Phase 02: CRUD de Apartamentos

## Comportamentos

```
DADO estar na listagem de apartamentos
QUANDO digitar "204" no campo de busca
ENTÃO mostrar apenas apartamentos cujo código ou nome contém "204" (case insensitive)

DADO formulário de novo apartamento
QUANDO submeter com código vazio
ENTÃO mostrar erro "Código é obrigatório" e não submeter

DADO formulário com valor base = -10
QUANDO tentar submeter
ENTÃO mostrar erro "Valor deve ser maior que zero"

DADO formulário válido submetido
QUANDO o Route Handler responder com sucesso
ENTÃO fechar modal e novo apartamento aparece no topo da lista

DADO apartamento ativo na lista
QUANDO clicar no toggle de status
ENTÃO status muda para inativo sem recarregar a página

DADO apartamento inativo
QUANDO buscar apartamentos para criar uma Ordem
ENTÃO apartamento inativo não aparece nas opções
```

## Contrato da API

```
GET /api/apartamentos
  query:    ?apenasAtivos=true (opcional)
  response: Apartamento[]

GET /api/apartamentos/[id]
  response: Apartamento
  erro:     404 { error: 'não encontrado' }

POST /api/apartamentos
  request:  { codigo: string, nome: string, endereco: string, valorLimpezaBase: number, ativo: boolean }
  response: Apartamento (com id gerado)
  erro:     400 { error: 'campo obrigatório ausente' }

PATCH /api/apartamentos/[id]
  request:  Partial<Apartamento>
  response: Apartamento atualizado
  erro:     404 { error: 'não encontrado' }
```

## Arquivos

```
src/app/admin/apartamentos/page.tsx                    (criar)
src/app/admin/apartamentos/ApartamentosTable.tsx       (criar)
src/app/admin/apartamentos/ApartamentoForm.tsx         (criar)
src/app/api/apartamentos/route.ts                      (criar — GET, POST)
src/app/api/apartamentos/[id]/route.ts                 (criar — GET, PATCH)
tests/unit/components/apartamento-form.test.tsx        (criar)
tests/unit/components/apartamentos-table.test.tsx      (criar)
tests/e2e/02-apartamentos.spec.ts                      (criar)
```
