# PHASES.md — Fases de Desenvolvimento Frontend

**Abordagem:** Frontend-first com Next.js Route Handlers como backend mock.  
**Testes:** Vitest + Testing Library (componente) + Playwright (E2E).  
**UI:** shadcn/ui + Tailwind CSS, mobile-first.  
**Auth mockada:** Seletor de perfil no login (sem senha).  
**Granularidade:** Uma tela = uma fase entregável e testável.

---

## Fluxo Principal (referência)

```
Admin cria Ordem (apartamento + data/hora)
  ↓
Supervisor aloca Funcionário
  ↓
Funcionário faz upload das fotos
  ↓
Supervisor aprova ou rejeita (com comentário)
  ↓  (se rejeitado → Funcionário corrige e reenvia → volta para aprovação)
Admin registra pagamento
  ↓  (Admin pode cancelar pagamento → Ordem volta para Lista A Pagar)
Pago ✓
```

---

## Fase 0 — Setup do Projeto

**Objetivo:** Ambiente pronto, estrutura definida, primeiro teste verde.

### Entregas
- [ ] `npx create-next-app` com TypeScript, App Router, Tailwind
- [ ] Instalar e configurar shadcn/ui
- [ ] Instalar e configurar Vitest + @testing-library/react
- [ ] Instalar e configurar Playwright
- [ ] Estrutura de pastas:
  ```
  src/
  ├── app/              # páginas Next.js (App Router)
  ├── components/       # componentes reutilizáveis
  ├── lib/
  │   ├── mock-data/    # dados mockados em TypeScript
  │   ├── mock-store.ts # store em memória (Map) compartilhado pelos Route Handlers
  │   └── types.ts      # tipos do domínio
  └── app/api/          # Route Handlers (backend mock)
  tests/
  ├── unit/             # testes Vitest
  └── e2e/              # testes Playwright
  ```
- [ ] Definir tipos TypeScript do domínio:
  - `Apartamento`, `Funcionario`, `OrdemLimpeza`, `FotoLimpeza`, `Aprovacao`, `Pagamento`
  - `StatusOrdem: 'CRIADA' | 'ALOCADA' | 'AGUARDANDO_APROVACAO' | 'APROVADA' | 'REJEITADA'`
  - `Perfil: 'ADMIN' | 'SUPERVISOR' | 'FUNCIONARIO'`
  - `ContaBancaria: { bankName, routingNumber, accountNumber, accountType }`
- [ ] Mock data inicial: 3 apartamentos, 4 funcionários (1 admin, 1 supervisor, 2 funcionários), 6 ordens em estados variados
- [ ] Teste de fumaça: `npm test` passa, `npx playwright test` passa

### Critério de Conclusão
```bash
npm run build   # sem erros TypeScript
npm test        # verde
npx playwright test  # verde
```

---

## Fase 1 — Tela de Login

**Perfil:** Todos  
**Rota:** `/login`

### Entregas
- [ ] Página `/login` com nome/logo do sistema
- [ ] Dropdown "Entrar como" com opções: Admin, Supervisor, Funcionário
- [ ] Botão "Entrar" — salva perfil em cookie e redireciona para o dashboard do perfil
- [ ] Route Handler `POST /api/auth/mock-login` — recebe `{ perfil }`, retorna sessão mock
- [ ] Middleware Next.js: rota protegida → redireciona para `/login` se não autenticado
- [ ] Logout: botão no header limpa sessão e volta para `/login`
- [ ] Redirecionamento por perfil:
  - ADMIN → `/admin/dashboard`
  - SUPERVISOR → `/supervisor/dashboard`
  - FUNCIONARIO → `/funcionario/dashboard`

### Testes
- **Componente:** dropdown renderiza 3 opções; botão desabilitado sem seleção
- **E2E:** selecionar Admin → clicar Entrar → estar em `/admin/dashboard`
- **E2E:** acessar rota protegida sem login → redirecionar para `/login`
- **E2E:** cada perfil redireciona para seu dashboard correto

---

## Fase 2 — CRUD de Apartamentos

