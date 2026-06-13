# SDD — Phase 08: Upload de Fotos

## Comportamentos

```
DADO Ordem com status != ALOCADA e != REJEITADA
QUANDO tentar acessar /funcionario/ordens/[id]/fotos
ENTÃO redirecionar para /funcionario/ordens/[id]

DADO Ordem com status = REJEITADA
QUANDO renderizar a tela de upload
ENTÃO exibir bloco de alerta com comentário da última Aprovacao com decisao = REJEITADA

DADO selecionar um arquivo de imagem
QUANDO FileReader terminar de ler
ENTÃO aplicar Canvas stamp e exibir preview com carimbo sobreposto

DADO preview com carimbo
QUANDO visualizar
ENTÃO carimbo contém: data/hora (MM/DD/YYYY HH:MM), nome do apartamento, nome do funcionário

DADO nenhuma foto na lista
QUANDO renderizar botão "Concluir Limpeza"
ENTÃO botão está disabled

DADO pelo menos uma foto na lista
QUANDO clicar em "Concluir Limpeza"
ENTÃO PATCH /api/ordens/[id] com { status: 'AGUARDANDO_APROVACAO', fotos: [...] }
  E redirecionar para /funcionario/ordens/[id]

DADO foto na lista
QUANDO clicar no botão de remover da foto
ENTÃO foto removida da lista; se era a última, botão "Concluir" volta a disabled
```

## Contrato da API

```
PATCH /api/ordens/[id]
  request:  {
    status: 'AGUARDANDO_APROVACAO',
    fotos: Array<{ dataCaptura: string, base64: string }>
  }
  response: OrdemLimpeza atualizada com FotoLimpeza[] salvas
  erro:     403 { error: 'status inválido para upload' }
           404 { error: 'ordem não encontrada' }

GET /api/ordens/[id]
  response: OrdemLimpeza & { fotos: FotoLimpeza[], ultimaAprovacao?: Aprovacao }
```

## Arquivos

```
src/app/funcionario/ordens/[id]/fotos/page.tsx         (criar)
src/components/fotos/UploadFotos.tsx                   (criar)
src/components/fotos/FotoPreview.tsx                   (criar — preview individual com botão remover)
src/lib/canvas-stamp.ts                                (criar — função stampImage)
tests/unit/components/upload-fotos.test.tsx            (criar)
tests/unit/lib/canvas-stamp.test.ts                    (criar)
tests/e2e/08-upload-fotos.spec.ts                      (criar)
```

### Lógica do carimbo (canvas-stamp.ts)

```typescript
export async function stampImage(
  file: File,
  apartamentoNome: string,
  funcionarioNome: string
): Promise<string> {
  // 1. Criar Image element e carregar o arquivo via FileReader
  // 2. Desenhar imagem no canvas
  // 3. Configurar fonte e cor do texto (branco com sombra preta)
  // 4. Desenhar texto no canto inferior:
  //    linha 1: new Date().toLocaleString('en-US')
  //    linha 2: apartamentoNome
  //    linha 3: funcionarioNome
  // 5. Retornar canvas.toDataURL('image/jpeg', 0.9)
}
```
