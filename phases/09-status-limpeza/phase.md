---
phase: "09-status-limpeza"
title: "Status da Limpeza (visão do Funcionário)"
status: "pending"
depends_on: ["08-upload-fotos"]
parallel_with: ["11-revisar-limpeza"]
completed_at: null
---

# Phase 09 — Status da Limpeza

## Objetivo
Funcionário acompanha o estado de uma Ordem específica. Vê fotos enviadas, resultado da aprovação e pode corrigir em caso de rejeição.

## Entregas
- [ ] Rota `/funcionario/ordens/[id]`
- [ ] Cabeçalho: nome do apartamento, data agendada, badge de status
- [ ] Galeria de fotos enviadas
- [ ] **ALOCADA:** botão "Iniciar Limpeza" → `/funcionario/ordens/[id]/fotos`
- [ ] **AGUARDANDO_APROVACAO:** mensagem de aguardo, fotos enviadas visíveis
- [ ] **APROVADA:** data/hora e nome do Supervisor que aprovou
- [ ] **REJEITADA:** comentário do Supervisor em destaque + botão "Corrigir e Reenviar"

## Testes Unitários

Arquivo: `tests/unit/components/status-limpeza.test.tsx`  
Cobertura mínima: ≥ 80%

```
- status ALOCADA: exibe botão "Iniciar Limpeza"; não exibe galeria
- status AGUARDANDO_APROVACAO: exibe mensagem de aguardo; exibe galeria de fotos
- status APROVADA: exibe data de aprovação e nome do supervisor; não exibe botão de corrigir
- status REJEITADA: exibe comentário de rejeição em destaque; exibe botão "Corrigir e Reenviar"
- status REJEITADA: botão "Corrigir" navega para /funcionario/ordens/[id]/fotos
- galeria com 3 fotos exibe 3 miniaturas
- clicar em miniatura abre visualização em tela cheia
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/09-status-limpeza.spec.ts`

```
DADO login como Funcionário com Ordem ALOCADA
QUANDO acessar /funcionario/ordens/[id]
ENTÃO ver botão "Iniciar Limpeza" e status "Alocada"

DADO Ordem com status AGUARDANDO_APROVACAO
QUANDO acessar a página
ENTÃO ver galeria de fotos e mensagem "Aguardando revisão do supervisor"

DADO Ordem com status APROVADA
QUANDO acessar a página
ENTÃO ver nome do supervisor e data de aprovação; não ver botão "Corrigir"

DADO Ordem com status REJEITADA
QUANDO acessar a página
ENTÃO ver comentário de rejeição em bloco de alerta
  E ver botão "Corrigir e Reenviar"

DADO clicar em "Corrigir e Reenviar"
QUANDO navegar
ENTÃO ir para /funcionario/ordens/[id]/fotos
```

## Critério de Conclusão (/goal)

```
Phase 09 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; StatusLimpeza ≥ 80%
3. `npx playwright test tests/e2e/09-status-limpeza.spec.ts` verde
4. Cada status renderiza o bloco correto e exclusivo (sem mistura de estados)
5. Galeria visível apenas quando há fotos (AGUARDANDO, APROVADA, REJEITADA)
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/09-status-limpeza.spec.ts` verde
- [ ] Comentário de rejeição vem da última Aprovacao com decisao = REJEITADA
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
