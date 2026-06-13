# SDD — Phase 14: Registrar / Cancelar Pagamento

## Comportamentos

```
DADO modal de pagamento aberto
QUANDO renderizar dados bancários
ENTÃO exibir routing number e account number COMPLETOS (sem máscara)
  — contexto: Admin precisa copiar para fazer a transferência

DADO campo valorExtra vazio ou = 0
QUANDO renderizar campo observacao
ENTÃO observacao é opcional (sem asterisco de obrigatório)

DADO campo valorExtra = 50 (> 0)
QUANDO campo perde foco
ENTÃO campo observacao torna-se obrigatório e exibe asterisco

DADO valorExtra = 50, observacao vazia
QUANDO tentar clicar "Confirmar Pagamento"
ENTÃO botão está disabled; mensagem "Observação obrigatória quando há valor extra"

DADO formulário válido submetido
QUANDO POST /api/pagamentos responder com sucesso
ENTÃO fechar modal
  E Ordem some da lista A Pagar
  E Pagamento aparece na lista de histórico

DADO pagamento existente
QUANDO Admin clicar "Cancelar Pagamento"
ENTÃO abrir modal de confirmação com campo "Motivo" (opcional)

DADO confirmar cancelamento (motivo opcional)
QUANDO PATCH /api/pagamentos/[id] executado
ENTÃO Pagamento.cancelado = true, Pagamento.motivoCancelamento salvo
  E Ordem volta para Lista A Pagar (pois não tem mais pagamento ativo)
```

## Contrato da API

```
POST /api/pagamentos
  request:  {
    ordemId: string,
    valorBase: number,
    valorExtra: number,
    observacao?: string
  }
  response: Pagamento { id, ordemId, funcionarioId, valorBase, valorExtra, observacao, pagoEm, pagoPorid, cancelado: false }
  erro:     400 { error: 'observação obrigatória quando valorExtra > 0' }
           400 { error: 'ordem não está aprovada' }
           400 { error: 'ordem já possui pagamento ativo' }

PATCH /api/pagamentos/[id]/cancelar
  request:  { motivoCancelamento?: string }
  response: Pagamento { ...existente, cancelado: true, motivoCancelamento }
  erro:     404 { error: 'pagamento não encontrado' }
           400 { error: 'pagamento já foi cancelado' }
```

## Arquivos

```
src/components/pagamentos/ModalPagamento.tsx           (criar)
src/components/pagamentos/ModalCancelarPagamento.tsx   (criar)
src/app/admin/a-pagar/page.tsx                         (modificar — integrar ModalPagamento)
src/app/api/pagamentos/route.ts                        (criar — POST)
src/app/api/pagamentos/[id]/cancelar/route.ts          (criar — PATCH)
tests/unit/components/modal-pagamento.test.tsx         (criar)
tests/unit/components/modal-cancelar-pagamento.test.tsx (criar)
tests/e2e/14-registrar-pagamento.spec.ts               (criar)
```
