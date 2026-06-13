
PLANO.md

Página
1
/
1
100%
# Plano de Desenvolvimento — Plataforma de Gestão de Limpeza Airbnb

## Contexto do Negócio

Empresa de limpeza de apartamentos Airbnb com:
- **6 funcionários** de limpeza
- **~40 apartamentos** ativos
- Processo atual: WhatsApp + Excel + app externo para timestamp em fotos
- Dor principal: processo manual, fragmentado, sem rastreabilidade

---

## Papéis (Perfis de Usuário)

| Perfil | Acesso |
|--------|--------|
| **Admin** | Acesso completo: CRUD apartamentos, funcionários, pagamentos, relatórios |
| **Supervisor** | Dashboard de aprovação, visualização de fotos, aprovação/rejeição de limpezas |
| **Funcionário** | Solicitar limpeza, upload de fotos, histórico pessoal |

---

## Fluxo Principal do Sistema

```
1. Funcionário detecta demanda (via Airbnb/empresa cliente)
   ↓
2. Funcionário abre o app e solicita atribuição: "Quero limpar Apt X no dia Y"
   ↓
3. Admin confirma/atribui a limpeza
   ↓
4. Funcionário realiza a limpeza e faz upload das fotos
   → Sistema carimbа data/hora automaticamente na imagem
   ↓
5. Supervisor recebe notificação por email
   ↓
6. Supervisor acessa dashboard, vê as fotos e decide:
   - Aprovar remotamente (fotos OK)
   - Rejeitar com comentário (funcionário deve corrigir)
   - Ir presencialmente se tiver dúvida
   ↓
7. Após aprovação, admin vê funcionário na lista "A Pagar"
   ↓
8. Admin registra pagamento (valor fixo do apt + eventual extra)
   ↓
9. Pagamento vai para o histórico (exportável em Excel/CSV)
```

---

## Stack Recomendado

| Camada | Tecnologia | Justificativa |
|--------|-----------|---------------|
| **Frontend** | Next.js 14 (App Router) | PWA mobile-first, funciona no browser do celular sem app nativo |
| **Backend / DB** | Supabase | Auth pronto, Postgres, Storage para fotos, Realtime |
| **Storage de Fotos** | Supabase Storage (ou Cloudflare R2) | Barato para volume pequeno (3-10 fotos/limpeza) |
| **Timestamp em Imagem** | Canvas API (client-side) ou Sharp (server-side) | Carimba data/hora antes do upload, sem app externo |
| **Email (notificações)** | Resend ou SendGrid | Simples, confiável, gratuito para volume baixo |
| **Deploy** | Vercel (Next.js) + Supabase cloud | Zero infra para gerenciar |
| **Exportação Excel** | SheetJS (xlsx) | Gera .xlsx no browser sem backend |

---

## Fases de Entrega

---

### MVP — Base Funcional (6-8 semanas)

**Objetivo:** Eliminar o WhatsApp e o app externo de timestamp. Sistema funcionando para o fluxo core.

**Entregas:**
- [ ] Autenticação (login/logout) com 3 perfis: Admin, Supervisor, Funcionário
- [ ] CRUD de Apartamentos (código, nome, endereço, valor de limpeza padrão)
- [ ] CRUD de Funcionários
- [ ] Funcionário solicita limpeza (escolhe ap + data) → Admin aprova
- [ ] Upload de fotos com **timestamp automático** carimbado na imagem (data/hora/nome do ap)
- [ ] Notificação por email para o Supervisor ao concluir limpeza
- [ ] Supervisor aprova ou rejeita com comentário
- [ ] Admin vê lista "Funcionários a Pagar" (limpezas aprovadas, aguardando pagamento)
- [ ] Admin registra pagamento (valor base + extra opcional com campo de observação)
- [ ] Histórico simples de pagamentos

**O que NÃO entra no MVP:**
- Dashboard com gráficos
- Exportação Excel
- Push notification (apenas email)
- Relatórios avançados

---

### Fase 1 — Dashboard e Relatórios (4-6 semanas após MVP)

**Objetivo:** Eliminar o Excel completamente.

