---
phase: "03-funcionarios"
title: "CRUD de Funcionários"
status: "pending"
depends_on: ["01-login"]
parallel_with: ["02-apartamentos"]
completed_at: null
---

# Phase 03 — CRUD de Funcionários

## Objetivo
Admin gerencia o cadastro de funcionários com dados pessoais, acesso e conta bancária americana.

## Entregas
- [ ] Tabela `/admin/funcionarios`: avatar, nome, email, perfil badge, telefone
- [ ] Busca por nome ou email
- [ ] Formulário com dois blocos: dados pessoais + dados bancários (EUA)
- [ ] Upload de avatar (preview local com FileReader, sem upload real)
- [ ] Editar funcionário
- [ ] Desativar funcionário (sem deleção)
- [ ] Route Handlers CRUD completos

## Testes Unitários

Arquivo: `tests/unit/components/funcionario-form.test.tsx`  
Cobertura mínima: ≥ 80%

```
- renderiza campos: nome, email, telefone, perfil, documento
- renderiza campos bancários: bank name, routing number, account number, account type
- account type renderiza como select com opções "Checking" e "Savings"
- submit sem nome mostra erro de validação
- submit com email inválido mostra erro de validação
- submit sem perfil selecionado mostra erro de validação
- ao selecionar imagem de avatar, preview é exibido
- ao editar, campos pré-preenchidos com dados existentes
```

Arquivo: `tests/unit/components/funcionarios-table.test.tsx`
```
- renderiza lista de funcionários
- busca filtra por nome (case insensitive)
- busca filtra por email
- funcionário inativo exibe badge "Inativo"
- funcionário com avatar exibe imagem; sem avatar exibe iniciais
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/03-funcionarios.spec.ts`

```
DADO login como Admin
QUANDO acessar /admin/funcionarios
ENTÃO ver tabela com funcionários do mock data

DADO clicar em "Novo Funcionário"
QUANDO preencher todos os campos e submeter
ENTÃO novo funcionário aparece na tabela

DADO novo funcionário criado
QUANDO fazer logout e voltar para /login
ENTÃO o novo funcionário aparece nas opções do dropdown de perfil

DADO clicar em "Editar" em um funcionário
QUANDO alterar o telefone e salvar
ENTÃO telefone atualizado aparece nos detalhes

DADO um funcionário ativo
QUANDO clicar em "Desativar"
ENTÃO status muda para inativo e não aparece no seletor de alocação de Ordens
```

## Critério de Conclusão (/goal)

```
Phase 03 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; FuncionarioForm e FuncionariosTable ≥ 80%
3. `npx playwright test tests/e2e/03-funcionarios.spec.ts` verde
4. CRUD completo: criar, editar, desativar funcionando via Route Handlers
5. Campos bancários (routing/account number) aceitam apenas dígitos
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/03-funcionarios.spec.ts` verde
- [ ] Routing number: apenas dígitos, 9 caracteres (validação ABA)
- [ ] Account number: apenas dígitos
- [ ] Funcionário inativo não retorna em `GET /api/funcionarios?apenasAtivos=true`
- [ ] Avatar salvo como base64 no mock store (sem upload real)
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
