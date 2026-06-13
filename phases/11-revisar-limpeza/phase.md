---
phase: "11-revisar-limpeza"
title: "Revisar Limpeza (Aprovação)"
status: "pending"
depends_on: ["08-upload-fotos", "10-dashboard-supervisor"]
parallel_with: ["09-status-limpeza"]
completed_at: null
---

# Phase 11 — Revisar Limpeza

## Objetivo
Supervisor (ou Admin) aprova ou rejeita uma Ordem. Rejeição exige comentário. Histórico de ciclos de rejeição visível.

## Entregas
- [ ] Rota `/supervisor/ordens/[id]` (compartilhada com Admin)
- [ ] Cabeçalho: apartamento, funcionário, data
- [ ] Galeria de fotos em tela cheia com navegação
- [ ] Histórico de ciclos anteriores de rejeição/reenvio
- [ ] Botão "Aprovar" → modal de confirmação → status `APROVADA`
- [ ] Botão "Rejeitar" → modal com campo comentário (obrigatório) → status `REJEITADA`
- [ ] Após decisão: redirecionar para `/supervisor/dashboard`

## Testes Unitários

Arquivo: `tests/unit/components/revisar-limpeza.test.tsx`  
Cobertura mínima: ≥ 80%

```
- renderiza galeria de fotos
- botão "Aprovar" presente e habilitado
- botão "Rejeitar" presente e habilitado
- clicar "Rejeitar" abre modal com campo de comentário
- submit de rejeição sem comentário não submete (botão disabled)
- submit de rejeição com comentário chama onRejeitar com o comentário
- clicar "Aprovar" chama onAprovar sem parâmetros adicionais
- histórico vazio: não exibe seção de histórico
- histórico com 1 ciclo: exibe data, decisão e comentário do ciclo anterior
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/11-revisar-limpeza.spec.ts`

```
DADO login como Supervisor com Ordem AGUARDANDO_APROVACAO
QUANDO acessar /supervisor/ordens/[id]
ENTÃO ver galeria de fotos e botões "Aprovar" e "Rejeitar"

DADO clicar em "Aprovar"
QUANDO confirmar
ENTÃO status da Ordem muda para APROVADA
  E ser redirecionado para /supervisor/dashboard
  E Ordem some da fila de aprovação

DADO clicar em "Rejeitar"
QUANDO modal abrir
ENTÃO campo de comentário visível e botão "Confirmar Rejeição" desabilitado

DADO digitar comentário e clicar "Confirmar Rejeição"
QUANDO ação executada
ENTÃO status da Ordem muda para REJEITADA
  E ser redirecionado para /supervisor/dashboard
  E Funcionário vê comentário em /funcionario/ordens/[id]

DADO Ordem que já foi rejeitada e reenviada
QUANDO ver a página de revisão
ENTÃO histórico exibe o ciclo anterior de rejeição

DADO login como Admin
QUANDO acessar /supervisor/ordens/[id]
ENTÃO também conseguir aprovar/rejeitar
```

## Critério de Conclusão (/goal)

```
Phase 11 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; RevisarLimpeza ≥ 80%
3. `npx playwright test tests/e2e/11-revisar-limpeza.spec.ts` verde
4. Rejeição sem comentário é bloqueada (client e server)
5. Aprovação cria registro de Aprovacao no mock-store
6. Funcionário consegue ver o comentário de rejeição em /funcionario/ordens/[id]
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/11-revisar-limpeza.spec.ts` verde
- [ ] POST `/api/ordens/[id]/aprovacao` salva Aprovacao no mock-store
- [ ] Comentário é obrigatório na rejeição (validado no Route Handler também)
- [ ] Admin pode aprovar/rejeitar (hierarquia ADMIN ⊃ SUPERVISOR)
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