**Perfil:** ADMIN  
**Rota:** `/admin/apartamentos`

### Entregas
- [ ] Tabela: código, nome, endereço, valor base, status (Ativo/Inativo)
- [ ] Busca por nome ou código
- [ ] Botão "Novo Apartamento" → formulário (modal)
- [ ] Formulário: código, nome, endereço, valor_limpeza_base (numérico, USD), toggle Ativo
- [ ] Editar apartamento existente (pré-preenchido)
- [ ] Desativar/Ativar: toggle de status — apartamentos inativos não aparecem na criação de Ordens
- [ ] Route Handlers: `GET /api/apartamentos`, `POST /api/apartamentos`, `PATCH /api/apartamentos/[id]`

### Testes
- **Componente:** formulário bloqueia submit sem campos obrigatórios; valor base negativo inválido
- **Componente:** busca filtra a lista em tempo real
- **E2E:** criar apartamento → aparece na lista; desativar → não aparece no dropdown de nova Ordem

---

## Fase 3 — CRUD de Funcionários

**Perfil:** ADMIN  
**Rota:** `/admin/funcionarios`

### Entregas
- [ ] Tabela: foto/avatar, nome, email, perfil, telefone
- [ ] Busca por nome ou email
- [ ] Botão "Novo Funcionário" → formulário
- [ ] Formulário — bloco de dados pessoais:
  - Nome, email, telefone, perfil (ADMIN/SUPERVISOR/FUNCIONARIO)
  - Upload de foto/avatar (preview local com FileReader, sem upload real)
  - Documento (campo de texto genérico, label "Document")
- [ ] Formulário — bloco de dados bancários (EUA):
  - Bank Name, Routing Number, Account Number, Account Type (Checking/Savings)
- [ ] Editar funcionário
- [ ] Desativar funcionário (sem deleção)
- [ ] Route Handlers: `GET /api/funcionarios`, `POST /api/funcionarios`, `PATCH /api/funcionarios/[id]`

### Testes
- **Componente:** email duplicado no mock mostra erro; perfil obrigatório
- **Componente:** Account Type renderiza como select (Checking/Savings)
- **E2E:** criar funcionário → aparece na lista e no seletor de login

---

## Fase 4 — Página do Funcionário (visão Admin/Supervisor)

**Perfil:** ADMIN, SUPERVISOR  
**Rota:** `/admin/funcionarios/[id]` e `/supervisor/funcionarios/[id]`

### Entregas
- [ ] Foto/avatar em destaque, nome, perfil badge
- [ ] Seção "Contato": email, telefone
- [ ] Seção "Documento": exibe valor do campo genérico
- [ ] Seção "Dados Bancários": bank name, routing number (mascarado), account number (mascarado), account type
- [ ] Seção "Histórico de Limpezas": últimas 10 Ordens do funcionário com status e data
- [ ] Botão "Editar" (só Admin) → volta para formulário da Fase 3
- [ ] Route Handler: `GET /api/funcionarios/[id]` com ordens relacionadas

### Testes
- **Componente:** routing/account number mascarados (mostrar só últimos 4 dígitos)
- **Componente:** Supervisor não vê botão "Editar"
- **E2E:** Admin acessa página → vê dados bancários completos; clicar Editar → vai para formulário

---

## Fase 5 — Admin cria Ordem de Limpeza

**Perfil:** ADMIN  
**Rota:** `/admin/ordens/nova`

### Entregas
- [ ] Formulário:
  - Dropdown "Apartamento" (só ativos)
  - Date + Time picker para data/hora agendada
  - Campo "Observações" (texto livre, opcional)
- [ ] Validação: data/hora no passado inválida; apartamento obrigatório
- [ ] Submit cria Ordem com status `CRIADA` (sem funcionário)
- [ ] Redirecionamento para a página da Ordem após criação
- [ ] Route Handler: `POST /api/ordens`

### Testes
- **Componente:** data passada mostra erro; submit sem apartamento bloqueado
- **E2E:** Admin cria ordem → aparece no dashboard com status CRIADA e sem funcionário

---

## Fase 6 — Supervisor aloca Funcionário

