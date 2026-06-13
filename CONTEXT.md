# CONTEXT.md — Plataforma de Gestão de Limpeza Airbnb

Glossário do domínio. Não contém detalhes de implementação.

---

## Termos do Domínio

### Apartamento
Unidade imóvel cadastrada na plataforma. Possui um valor de limpeza base e pode ter cômodos cadastrados para uso futuro. Pode estar ativo ou inativo. Identificado por um código curto (ex: "Ap 204") e um nome descritivo.

### Funcionário
Pessoa física que executa limpezas. Possui um perfil de acesso: ADMIN, SUPERVISOR ou FUNCIONARIO. Todo Funcionário é também um usuário da plataforma.

Campos: nome, email, telefone, foto/avatar, documento (campo genérico livre), dados bancários (EUA), perfil de acesso.

**Dados bancários (EUA):** bank name, routing number, account number, account type (checking/savings). Usados pelo Admin para consulta no momento do pagamento — sem integração automática com bancos no MVP.

### Perfil
Nível de acesso de um Funcionário. Determina quais telas e ações estão disponíveis.
- **ADMIN**: acesso completo — cria Ordens, CRUD de Apartamentos e Funcionários, visualiza tudo, registra e cancela pagamentos. Pode fazer tudo que Supervisor e Funcionário podem.
- **SUPERVISOR**: aloca Funcionários em Ordens, aprova/rejeita limpezas, visualiza dashboards de aprovação.
- **FUNCIONARIO**: executa limpezas alocadas, faz upload de fotos, consulta histórico pessoal.

### Ordem de Limpeza
Registro de uma limpeza agendada em um Apartamento. Criada pelo Admin com apartamento e data/hora. Segue o ciclo de vida de status abaixo.

#### Ciclo de vida da Ordem de Limpeza
```
CRIADA (sem funcionário)
  ↓ Supervisor ou Admin aloca funcionário
ALOCADA
  ↓ Funcionário inicia e faz upload de fotos
AGUARDANDO_APROVACAO
  ↓ Supervisor revisa
APROVADA ──── (pagamento pendente → pago)
  ou
REJEITADA ──→ Funcionário corrige e reenvia fotos → volta a AGUARDANDO_APROVACAO
```

> Nota: uma Ordem REJEITADA não cria nova Ordem — o Funcionário adiciona novas fotos na mesma Ordem e a resubmete.

### Foto de Limpeza
Imagem capturada pelo Funcionário como evidência de uma limpeza. Carrega um carimbo visual de data/hora e nome do Apartamento gerado no dispositivo do Funcionário (client-side, Canvas API). Vinculada a uma Ordem de Limpeza.

### Aprovação
Decisão do Supervisor sobre uma Ordem em estado AGUARDANDO_APROVACAO. Resultado: APROVADA ou REJEITADA. Uma rejeição obrigatoriamente contém um comentário explicativo para o Funcionário.

### Pagamento
Registro de quitação financeira de uma Ordem APROVADA. Contém valor base (herdado do Apartamento) e valor extra opcional com observação. Registrado pelo Admin.

**Cancelamento de pagamento:** Admin pode cancelar um Pagamento registrado, com motivo opcional. O cancelamento desfaz o registro — a Ordem volta a aparecer na Lista A Pagar como pagamento pendente.

### Próximas Limpezas
Conjunto de Ordens ainda não concluídas (status CRIADA, ALOCADA ou AGUARDANDO_APROVACAO) independente da data futura ou presente. Visível no dashboard do Admin.

### Fila de Aprovação
Conjunto de Ordens em estado AGUARDANDO_APROVACAO, visível ao Supervisor (e Admin).

### Lista A Pagar
Conjunto de Ordens em estado APROVADA que não possuem Pagamento ativo. Visível ao Admin. Uma Ordem reaparece aqui se seu Pagamento for cancelado.

---

## Hierarquia de Acesso

```
ADMIN ⊃ SUPERVISOR ⊃ FUNCIONARIO
```

Tudo que Supervisor vê, Admin também vê. Tudo que Funcionário faz, Admin também pode fazer.

---

## Fora do escopo do MVP

- Aprovação parcial por cômodo
- Rejeição de foto individual (sem rejeitar a Ordem inteira)
- Funcionário se autoatribuir a uma Ordem
- Notas do Supervisor sobre Funcionários
- Integração automática com bancos para pagamento
