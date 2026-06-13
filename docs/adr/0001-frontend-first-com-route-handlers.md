# ADR-0001 — Frontend-first com Route Handlers como backend mock

**Status:** Aceito  
**Data:** 2026-06-13

## Contexto

O sistema precisa ser construído e validado (inclusive por automação) antes de o backend real (Supabase) existir. Precisávamos de uma estratégia de mock que:
- Rodasse no mesmo processo do frontend (sem servidor separado)
- Fosse substituível por chamadas reais sem mudar os componentes
- Permitisse testes E2E com Playwright sem depender de serviços externos

## Decisão

Usar os Route Handlers do Next.js App Router (`app/api/**`) como backend mock. Os dados ficam em um store em memória (Map TypeScript) dentro dos Route Handlers. Os componentes fazem `fetch('/api/...')` normalmente — quando o Supabase for integrado, apenas os Route Handlers mudam; os componentes e testes não.

## Alternativas descartadas

- **json-server**: servidor separado, mais uma dependência, configuração adicional no CI.
- **MSW (Mock Service Worker)**: poderoso, mas adiciona camada de configuração entre browser e service worker; mais complexo de depurar no Playwright.
- **Dados estáticos hardcoded nos componentes**: impossível testar fluxos de CRUD; os componentes precisariam ser reescritos na integração.

## Consequências

- **Positivo:** A camada de componentes e os testes E2E são idênticos em dev e produção.
- **Positivo:** CI pode rodar `next build && playwright test` sem nenhum serviço externo.
- **Negativo:** O store em memória é volátil (reinicia com o servidor). Não é problema no dev/teste, mas deixa claro que não é persistência real.
- **Atenção:** Ao integrar Supabase, substituir os Route Handlers um a um — não todos de uma vez — para facilitar rollback.
