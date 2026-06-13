# SDD — Phase 03: CRUD de Funcionários

## Comportamentos

```
DADO formulário de novo funcionário
QUANDO submeter sem nome
ENTÃO mostrar erro "Nome é obrigatório"

DADO campo de email
QUANDO digitar "nao-é-email"
ENTÃO mostrar erro "Email inválido"

DADO campo routing number
QUANDO digitar letras
ENTÃO ignorar entrada (aceitar apenas dígitos)

DADO campo routing number com 8 dígitos
QUANDO tentar submeter
ENTÃO mostrar erro "Routing number deve ter 9 dígitos"

DADO selecionar uma imagem de avatar
QUANDO o FileReader terminar de ler
ENTÃO exibir preview circular da imagem no formulário

DADO funcionário sem avatar cadastrado
QUANDO renderizar na tabela
ENTÃO exibir as iniciais do nome em círculo colorido

DADO funcionário ativo na lista
QUANDO clicar em "Desativar" e confirmar
ENTÃO status muda para inativo e badge exibe "Inativo"
```

## Contrato da API

```
GET /api/funcionarios
  query:    ?apenasAtivos=true | ?perfil=FUNCIONARIO (combinável)
  response: Funcionario[]

GET /api/funcionarios/[id]
  response: Funcionario
  erro:     404 { error: 'não encontrado' }

POST /api/funcionarios
  request:  { nome, email, telefone, perfil, documento?, avatarBase64?, contaBancaria? }
  response: Funcionario (com id gerado, ativo: true)
  erro:     400 { error: 'email já cadastrado' } | { error: 'campo obrigatório ausente' }

PATCH /api/funcionarios/[id]
  request:  Partial<Funcionario>
  response: Funcionario atualizado
  erro:     404 { error: 'não encontrado' }
```

## Arquivos

```
src/app/admin/funcionarios/page.tsx                    (criar)
src/app/admin/funcionarios/FuncionariosTable.tsx       (criar)
src/app/admin/funcionarios/FuncionarioForm.tsx         (criar)
src/app/admin/funcionarios/AvatarUpload.tsx            (criar)
src/app/api/funcionarios/route.ts                      (criar — GET, POST)
src/app/api/funcionarios/[id]/route.ts                 (criar — GET, PATCH)
tests/unit/components/funcionario-form.test.tsx        (criar)
tests/unit/components/funcionarios-table.test.tsx      (criar)
tests/e2e/03-funcionarios.spec.ts                      (criar)
```