**Perfil:** SUPERVISOR (e ADMIN)  
**Rota:** `/supervisor/ordens/[id]` (seção de alocação)

### Entregas
- [ ] Exibe Ordem com status CRIADA: apartamento, data/hora, observações
- [ ] Dropdown de Funcionários ativos com perfil FUNCIONARIO
- [ ] Botão "Alocar" → muda status para `ALOCADA`, salva funcionario_id
- [ ] Após alocar: exibe nome do funcionário alocado e permite reatribuição
- [ ] Route Handler: `PATCH /api/ordens/[id]` (campo `funcionarioId` e status `ALOCADA`)

### Testes
- **Componente:** dropdown só mostra perfil FUNCIONARIO; submit sem seleção bloqueado
- **E2E:** Supervisor aloca funcionário → status muda para ALOCADA → Funcionário vê a ordem no dashboard

---

## Fase 7 — Dashboard do Funcionário

**Perfil:** FUNCIONARIO  
**Rota:** `/funcionario/dashboard`

### Entregas
- [ ] Header com nome e foto do funcionário logado
- [ ] Seção "Minhas Limpezas": Ordens com status ALOCADA (aguardando execução)
- [ ] Seção "Aguardando Revisão": Ordens com status AGUARDANDO_APROVACAO
- [ ] Seção "Histórico": últimas 10 Ordens concluídas (APROVADA ou REJEITADA)
- [ ] Badge de status colorido em cada Ordem
- [ ] Link "Ver detalhes / Abrir limpeza" por Ordem
- [ ] Route Handler: `GET /api/ordens?funcionarioId=X`

### Testes
- **Componente:** Ordens aparecem nas seções corretas por status; estado vazio renderiza mensagem
- **E2E:** login como Funcionário → ver ordens alocadas do mock data

---

## Fase 8 — Upload de Fotos (Funcionário executa limpeza)

**Perfil:** FUNCIONARIO  
**Rota:** `/funcionario/ordens/[id]/fotos`

### Entregas
- [ ] Acesso apenas a Ordens com status `ALOCADA` ou `REJEITADA` (para reenvio)
- [ ] Componente de upload: aceita múltiplas imagens (câmera/galeria no mobile)
- [ ] Preview de cada foto com carimbo sobreposto (Canvas API):
  - Data/hora da captura
  - Nome do Apartamento
  - Nome do Funcionário
- [ ] Lista de fotos adicionadas com opção de remover antes de enviar
- [ ] Botão "Concluir Limpeza" — muda status para `AGUARDANDO_APROVACAO`
- [ ] Fotos ficam em memória via FileReader (sem upload real no mock)
- [ ] Se REJEITADA: exibe comentário da rejeição anterior em destaque
- [ ] Route Handler: `PATCH /api/ordens/[id]` (status + fotos em base64)

### Testes
- **Componente:** sem fotos → botão "Concluir" desabilitado; remover foto atualiza preview
- **Componente:** carimbo visível no canvas após selecionar imagem
- **E2E:** Funcionário faz upload → conclui → status muda para AGUARDANDO_APROVACAO

---

## Fase 9 — Status da Limpeza (visão do Funcionário)

**Perfil:** FUNCIONARIO  
**Rota:** `/funcionario/ordens/[id]`

### Entregas
- [ ] Cabeçalho: apartamento, data agendada, status atual
- [ ] Galeria de fotos enviadas
- [ ] **Se REJEITADA:** comentário do Supervisor em destaque + botão "Corrigir e Reenviar" → Fase 8
- [ ] **Se APROVADA:** data/hora da aprovação e nome do Supervisor
- [ ] **Se AGUARDANDO_APROVACAO:** mensagem de aguardo, fotos enviadas visíveis
- [ ] **Se ALOCADA:** botão "Iniciar Limpeza" → Fase 8
- [ ] Route Handler: `GET /api/ordens/[id]` com fotos e aprovação

### Testes
- **Componente:** cada status renderiza o bloco correto
- **E2E:** ordem rejeitada → clicar "Corrigir" → ir para tela de upload

---

