# SDD — Phase 01: Tela de Login

## Comportamentos

```
DADO que a página /login carregou
QUANDO nenhum perfil está selecionado
ENTÃO o botão "Entrar" está desabilitado (disabled)

DADO que um perfil foi selecionado no dropdown
QUANDO clicar em "Entrar"
ENTÃO fazer POST /api/auth/mock-login com { perfil }
  E salvar cookie de sessão
  E redirecionar para o dashboard do perfil

DADO perfil = ADMIN
QUANDO login bem-sucedido
ENTÃO redirecionar para /admin/dashboard

DADO perfil = SUPERVISOR
QUANDO login bem-sucedido
ENTÃO redirecionar para /supervisor/dashboard

DADO perfil = FUNCIONARIO
QUANDO login bem-sucedido
ENTÃO redirecionar para /funcionario/dashboard

DADO ausência de cookie de sessão
QUANDO acessar qualquer rota /admin/*, /supervisor/*, /funcionario/*
ENTÃO redirecionar para /login

DADO cookie de sessão ADMIN presente
QUANDO acessar /supervisor/dashboard
ENTÃO redirecionar para /admin/dashboard (perfil errado para a rota)

DADO estar autenticado
QUANDO clicar em Logout
ENTÃO deletar cookie de sessão e redirecionar para /login
```

## Contrato da API

```
POST /api/auth/mock-login
  request:  { perfil: 'ADMIN' | 'SUPERVISOR' | 'FUNCIONARIO' }
  response: { ok: true, perfil: Perfil, funcionarioId: string }
  cookie:   session=<token> (httpOnly, path=/)
  erro:     400 { ok: false, error: 'perfil inválido' }

POST /api/auth/logout
  response: { ok: true }
  cookie:   session deletado (Max-Age=0)
```

## Arquivos

```
src/app/login/page.tsx                        (criar)
src/app/login/LoginForm.tsx                   (criar)
src/app/api/auth/mock-login/route.ts          (criar)
src/app/api/auth/logout/route.ts              (criar)
src/lib/auth.ts                               (criar — helpers: getPerfilFromCookie, rotaPermitida)
src/middleware.ts                             (criar)
src/components/layout/Header.tsx              (criar — com botão Logout)
tests/unit/components/login-form.test.tsx     (criar)
tests/unit/lib/auth.test.ts                   (criar)
tests/e2e/01-login.spec.ts                    (criar)
```

### Lógica do middleware

```typescript
// Proteger rotas por prefixo de perfil
const rotasProtegidas = {
  '/admin': 'ADMIN',
  '/supervisor': 'SUPERVISOR',
  '/funcionario': 'FUNCIONARIO',
}
// Se sem cookie → /login
// Se perfil não corresponde ao prefixo → dashboard do perfil do cookie
```
