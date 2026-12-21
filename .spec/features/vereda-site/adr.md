<!-- onp-spec:documentation-contract=v1 -->

# ADR: vereda site

> feature: vereda-site
> status: revisado

[PRD](prd.md) · [TDD](design.md) · [Spec](spec.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)

## Identificação e contexto

Decisão: stack e modelo de conteúdo do site Vereda. Data: 21/12/2026. Atende AC-001 a AC-012.

## Restrições e regras anteriores

Projeto novo, sem ADRs anteriores. Constituição base em `.spec/constituicao.md`. Hospedagem na Vercel (pedido do cliente).

## Alternativas consideradas

| Alternativa | Benefício | Custo / limitação |
|---|---|---|
| Next.js estático + dados em TypeScript (escolhida) | Gerado estaticamente, rápido, grátis na Vercel, igual ao facul.dev | Editar conteúdo exige commit |
| CMS headless (Sanity/Contentful) | Edição sem código | Custo, complexidade, conta extra |
| HTML puro | Simples | Sem componentes, filtros e busca ficam trabalhosos |

## Decisão e justificativa

Next.js (App Router) com páginas estáticas, Tailwind CSS v4 e conteúdo em arquivos `src/data/*.ts` tipados. Filtros e busca rodam no navegador sobre dados embutidos. Links Amazon são links de busca na amazon.com.br com `tag` vindo de `AMAZON_TAG` em tempo de build, evitando ASINs que podem mudar.

## Consequências e riscos

Ganho: custo zero e performance. Perda: conteúdo editado via código. Mudar o tag exige novo deploy. Ver [TDD](design.md#6-riscos-e-mitigação).

## Validade, revisão e substituição

Revisar se o volume de conteúdo passar de algumas centenas de itens ou se houver editores não técnicos.

## Respostas e aprovação

Cliente aprovou a abordagem recomendada (ask_question, 21/12/2026).
