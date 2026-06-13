---
phase: "00-setup"
title: "Setup do Projeto"
status: "completed"
depends_on: []
parallel_with: []
completed_at: "2026-06-13T16:45:00Z"
---

# Phase 00 — Setup do Projeto

## Objetivo
Ambiente de desenvolvimento pronto com Next.js, shadcn/ui, Vitest e Playwright configurados. Tipos do domínio definidos. Mock store em memória funcional. Primeiro teste verde.

## Entregas
- [ ] `npx create-next-app` com TypeScript, App Router, Tailwind CSS
- [ ] shadcn/ui instalado e configurado com o preset de tema em `docs/design/theme.css`
- [ ] Vitest + @testing-library/react configurados
- [ ] Playwright configurado (chromium)
- [ ] Estrutura de pastas criada:
  ```
  src/
  ├── app/
  ├── components/
  └── lib/
      ├── types.ts
      ├── mock-store.ts
      └── mock-data/
          ├── apartamentos.ts
          ├── funcionarios.ts
          └── ordens.ts
  tests/
  ├── unit/
  └── e2e/
  ```
- [ ] `src/lib/types.ts` com todos os tipos do domínio
- [ ] `src/lib/mock-store.ts` com Map em memória + funções CRUD genéricas
- [ ] Mock data inicial coerente entre si
- [ ] Teste unitário de fumaça passando
- [ ] Teste E2E de fumaça passando

## Testes Unitários

Arquivo: `tests/unit/lib/types.test.ts`

Cobertura mínima: não aplicável (tipos não têm lógica). Focar em `mock-store.ts`:

- `getAll` retorna todos os itens do store
- `getById` retorna item correto por id; retorna undefined para id inexistente
- `create` adiciona item e retorna com id gerado
- `update` modifica apenas os campos passados; não afeta outros registros
- `remove` elimina o item; `getAll` não o retorna mais

## Testes E2E (Playwright)

Arquivo: `tests/e2e/smoke.spec.ts`

```
DADO que o servidor está rodando
QUANDO acessar http://localhost:3000
ENTÃO a página responde com status 200 e não lança erro no console
```

## Critério de Conclusão (/goal)

```
Setup completo quando:
1. `npm run build` termina sem erros TypeScript
2. `npm test -- --coverage` passa com cobertura ≥ 80% em mock-store.ts
3. `npx playwright test` passa (smoke test verde)
4. Arquivo src/lib/types.ts existe com os tipos: Apartamento, Funcionario, OrdemLimpeza, FotoLimpeza, Aprovacao, Pagamento, StatusOrdem, Perfil, ContaBancaria
5. Mock data contém pelo menos: 3 apartamentos, 1 admin, 1 supervisor, 2 funcionários, 4 ordens em status diferentes
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde, mock-store.ts ≥ 80%
- [ ] `npx playwright test` verde
- [ ] `src/lib/types.ts` com todos os tipos do domínio exportados
- [ ] `src/lib/mock-store.ts` com funções: `getAll`, `getById`, `create`, `update`, `remove`
- [ ] Mock data com IDs consistentes entre coleções (ordens referenciam apartamentos e funcionários existentes)
- [ ] Tema shadcn/ui aplicado em `src/app/globals.css`
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter deste arquivo: `status: "completed"`, `completed_at`
