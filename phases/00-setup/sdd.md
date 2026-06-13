# SDD — Phase 00: Setup do Projeto

## Comportamentos

```
DADO que o projeto foi criado com create-next-app
QUANDO rodar npm run build
ENTÃO compilar sem erros TypeScript

DADO um item no mock-store
QUANDO chamar getById com o id correto
ENTÃO retornar o item

DADO um item no mock-store
QUANDO chamar getById com id inexistente
ENTÃO retornar undefined

DADO chamar create com dados válidos
QUANDO o item é adicionado
ENTÃO retornar o item com id único gerado automaticamente

DADO dois itens no store
QUANDO chamar update no primeiro com um campo novo
ENTÃO o primeiro item é atualizado; o segundo permanece intacto
```

## Contrato da API

Não há Route Handlers nesta fase. O mock-store é uma lib interna chamada diretamente pelos Route Handlers das fases seguintes.

```typescript
// src/lib/mock-store.ts — interface pública
getAll<T>(collection: string): T[]
getById<T>(collection: string, id: string): T | undefined
create<T extends { id?: string }>(collection: string, data: T): T & { id: string }
update<T>(collection: string, id: string, patch: Partial<T>): T | undefined
remove(collection: string, id: string): boolean
```

## Arquivos

```
src/lib/types.ts              (criar)
src/lib/mock-store.ts         (criar)
src/lib/mock-data/apartamentos.ts   (criar)
src/lib/mock-data/funcionarios.ts   (criar)
src/lib/mock-data/ordens.ts         (criar)
src/app/globals.css           (modificar — aplicar tema)
vitest.config.ts              (criar)
playwright.config.ts          (criar)
tests/unit/lib/mock-store.test.ts   (criar)
tests/e2e/smoke.spec.ts       (criar)
```

### Tipos esperados em `src/lib/types.ts`

```typescript
export type Perfil = 'ADMIN' | 'SUPERVISOR' | 'FUNCIONARIO'

export type StatusOrdem =
  | 'CRIADA'
  | 'ALOCADA'
  | 'AGUARDANDO_APROVACAO'
  | 'APROVADA'
  | 'REJEITADA'

export interface ContaBancaria {
  bankName: string
  routingNumber: string
  accountNumber: string
  accountType: 'checking' | 'savings'
}

export interface Apartamento {
  id: string
  codigo: string
  nome: string
  endereco: string
  valorLimpezaBase: number  // USD
  ativo: boolean
}

export interface Funcionario {
  id: string
  nome: string
  email: string
  telefone: string
  perfil: Perfil
  avatarUrl?: string
  documento?: string
  contaBancaria?: ContaBancaria
  ativo: boolean
}

export interface FotoLimpeza {
  id: string
  ordemId: string
  dataCaptura: string  // ISO 8601
  base64?: string      // apenas no mock (sem storage real)
}

export interface Aprovacao {
  id: string
  ordemId: string
  supervisorId: string
  decisao: 'APROVADA' | 'REJEITADA'
  comentario?: string
  criadaEm: string
}

export interface Pagamento {
  id: string
  ordemId: string
  funcionarioId: string
  valorBase: number
  valorExtra: number
  observacao?: string
  pagoEm: string
  pagoPorid: string   // adminId
  cancelado: boolean
  motivoCancelamento?: string
}

export interface OrdemLimpeza {
  id: string
  apartamentoId: string
  funcionarioId?: string   // null quando status = CRIADA
  status: StatusOrdem
  dataAgendada: string     // ISO 8601
  observacoes?: string
  criadaEm: string
}
```
