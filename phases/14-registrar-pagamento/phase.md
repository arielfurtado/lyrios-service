---
phase: "14-registrar-pagamento"
title: "Registrar / Cancelar Pagamento"
status: "pending"
depends_on: ["13-lista-a-pagar"]
parallel_with: []
completed_at: null
---

# Phase 14 — Registrar / Cancelar Pagamento

## Objetivo
Admin registra o pagamento de uma limpeza aprovada. Dados bancários do funcionário ficam visíveis para facilitar a transferência. Pagamentos podem ser cancelados, devolvendo a Ordem para a Lista A Pagar.

## Entregas
- [ ] Modal de pagamento aberto a partir da Lista A Pagar
- [ ] Dados somente leitura: funcionário, apartamento, valor base
- [ ] Dados bancários do funcionário visíveis (EUA): bank name, routing number, account number, account type
- [ ] Campo `valorExtra` (numérico, ≥ 0, opcional)
- [ ] Campo `observacao` (obrigatório se valorExtra > 0)
- [ ] Total calculado em tempo real: base + extra
- [ ] Botão "Confirmar Pagamento" → cria Pagamento
- [ ] No histórico: botão "Cancelar Pagamento" → modal de confirmação com motivo (opcional)
- [ ] Cancelamento desfaz o pagamento → Ordem volta para Lista A Pagar

## Testes Unitários

Arquivo: `tests/unit/components/modal-pagamento.test.tsx`  
Cobertura mínima: ≥ 80%

```
- exibe nome do funcionário, apartamento e valor base
- exibe dados bancários do funcionário (routing/account visíveis completos — sem máscara aqui)
- campo valorExtra aceita apenas números ≥ 0
- valorExtra negativo mostra erro de validação
- com valorExtra preenchido, observacao torna-se obrigatória
- com valorExtra = 0 (ou vazio), observacao é opcional
- total atualiza em tempo real ao digitar no valorExtra
- botão "Confirmar" desabilitado se observacao obrigatória não preenchida
- submit chama onPagar com { valorBase, valorExtra, observacao }
```

Arquivo: `tests/unit/components/modal-cancelar-pagamento.test.tsx`
```
- exibe resumo do pagamento a cancelar
- campo motivo é opcional (submit habilitado sem preenchê-lo)
- clicar "Cancelar Pagamento" chama onCancelar com { motivo? }
- clicar "Voltar" fecha o modal sem executar ação
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/14-registrar-pagamento.spec.ts`

```
DADO Admin na Lista A Pagar
QUANDO clicar em "Pagar" em uma Ordem
ENTÃO modal abre com dados do funcionário e apartamento

DADO modal aberto
QUANDO visualizar dados bancários
ENTÃO routing number e account number visíveis completos

DADO preencher valorExtra = 50 sem observacao
QUANDO tentar submeter
ENTÃO botão "Confirmar" desabilitado com mensagem de validação

DADO preencher valorExtra = 50 e observacao = "Lavanderia"
QUANDO clicar "Confirmar Pagamento"
ENTÃO Pagamento criado com total = valorBase + 50
  E Ordem some da Lista A Pagar
  E Pagamento aparece no Histórico

DADO pagamento no histórico
QUANDO clicar "Cancelar Pagamento"
ENTÃO modal de confirmação abre

DADO confirmar cancelamento
QUANDO ação executada
ENTÃO Pagamento marcado como cancelado
  E Ordem reaparece na Lista A Pagar
```

## Critério de Conclusão (/goal)

```
Phase 14 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; ModalPagamento e ModalCancelarPagamento ≥ 80%
3. `npx playwright test tests/e2e/14-registrar-pagamento.spec.ts` verde
4. observacao obrigatória quando valorExtra > 0 (validado client e server)
5. Cancelamento marca Pagamento.cancelado = true e Ordem reaparece na lista
6. Dados bancários visíveis completos no modal (sem máscara — contexto de uso é para copiar e transferir)
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/14-registrar-pagamento.spec.ts` verde
- [ ] POST `/api/pagamentos` valida observacao quando valorExtra > 0
- [ ] DELETE/PATCH `/api/pagamentos/[id]` seta `cancelado: true` (não apaga o registro)
- [ ] Routing/account sem máscara no modal de pagamento (diferente da página do funcionário)
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
