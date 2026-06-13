# Phases — Plataforma de Gestão de Limpeza Airbnb

Sistema de gestão para empresa de limpeza de apartamentos Airbnb. Frontend-first com Next.js App Router, Route Handlers como backend mock, shadcn/ui + Tailwind CSS, testes com Vitest + Playwright.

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
         ├── 02-apartamentos ──┐
         │                     ├── 05-criar-ordem ──┬── 06-alocar-funcionario ── 07-dashboard-funcionario
         └── 03-funcionarios ──┘                    │                                    └── 08-upload-fotos
                  └── 04-pagina-funcionario          └── 10-dashboard-supervisor ──┐           ├── 09-status-limpeza
                                                                                   └── 11-revisar-limpeza
                                                                                         ├── 12-dashboard-admin
                                                                                         └── 13-lista-a-pagar
                                                                                               └── 14-registrar-pagamento
                                                                                                     └── 15-historico-pagamentos
```

---

## Fases paralelas

Fases sem dependência entre si podem ser implementadas simultaneamente:

| Paralelo | Fases | Pré-requisito |
|----------|-------|---------------|
| ✦ | 02-apartamentos + 03-funcionarios | 01-login concluída |
| ✦ | 04-pagina-funcionario + 05-criar-ordem | 02 e 03 concluídas |
| ✦ | 06-alocar-funcionario + 10-dashboard-supervisor | 05-criar-ordem concluída |
| ✦ | 09-status-limpeza + 11-revisar-limpeza | 08-upload-fotos + 10-dashboard-supervisor concluídas |
| ✦ | 12-dashboard-admin + 13-lista-a-pagar | 11-revisar-limpeza concluída |

---

## Status das fases

| Fase | Título | Status | Concluída em |
|------|--------|--------|-------------|
| 00 | Setup do Projeto | completed | 2026-06-13 |
| 01 | Tela de Login | completed | 2026-06-13 |
| 02 | CRUD de Apartamentos | completed | 2026-06-13 |
| 03 | CRUD de Funcionários | pending | — |
| 04 | Página do Funcionário | pending | — |
| 05 | Admin cria Ordem de Limpeza | pending | — |
| 06 | Supervisor aloca Funcionário | pending | — |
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
