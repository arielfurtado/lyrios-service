# SDD — Phase 02: CRUD de Apartments

## Comportamentos

```
DADO estar na listagem de apartments
QUANDO digitar "204" no campo de busca
ENTÃO mostrar apenas apartments cujo código ou nome contém "204" (case insensitive)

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
QUANDO buscar apartments para criar uma Ordem
ENTÃO apartamento inativo não aparece nas opções
```

## Contrato da API

```
GET /api/apartments
  query:    ?apenasAtivos=true (opcional)
  response: Apartamento[]

GET /api/apartments/[id]
  response: Apartamento
  erro:     404 { error: 'não encontrado' }

POST /api/apartments
  request:  { codigo: string, nome: string, endereco: string, valorLimpezaBase: number, ativo: boolean }
  response: Apartamento (com id gerado)
  erro:     400 { error: 'campo obrigatório ausente' }

PATCH /api/apartments/[id]
  request:  Partial<Apartamento>
  response: Apartamento atualizado
  erro:     404 { error: 'não encontrado' }
```

## Arquivos

```
src/app/admin/apartments/page.tsx                    (criar)
src/app/admin/apartments/ApartmentsTable.tsx       (criar)
src/app/admin/apartments/ApartamentoForm.tsx         (criar)
src/app/api/apartments/route.ts                      (criar — GET, POST)
src/app/api/apartments/[id]/route.ts                 (criar — GET, PATCH)
tests/unit/components/apartamento-form.test.tsx        (criar)
tests/unit/components/apartments-table.test.tsx      (criar)
tests/e2e/02-apartments.spec.ts                      (criar)
```
