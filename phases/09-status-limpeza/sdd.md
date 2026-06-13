# SDD — Phase 09: Status da Limpeza

## Comportamentos

```
DADO Ordem com status = ALOCADA
QUANDO renderizar /funcionario/ordens/[id]
ENTÃO exibir botão "Iniciar Limpeza" que navega para .../fotos
  E não exibir galeria de fotos

DADO Ordem com status = AGUARDANDO_APROVACAO
QUANDO renderizar
ENTÃO exibir galeria de fotos enviadas
  E exibir mensagem "Aguardando revisão do supervisor"
  E não exibir botão "Corrigir"

DADO Ordem com status = APROVADA
QUANDO renderizar
ENTÃO exibir data/hora da aprovação formatada (MM/DD/YYYY HH:MM)
  E exibir nome do supervisor que aprovou
  E exibir galeria de fotos

DADO Ordem com status = REJEITADA
QUANDO renderizar
ENTÃO exibir bloco de alerta com comentário da última rejeição
  E exibir botão "Corrigir e Reenviar" → navega para .../fotos
  E exibir galeria de fotos anteriores

DADO galeria com múltiplas fotos
QUANDO clicar em uma miniatura
ENTÃO abrir lightbox/dialog com a foto em tamanho maior
  E permitir navegar entre fotos com setas
```

## Contrato da API

```
GET /api/ordens/[id]
  response: {
    ordem: OrdemLimpeza,
    apartamento: Apartamento,
    funcionario?: Funcionario,
    fotos: FotoLimpeza[],
    ultimaAprovacao?: Aprovacao & { supervisor: Funcionario }
  }
  erro: 404 { error: 'não encontrada' }
       403 { error: 'acesso negado' }  // se funcionarioId != sessão
```

## Arquivos

```
src/app/funcionario/ordens/[id]/page.tsx               (criar)
src/components/ordens/StatusLimpeza.tsx                (criar)
src/components/fotos/GaleriaFotos.tsx                  (criar — grid + lightbox)
src/components/fotos/Lightbox.tsx                      (criar — visualizador em tela cheia)
tests/unit/components/status-limpeza.test.tsx          (criar)
tests/e2e/09-status-limpeza.spec.ts                    (criar)
```
