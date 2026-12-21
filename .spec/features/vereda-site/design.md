<!-- onp-spec:documentation-contract=v1 -->

# TDD: vereda site

> feature: vereda-site
> status: revisado

[PRD](prd.md) · [ADR](adr.md) · [Spec](spec.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)

## 1. Identificação e responsáveis

Autor: agente Antigravity. Responsável: Henrique Santos. Data: 21/12/2026. Versão 1.

## 2. Contexto e sistema atual

Projeto novo, repositório vazio.

## 3. Problema e motivação

Ver [PRD](prd.md#problema-público-e-contexto). Sem o site, o conteúdo segue espalhado.

## 4. Escopo e não objetivos

Entregas: AC-001 a AC-012. Não objetivos na [spec](spec.md#fora-de-escopo).

## 5. Solução e arquitetura

- `src/data/*.ts`: conteúdo tipado (bibles, eras, insights, courses, books).
- `src/lib/filter.ts`: filtro genérico por facetas (E entre facetas, OU dentro da faceta).
- `src/lib/amazon.ts`: monta link `https://www.amazon.com.br/s?k=<título autor>&tag=<AMAZON_TAG>`.
- `src/lib/search.ts`: índice único de todos os itens com normalização sem acentos.
- `src/app/*`: páginas estáticas; `por-que/[slug]` via `generateStaticParams`.
- Componentes cliente: `FilterableList` (facetas), `SearchDialog` (Ctrl+K), `ThemeToggle`.
- Design: paleta #173B35, #9AAE9A, #C39A55, #B96F50, #F6F2E9; Source Serif 4 (títulos), Inter (interface); hero verde com grão e título serifado gigante.

## 6. Riscos e mitigação

| Risco | Evidência / hipótese | Probabilidade | Impacto | Mitigação | Responsável |
|---|---|---|---|---|---|
| Link externo quebrar | Sites mudam | Média | Baixo | Usar domínios raiz estáveis; revisão periódica | Henrique |
| Conteúdo controverso entre denominações | Temas como cânon | Média | Médio | Marcar grau de consenso e expor visões | Henrique |
| Tag Amazon ausente | Q-001 | Alta | Baixo | Link funciona sem tag; aviso no README | Henrique |

## 7. Plano de implementação

T-001 base → T-002..T-008 (dados e páginas independentes) → testes → deploy.

## 8. Segurança e privacidade

Sem login, sem dados pessoais, sem cookies. Links externos com `noopener`. Afiliado com `rel="sponsored"`.

## 9. Estratégia de testes

`node --test tests/` com testes `@spec:AC-xxx`: dados (contagens, campos, ordem), filtro, link Amazon, busca e HTML gerado por `next build` (páginas inicial, livros, sobre, galo).

## 10. Operação e observabilidade

Logs e analytics da Vercel. Sem segredos em logs.

## 11. Reversão e recuperação

Rollback instantâneo para deploy anterior na Vercel.

## 12. Métricas de sucesso

Build verde, testes passando; após lançamento: visitas e cliques de afiliado (sem meta definida).

## 13. Glossário e domínios

Curadoria: seleção de fontes externas. Tag de associado: ID do Programa de Associados da Amazon.

## 14. Alternativas e decisões

Ver [ADR](adr.md).

## 15. Dependências e compatibilidade

Node ≥ 20, Next.js atual, Vercel.

## 16. Performance e capacidade

Páginas estáticas servidas por CDN; sem medição ainda.

## 17. Migração e implantação

Não há migração (projeto novo). Deploy via integração Git da Vercel.

## 18. Perguntas e suposições

Ver [spec](spec.md#suposições).

## 19. Marcos e acompanhamento

Código → testes → repositório → deploy, acompanhados na lista de passos do harness.

## 20. Revisão e rastreabilidade

PRD → ADR → TDD → spec (AC-001..AC-012) → tasks (T-001..T-008) → tests/*.test.ts.

Estrutura baseada no [Technical Design Doc Creator, Tech Leads Club](https://github.com/tech-leads-club/agent-skills/blob/main/packages/skills-catalog/skills/%28creation%29/create-technical-design-doc/SKILL.md); texto e requisitos de rastreabilidade adaptados para este projeto.
