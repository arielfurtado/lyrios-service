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
GET /api/employees
  query:    ?apenasAtivos=true | ?perfil=FUNCIONARIO (combinável)
  response: Employee[]

GET /api/employees/[id]
  response: Employee
  erro:     404 { error: 'não encontrado' }

POST /api/employees
  request:  { nome, email, telefone, perfil, documento?, avatarBase64?, contaBancaria? }
  response: Employee (com id gerado, ativo: true)
  erro:     400 { error: 'email já cadastrado' } | { error: 'campo obrigatório ausente' }

PATCH /api/employees/[id]
  request:  Partial<Employee>
  response: Employee atualizado
  erro:     404 { error: 'não encontrado' }
```

## Arquivos

```
src/app/admin/employees/page.tsx                    (criar)
src/app/admin/employees/EmployeesTable.tsx       (criar)
src/app/admin/employees/EmployeeForm.tsx         (criar)
src/app/admin/employees/AvatarUpload.tsx            (criar)
src/app/api/employees/route.ts                      (criar — GET, POST)
src/app/api/employees/[id]/route.ts                 (criar — GET, PATCH)
tests/unit/components/employee-form.test.tsx        (criar)
tests/unit/components/employees-table.test.tsx      (criar)
tests/e2e/03-employees.spec.ts                      (criar)
```
