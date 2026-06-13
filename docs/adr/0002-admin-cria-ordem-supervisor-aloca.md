# ADR-0002 — Admin cria Ordens, Supervisor aloca Funcionário

**Status:** Aceito  
**Data:** 2026-06-13

## Contexto

O plano original tinha o Funcionário solicitando a limpeza ("Quero limpar Apt X no dia Y") e o Admin confirmando. A sessão de requisitos revelou que a operação funciona de forma inversa: quem agenda é o Admin (com base nos checkouts do Airbnb), e quem decide qual funcionário vai é o Supervisor.

## Decisão

O fluxo de criação de Ordens é:
1. **Admin** cria a Ordem com apartamento, data e hora (status `CRIADA`, sem funcionário)
2. **Supervisor** aloca um Funcionário à Ordem (status `ALOCADA`)
3. **Funcionário** executa e envia fotos

O Funcionário não inicia Ordens no MVP. A autoatribuição está reservada para uma fase futura.

## Consequências

- **Positivo:** Admin tem controle total sobre a agenda; Supervisor faz a gestão operacional do time.
- **Positivo:** Ordens sem funcionário ficam visíveis no dashboard do Supervisor como "Para Alocar" — urgência explícita.
- **Negativo:** Se o Supervisor estiver indisponível, o Admin precisa fazer a alocação também (mas tem permissão para isso pela hierarquia ADMIN ⊃ SUPERVISOR).
- **Impacto no modelo:** `OrdemLimpeza.funcionario_id` é nullable — null significa status `CRIADA`; preenchido significa `ALOCADA` ou além.
