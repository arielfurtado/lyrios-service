---
phase: "08-upload-fotos"
title: "Upload de Fotos"
status: "pending"
depends_on: ["07-dashboard-funcionario"]
parallel_with: []
completed_at: null
---

# Phase 08 — Upload de Fotos

## Objetivo
Funcionário executa a limpeza e envia fotos com carimbo automático de data/hora e nome do apartamento gerado via Canvas API. Ao concluir, Ordem move para AGUARDANDO_APROVACAO.

## Entregas
- [ ] Rota `/funcionario/ordens/[id]/fotos`
- [ ] Acesso apenas a Ordens com status `ALOCADA` ou `REJEITADA`
- [ ] Input de upload (múltiplas imagens, aceita câmera no mobile)
- [ ] Preview de cada foto com carimbo sobreposto (Canvas API):
  - Data/hora da captura (formato: MM/DD/YYYY HH:MM)
  - Nome do apartamento
  - Nome do funcionário
- [ ] Lista de fotos adicionadas com botão de remover por foto
- [ ] Se REJEITADA: exibe comentário da rejeição anterior em destaque
- [ ] Botão "Concluir Limpeza": desabilitado sem fotos; ao clicar → status `AGUARDANDO_APROVACAO`
- [ ] Fotos em memória via FileReader (base64, sem upload real)

## Testes Unitários

Arquivo: `tests/unit/components/upload-fotos.test.tsx`  
Cobertura mínima: ≥ 80%

```
- renderiza input de upload de arquivo
- botão "Concluir Limpeza" desabilitado quando nenhuma foto adicionada
- botão "Concluir Limpeza" habilitado com ao menos uma foto
- ao selecionar arquivo, preview é adicionado à lista
- botão remover elimina a foto da lista
- ao remover a última foto, botão "Concluir" volta a ser desabilitado
- exibe comentário de rejeição quando Ordem tem status REJEITADA
- não exibe comentário de rejeição quando status é ALOCADA
```

Arquivo: `tests/unit/lib/canvas-stamp.test.ts`  
```
- stampImage retorna uma string base64 (data URL)
- string base64 retornada é diferente da imagem original (carimbo foi aplicado)
- função aceita File e retorna Promise<string>
```

## Testes E2E (Playwright)

Arquivo: `tests/e2e/08-upload-fotos.spec.ts`

```
DADO login como Funcionário com Ordem ALOCADA
QUANDO acessar /funcionario/ordens/[id]/fotos
ENTÃO ver área de upload e botão "Concluir" desabilitado

DADO fazer upload de uma imagem
QUANDO o preview aparecer
ENTÃO imagem exibida com carimbo de data/hora visível

DADO ao menos uma foto adicionada
QUANDO clicar em "Concluir Limpeza"
ENTÃO status da Ordem muda para AGUARDANDO_APROVACAO
  E ser redirecionado para /funcionario/ordens/[id]

DADO Ordem com status REJEITADA
QUANDO acessar a tela de upload
ENTÃO ver comentário de rejeição em destaque antes da área de upload

DADO Ordem com status APROVADA
QUANDO tentar acessar /funcionario/ordens/[id]/fotos
ENTÃO ser redirecionado para /funcionario/ordens/[id] (acesso negado)
```

## Critério de Conclusão (/goal)

```
Phase 08 completa quando:
1. `npm run build` sem erros
2. `npm test -- --coverage` passa; UploadFotos e canvas-stamp ≥ 80%
3. `npx playwright test tests/e2e/08-upload-fotos.spec.ts` verde
4. Carimbo visível no preview (Canvas API aplicando texto sobre a imagem)
5. Status muda para AGUARDANDO_APROVACAO ao concluir
6. Ordem com status APROVADA ou CRIADA bloqueia acesso à tela de upload
```

## Checklist de Saída
- [ ] `npm run build` sem erros
- [ ] `npm test -- --coverage` verde ≥ 80%
- [ ] `npx playwright test tests/e2e/08-upload-fotos.spec.ts` verde
- [ ] Canvas API aplica carimbo com data/hora, apartamento e funcionário
- [ ] PATCH `/api/ordens/[id]` aceita `{ status: 'AGUARDANDO_APROVACAO', fotos: FotoLimpeza[] }`
- [ ] Acesso à rota bloqueado para status != ALOCADA e != REJEITADA
- [ ] Atualizar `phases/README.md` tabela de status
- [ ] Atualizar frontmatter: `status: "completed"`, `completed_at`