## Fase 10 — Dashboard do Supervisor

**Perfil:** SUPERVISOR  
**Rota:** `/supervisor/dashboard`

### Entregas
- [ ] Card "Fila de Aprovação" — Ordens em `AGUARDANDO_APROVACAO`:
  - Apartamento, Funcionário, data da limpeza, miniatura da primeira foto, botão "Revisar"
- [ ] Card "Para Alocar" — Ordens em `CRIADA` sem funcionário: botão "Alocar"
- [ ] Contador de pendências em cada card
- [ ] Estado vazio: mensagem contextual por card
- [ ] Route Handlers: `GET /api/ordens?status=AGUARDANDO_APROVACAO` e `GET /api/ordens?status=CRIADA`

### Testes
- **Componente:** cards mostram contagens corretas; estado vazio renderiza mensagem
- **E2E:** login como Supervisor → ver ordens do mock nas seções corretas

---

## Fase 11 — Revisar Limpeza (Aprovação)

**Perfil:** SUPERVISOR (e ADMIN)  
**Rota:** `/supervisor/ordens/[id]`

### Entregas
- [ ] Cabeçalho: apartamento, funcionário, data agendada
- [ ] Galeria de fotos em tela cheia (navegação por swipe/clique)
- [ ] Histórico de ciclos de rejeição anteriores (se houver)
- [ ] Botão "Aprovar" → status `APROVADA` → volta para dashboard
- [ ] Botão "Rejeitar" → modal com campo de comentário (obrigatório) → status `REJEITADA`
- [ ] Route Handler: `POST /api/ordens/[id]/aprovacao`

### Testes
- **Componente:** rejeitar sem comentário não submete; aprovação navega de volta
- **E2E:** Supervisor rejeita → Funcionário vê comentário na tela de status

---

## Fase 12 — Dashboard do Admin

**Perfil:** ADMIN  
**Rota:** `/admin/dashboard`

### Entregas
- [ ] Card "Apartamentos Ativos" (total)
- [ ] Card "Limpezas Hoje" (Ordens com data = hoje, qualquer status)
- [ ] Card "A Alocar" (Ordens com status CRIADA)
- [ ] Card "Aguardando Aprovação" (Ordens com status AGUARDANDO_APROVACAO)
- [ ] Card "A Pagar" (Ordens APROVADAS sem pagamento ativo)
- [ ] Card "Pagas este Mês" (soma dos pagamentos do mês corrente, em USD)
- [ ] Seção "Próximas Limpezas": tabela de Ordens não concluídas ordenadas por data
- [ ] Links rápidos para: Nova Ordem, A Pagar, Aprovações Pendentes
- [ ] Route Handlers com agregações para cada card

### Testes
- **Componente:** cards renderizam valores corretos com mock data
- **E2E:** login como Admin → ver números consistentes com mock data

---

## Fase 13 — Lista A Pagar

**Perfil:** ADMIN  
**Rota:** `/admin/a-pagar`

### Entregas
- [ ] Tabela de Ordens APROVADAS sem pagamento ativo:
  - Funcionário (nome + avatar), Apartamento, data da limpeza, valor base, data de aprovação
- [ ] Ordenação: mais antigas primeiro (maior urgência)
- [ ] Total a pagar no topo (soma dos valores base)
- [ ] Botão "Pagar" por linha → Fase 14
- [ ] Route Handler: `GET /api/ordens?status=APROVADA&semPagamento=true`

### Testes
- **Componente:** lista só mostra aprovadas sem pagamento ativo; total calcula correto
- **E2E:** pagar uma ordem → some da lista

---

## Fase 14 — Registrar Pagamento

**Perfil:** ADMIN  
**Rota:** Modal sobre a Fase 13

### Entregas
- [ ] Modal com:
  - Nome do Funcionário, Apartamento (somente leitura)
  - **Dados bancários do funcionário** visíveis: bank name, routing number, account number, account type
  - Valor base (somente leitura, em USD)
  - Campo `valor_extra` (numérico, ≥ 0, opcional)
  - Campo `observacao` (obrigatório se valor_extra > 0)
  - Total calculado em tempo real: base + extra
