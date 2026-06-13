---
phase: "01-login"
title: "Tela de Login"
status: "completed"
depends_on: ["00-setup"]
parallel_with: []
completed_at: "2026-06-13T17:41:00Z"
---

# Phase 01 — Tela de Login

## Objetivo
Porta de entrada do sistema. Seletor de perfil mock (sem senha). Middleware protegendo rotas. Redirecionamento correto por perfil.

## Entregas
- [ ] Página `/login` com nome do sistema e dropdown de perfil
- [ ] Dropdown com 3 opções: Admin, Supervisor, Funcionário
- [ ] Botão "Entrar" desabilitado sem seleção; habilitado com perfil selecionado
- [ ] Route Handler `POST /api/auth/mock-login`
- [ ] Sessão salva em cookie httpOnly
- [ ] Middleware Next.js protegendo `/admin/*`, `/supervisor/*`, `/funcionario/*`
- [ ] Redirecionamento por perfil após login
- [ ] Botão de logout no header (componente compartilhado)

## Testes Unitários

Arquivo: `tests/unit/components/login-form.test.tsx`  
Cobertura mínima: ≥ 80% em `LoginForm`

```
- renderiza dropdown com 3 opções (Admin, Supervisor, Funcionário)
- botão Entrar está desabilitado quando nenhum perfil selecionado
- botão Entrar está habilitado após selecionar um perfil
- chama onSubmit com o perfil correto ao clicar Entrar
- não chama onSubmit quando pressionado sem seleção
```

Arquivo: `tests/unit/lib/auth.test.ts`  
```
- getPerfilFromCookie retorna null quando cookie ausente
- getPerfilFromCookie retorna o perfil correto quando cookie presente
- rotaPermitida retorna true para Admin em /admin/*
- rotaPermitida retorna false para Funcionário em /admin/*
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/01-login.spec.ts`

```
DADO que acesso /login
QUANDO a página carrega
ENTÃO ver dropdown de perfil e botão Entrar desabilitado

DADO dropdown sem seleção
QUANDO clicar em Entrar
ENTÃO botão permanece desabilitado (não navega)

DADO selecionar "Admin"
QUANDO clicar em Entrar
ENTÃO ser redirecionado para /admin/dashboard

DADO selecionar "Supervisor"
QUANDO clicar em Entrar
ENTÃO ser redirecionado para /supervisor/dashboard

DADO selecionar "Funcionário"
QUANDO clicar em Entrar
ENTÃO ser redirecionado para /funcionario/dashboard

DADO não estar autenticado
QUANDO acessar /admin/dashboard diretamente
ENTÃO ser redirecionado para /login

DADO estar logado como Admin
QUANDO clicar em Logout
ENTÃO ser redirecionado para /login e não conseguir acessar /admin/dashboard sem novo login
```

## Critério de Conclusão (/goal)

```
Phase 01 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; LoginForm e auth utils com cobertura ≥ 80%
3. `npx playwright test tests/e2e/01-login.spec.ts` verde (todos os cenários)
4. Middleware redireciona rotas protegidas para /login quando sem cookie
5. Cada perfil redireciona para seu dashboard correto após login
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80% nos arquivos da fase
- [ ] `npx playwright test tests/e2e/01-login.spec.ts` verde
- [ ] Cookie de sessão setado como httpOnly
- [ ] Middleware aplicado às 3 rotas de perfil
- [ ] Logout limpa cookie e redireciona para /login
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
