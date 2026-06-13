# SDD — Phase 06: Supervisor aloca Funcionário

## Comportamentos

```
DADO Ordem com status = CRIADA
QUANDO renderizar a página da Ordem
ENTÃO exibir seção "Alocar Funcionário" com dropdown

DADO dropdown de alocação
QUANDO carregar opções
ENTÃO GET /api/funcionarios?apenasAtivos=true&perfil=FUNCIONARIO
  E exibir apenas os retornados (excluindo ADMIN e SUPERVISOR)

DADO dropdown sem seleção
QUANDO clicar em "Alocar"
ENTÃO botão permanece desabilitado

DADO funcionário selecionado
QUANDO clicar em "Alocar"
ENTÃO PATCH /api/ordens/[id] com { funcionarioId, status: 'ALOCADA' }
  E exibir nome e avatar do funcionário na página
  E ocultar o dropdown, exibir botão "Reatribuir"

DADO Ordem com status ALOCADA
QUANDO renderizar a página
ENTÃO não exibir dropdown de alocação, exibir funcionário alocado + botão "Reatribuir"

DADO clicar em "Reatribuir"
QUANDO ação executada
ENTÃO exibir dropdown novamente com o funcionário atual pré-selecionado
```

## Contrato da API

```
PATCH /api/ordens/[id]
  request:  { funcionarioId: string, status: 'ALOCADA' }
  response: OrdemLimpeza atualizada
  erro:     404 { error: 'ordem não encontrada' }
           400 { error: 'funcionário não encontrado ou inativo' }
           400 { error: 'funcionário não tem perfil FUNCIONARIO' }

GET /api/funcionarios?apenasAtivos=true&perfil=FUNCIONARIO
  response: Funcionario[]  (apenas perfil FUNCIONARIO e ativo=true)
```

## Arquivos

```
src/components/ordens/AlocarFuncionario.tsx            (criar)
src/app/admin/ordens/[id]/page.tsx                     (modificar — incluir AlocarFuncionario)
src/app/supervisor/ordens/[id]/page.tsx                (criar — mesma estrutura do admin)
tests/unit/components/alocar-funcionario.test.tsx      (criar)
tests/e2e/06-alocar-funcionario.spec.ts                (criar)
```