- [ ] Botão "Confirmar Pagamento" → cria Pagamento com status `PAGO`
- [ ] Botão "Cancelar Pagamento" (para pagamentos já existentes) → modal de confirmação com campo "Motivo" (opcional) → cancela pagamento → Ordem volta para Lista A Pagar
- [ ] Route Handlers: `POST /api/pagamentos`, `DELETE /api/pagamentos/[id]`

### Testes
- **Componente:** valor_extra negativo inválido; observação obrigatória com extra > 0; total atualiza ao digitar
- **Componente:** cancelar pagamento exibe modal de confirmação antes de executar
- **E2E:** Admin registra pagamento → some da Lista A Pagar; Admin cancela pagamento → Ordem reaparece na Lista A Pagar

---

## Fase 15 — Histórico de Pagamentos

**Perfil:** ADMIN  
**Rota:** `/admin/historico`

### Entregas
- [ ] Tabela de Pagamentos:
  - Funcionário, Apartamento, valor base, valor extra, total (USD), data, status (PAGO / CANCELADO), Admin que registrou
- [ ] Filtros:
  - Por Funcionário (dropdown)
  - Por período: Diário, Semanal, Quinzenal, Mensal, Custom (date range picker)
- [ ] Total do período filtrado
- [ ] Pagamentos cancelados aparecem com visual diferenciado (riscado ou badge)
- [ ] Botão "Exportar CSV" — gera download do filtro atual via `Blob + URL.createObjectURL` (sem biblioteca)
- [ ] Route Handler: `GET /api/pagamentos` com parâmetros de filtro

### Testes
- **Componente:** filtro por funcionário reduz a lista; total recalcula; CSV tem colunas corretas
- **Componente:** filtro "Quinzenal" cobre os últimos 15 dias a partir de hoje
- **E2E:** filtrar + exportar CSV → arquivo baixado tem nome descritivo e dados filtrados

---

## Resumo das Fases

| Fase | Tela | Perfil | Depende de |
|------|------|--------|-----------|
| 0 | Setup | — | — |
| 1 | Login | Todos | 0 |
| 2 | CRUD Apartamentos | ADMIN | 1 |
| 3 | CRUD Funcionários | ADMIN | 1 |
| 4 | Página do Funcionário | ADMIN, SUPERVISOR | 3 |
| 5 | Admin cria Ordem | ADMIN | 2 |
| 6 | Supervisor aloca Funcionário | SUPERVISOR, ADMIN | 3, 5 |
| 7 | Dashboard Funcionário | FUNCIONARIO | 1, 6 |
| 8 | Upload de Fotos | FUNCIONARIO | 7 |
| 9 | Status da Limpeza | FUNCIONARIO | 8 |
| 10 | Dashboard Supervisor | SUPERVISOR | 1, 5 |
| 11 | Revisar Limpeza (Aprovação) | SUPERVISOR, ADMIN | 8, 10 |
| 12 | Dashboard Admin | ADMIN | 2, 5, 11 |
| 13 | Lista A Pagar | ADMIN | 11 |
| 14 | Registrar / Cancelar Pagamento | ADMIN | 13 |
| 15 | Histórico de Pagamentos | ADMIN | 14 |

**Ordem de implementação recomendada:**  
`0 → 1 → 2 → 3 → 5 → 6 → 4 → 8 → 9 → 7 → 11 → 10 → 13 → 14 → 12 → 15`

> **Motivo:** Base de dados (apartamentos + funcionários) → fluxo de criação e alocação de ordens → execução pelo funcionário → aprovação → pagamento → dashboards agregados.

---

## Fora do escopo do MVP (futuro)

- Aprovação parcial por cômodo
- Rejeição de foto individual (sem rejeitar a Ordem toda)
- Funcionário se autoatribuir a uma Ordem aberta
- Notas privadas do Supervisor sobre Funcionários
- Integração automática com bancos (pagamento via ACH/wire)
- Web Push Notifications (MVP usa apenas email — Fase 2 original)
- Múltiplos funcionários por Ordem