**Entregas:**
- [ ] Dashboard Admin com cards: apartamentos ativos, limpezas do dia, a pagar, pagas no mês
- [ ] Visão de calendário: quais apartamentos têm limpeza agendada por dia
- [ ] Exportação de histórico de pagamentos em Excel/CSV (filtro por período, funcionário, ap)
- [ ] Histórico de limpezas por apartamento (quem limpou, quando, fotos, quem aprovou)
- [ ] Dashboard Supervisor melhorado: fila de aprovação com visualização inline das fotos

---

### Fase 2 — Experiência do Funcionário e Notificações Avançadas (3-4 semanas)

**Objetivo:** Tornar o app o canal principal de comunicação da operação.

**Entregas:**
- [ ] PWA instalável no celular (ícone na tela inicial, funciona offline para visualizar histórico)
- [ ] Web Push Notifications (além do email): supervisor e admin recebem push no browser/celular
- [ ] Funcionário recebe notificação quando limpeza for aprovada ou rejeitada
- [ ] Galeria de fotos por limpeza com visualizador em tela cheia
- [ ] Múltiplos funcionários por limpeza (quando dois funcionários limpam juntos)
- [ ] Campo de "extras" configurável por apartamento (ex: passar roupa = +R$20)

---

### Fase 3 — Automação e Integrações (6-8 semanas)

**Objetivo:** Reduzir trabalho manual do admin ao máximo.

**Entregas:**
- [ ] Integração com API do Airbnb ou iCal: importa reservas automaticamente e cria ordens de limpeza sugeridas
- [ ] Notificação automática ao funcionário quando uma nova demanda aparece (ex: "Ap 204 tem checkout amanhã")
- [ ] Relatórios avançados: ranking de funcionários, custo por apartamento, média de limpezas/mês
- [ ] Histórico de fotos comparativo: antes/depois entre limpezas

---

### Fase 4 — Financeiro Avançado (Futuro)

**Objetivo:** Aproximar o sistema de um ERP simples para a operação.

**Entregas:**
- [ ] Integração Pix via banco ou pagar.me: admin clica "pagar" e o Pix é enviado automaticamente
- [ ] Comprovante de pagamento gerado e enviado ao funcionário por email
- [ ] Controle de adiantamentos e descontos
- [ ] Relatório fiscal mensal (para contador)

---

## Modelo de Dados (simplificado)

```
Apartamento
  - id, codigo, nome, endereco
  - valor_limpeza_base (decimal)
  - ativo (boolean)

Funcionario (extends User)
  - id, nome, email, telefone
  - perfil: ADMIN | SUPERVISOR | FUNCIONARIO

OrdemLimpeza
  - id, apartamento_id, funcionario_id
  - data_agendada
  - status: SOLICITADA | CONFIRMADA | EM_ANDAMENTO | AGUARDANDO_APROVACAO | APROVADA | REJEITADA
  - criada_em

FotoLimpeza
  - id, ordem_limpeza_id
  - url_storage
  - timestamp_captura (carimbado na imagem e salvo no banco)

Aprovacao
  - id, ordem_limpeza_id, supervisor_id
  - decisao: APROVADA | REJEITADA
  - comentario
  - criada_em

Pagamento
  - id, ordem_limpeza_id, funcionario_id
  - valor_base, valor_extra, observacao
  - pago_em, pago_por (admin_id)
```

---

## Decisões de Arquitetura Tomadas

| Decisão | Escolha | Motivo |
|---------|---------|--------|
| Timestamp nas fotos | Client-side (Canvas API) | Sem custo de processamento no servidor, instantâneo |
| Validação | Híbrida: fotos primeiro, visita se necessário | Reduz deslocamento do supervisor mantendo qualidade |
| Notificação MVP | Email | Menor complexidade, zero custo, confiável |
| Atribuição de limpeza | Funcionário sugere, admin confirma | Autonomia do time + controle do admin |
| Storage | Supabase Storage | Integrado com o banco, gerenciado, sem infra extra |
| Multi-tenancy | Não no MVP | Sistema apenas para uma empresa por enquanto |

---

## Próximos Passos Imediatos

1. Criar repositório e configurar Next.js + Supabase
2. Definir schema do banco (migrations Supabase)
3. Implementar auth com perfis (Supabase Auth + RLS por perfil)
4. Construir fluxo de CRUD de apartamentos e funcionários
5. Implementar upload de foto com carimbo de timestamp (Canvas API)

---

*Documento gerado em: 2026-05-30*
*Baseado em entrevista de requisitos com o fundador da operação.*
Exibindo PLANO.md…