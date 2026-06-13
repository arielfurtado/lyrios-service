---
phase: "04-pagina-funcionario"
title: "Página do Funcionário"
status: "pending"
depends_on: ["03-funcionarios"]
parallel_with: ["05-criar-ordem"]
completed_at: null
---

# Phase 04 — Página do Funcionário

## Objetivo
Visão detalhada de um funcionário acessível por Admin e Supervisor. Exibe dados pessoais, bancários (mascarados) e histórico de limpezas.

## Entregas
- [ ] Rota `/admin/funcionarios/[id]` e `/supervisor/funcionarios/[id]`
- [ ] Avatar em destaque, nome, badge de perfil
- [ ] Seção "Contato": email, telefone
- [ ] Seção "Documento": campo genérico
- [ ] Seção "Dados Bancários": bank name, account type; routing e account number mascarados (últimos 4 dígitos)
- [ ] Seção "Histórico": últimas 10 Ordens com status colorido e data
- [ ] Botão "Editar" visível apenas para Admin
- [ ] Route Handler `GET /api/funcionarios/[id]` com ordens relacionadas

## Testes Unitários

Arquivo: `tests/unit/components/funcionario-detail.test.tsx`  
Cobertura mínima: ≥ 80%

```
- renderiza nome, email e telefone do funcionário
- routing number exibido como "•••••1234" (últimos 4 dígitos visíveis)
- account number exibido como "•••••5678" (últimos 4 dígitos visíveis)
- Admin vê botão "Editar"
- Supervisor não vê botão "Editar"
- sem contaBancaria cadastrada, seção bancária exibe "Não informado"
- histórico exibe até 10 ordens ordenadas por data decrescente
- ordem com status APROVADA exibe badge verde
- ordem com status REJEITADA exibe badge vermelho
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/04-pagina-funcionario.spec.ts`

```
DADO login como Admin
QUANDO acessar /admin/funcionarios/[id]
ENTÃO ver dados completos do funcionário
  E dados bancários com routing/account mascarados
  E botão "Editar" visível

DADO login como Supervisor
QUANDO acessar /supervisor/funcionarios/[id]
ENTÃO ver dados do funcionário
  E botão "Editar" não estar presente

DADO funcionário com histórico de ordens
QUANDO acessar a página
ENTÃO ver as últimas ordens com status correto

DADO clicar em "Editar" (como Admin)
QUANDO redirecionar
ENTÃO ir para o formulário de edição em /admin/funcionarios/[id]/editar
```

## Critério de Conclusão (/goal)

```
Phase 04 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; FuncionarioDetail ≥ 80%
3. `npx playwright test tests/e2e/04-pagina-funcionario.spec.ts` verde
4. Routing e account number mascarados com apenas últimos 4 dígitos visíveis
5. Supervisor não consegue ver botão Editar (testado no E2E)
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/04-pagina-funcionario.spec.ts` verde
- [ ] Máscara de dados bancários implementada (não expõe número completo no DOM)
- [ ] Rota funciona tanto em `/admin/` quanto `/supervisor/` com permissões corretas
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
