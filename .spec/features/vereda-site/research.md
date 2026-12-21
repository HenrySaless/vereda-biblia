<!-- onp-spec:documentation-contract=v1 -->

# Pesquisa de produto: vereda site

> feature: vereda-site
> status: revisado

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Spec](spec.md) · [Tarefas](tasks.md)

## Pergunta e hipótese

Um diretório curado no formato do facul.dev funciona para o tema Bíblia? Hipótese: as mesmas peças (hub por seções, listas filtráveis, "por que importa") se aplicam a Bíblias, cursos e livros.

## Concorrentes e alternativas

| Produto / alternativa | Comportamento observado | Fonte primária | Data da consulta | Limitações |
|---|---|---|---|---|
| facul.dev | Hub com seções Aprender/Praticar/Recursos; cursos grátis com filtros por área, idioma, nível, tipo, formato e certificado; busca Ctrl+K; tema claro/escuro; PT/EN | https://www.facul.dev/pt/about e /pt/free-courses | 21/12/2026 | Tema computação |
| YouVersion / Bible Gateway | Leitura gratuita, não fazem curadoria de outras fontes | bible.com, biblegateway.com | 21/12/2026 | Foco em leitura própria |
| Fazer nada | Usuário busca em vários lugares | — | — | Sem curadoria |

## Evidências e dados

Observação qualitativa da estrutura do facul.dev (HTML da página). Sem dados de uso; inconclusivo quanto a demanda.

## Viabilidade matemática e estatística

Custo de operação ≈ 0 (Vercel Hobby). Receita depende de cliques de afiliado; sem base para estimar. Medir após lançamento.

## Proposta e alternativas ao pedido

Seguir o pedido: diretório estático com seis áreas. Sem mudança de escopo.

## Decisão e experimento

Cliente aprovou (ask_question, 21/12/2026). Experimento: acompanhar cliques de afiliado no painel da Amazon após 30 dias.
