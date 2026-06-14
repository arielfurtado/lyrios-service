# Phases — Plataforma de Gestão de Limpeza Airbnb

Sistema de gestão para empresa de limpeza de apartments Airbnb. Frontend-first com Next.js App Router, Route Handlers como backend mock, shadcn/ui + Tailwind CSS, testes com Vitest + Playwright.

---

## Como usar as fases

Cada fase vive em sua própria pasta com dois arquivos:
- **`phase.md`** — entregas, testes, critério de conclusão e checklist de saída
- **`sdd.md`** — Specification-Driven Development: comportamentos, contrato da API e arquivos a tocar

Para executar uma fase com o `/goal`:
```
/goal [cole o bloco "Critério de Conclusão" do phase.md da fase]
```

Ao concluir, atualize o frontmatter do `phase.md`:
```yaml
status: "completed"
completed_at: "2026-06-13T15:30:00Z"
```

---

## Fluxo de execução

```
00-setup
   └── 01-login
         ├── 02-apartments ──┐
         │                     ├── 05-create-order ──┬── 06-assign-employee ── 07-employee-dashboard
         └── 03-employees ──┘                    │                                    └── 08-upload-photos
                  └── 04-employee-page          └── 10-supervisor-dashboard ──┐           ├── 09-cleaning-status
                                                                                   └── 11-review-cleaning
                                                                                         ├── 12-admin-dashboard
                                                                                         └── 13-payment-list
                                                                                               └── 14-register-payment
                                                                                                     └── 15-payment-history
```

---

## Fases paralelas

Fases sem dependência entre si podem ser implementadas simultaneamente:

| Paralelo | Fases | Pré-requisito |
|----------|-------|---------------|
| ✦ | 02-apartments + 03-employees | 01-login concluída |
| ✦ | 04-employee-page + 05-create-order | 02 e 03 concluídas |
| ✦ | 06-assign-employee + 10-supervisor-dashboard | 05-create-order concluída |
| ✦ | 09-cleaning-status + 11-review-cleaning | 08-upload-photos + 10-supervisor-dashboard concluídas |
| ✦ | 12-admin-dashboard + 13-payment-list | 11-review-cleaning concluída |

---

## Status das fases

| Fase | Título | Status | Concluída em |
|------|--------|--------|-------------|
| 00 | Setup do Projeto | completed | 2026-06-13 |
| 01 | Tela de Login | completed | 2026-06-13 |
| 02 | CRUD de Apartments | completed | 2026-06-13 |
| 03 | CRUD de Funcionários | completed | 2026-06-13 |
| 04 | Página do Funcionário | completed | 2026-06-13 |
| 05 | Admin cria Ordem de Limpeza | completed | 2026-06-13 |
| 06 | Supervisor aloca Funcionário | completed | 2026-06-14 |
| 07 | Dashboard do Funcionário | pending | — |
| 08 | Upload de Fotos | pending | — |
| 09 | Status da Limpeza | pending | — |
| 10 | Dashboard do Supervisor | pending | — |
| 11 | Revisar Limpeza (Aprovação) | pending | — |
| 12 | Dashboard do Admin | pending | — |
| 13 | Lista A Pagar | pending | — |
| 14 | Registrar / Cancelar Pagamento | pending | — |
| 15 | Histórico de Pagamentos | pending | — |

---

## Padrão de qualidade

- **Cobertura mínima:** 80% por arquivo de componente (verificado por `npm test -- --coverage`)
- **Testes unitários:** comportamento, não implementação — testam regras de negócio
- **Testes E2E:** fluxo completo no browser real via Playwright
- **Build:** `npm run build` deve passar sem erros TypeScript antes de marcar como concluída
