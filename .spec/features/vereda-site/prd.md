<!-- onp-spec:documentation-contract=v1 -->

# PRD: vereda site

> feature: vereda-site
> status: revisado

[ADR](adr.md) · [TDD](design.md) · [Spec](spec.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)

## Pedido original do cliente

> analise o site facul.dev/pt/about. Crie um rep no github já com dominio na vercel. Quero que você faça nesse estilo, mas o foco do site vai ser biblia: leitura (apps ou websites que disponibilizam gratuitamente a leitura da biblia em varias versões), contextos historicos, curiosidades e insight sobre o porque foi daquela forma (como os 3 cantos do galo); aba parecida com a do facul.dev para teologia e cursos; outras abas como indicação de livros gospels com monetização pela Amazon (livros respeitados e aceitos pela maioria das denominações, C.S. Lewis, Billy Graham).

Origem: chat com o usuário, 21/12/2026. Imagens de referência: identidade "VEREDA — Bíblia em contexto", tipografia Source Serif 4 + Inter, pôster "OVERHEARD" e "imagination".

## Problema, público e contexto

Leitores cristãos de várias denominações, iniciantes e estudantes, que querem ler e entender a Bíblia sem pagar. Interpretação da equipe: um diretório curado (como o facul.dev faz para computação), não uma plataforma de leitura própria.

## Resultados desejados e métricas

Resultado: site publicado e navegável com as seis áreas. Linha de base: inexistente. Métricas de uso (visitas, cliques de afiliado) ficam para depois do lançamento; sem dados agora.

## Requisitos e prioridades

| Requisito | Palavras do cliente / origem | Prioridade | Critérios na spec |
|---|---|---|---|
| Página inicial no estilo facul.dev | "faça nesse estilo" | Alta | AC-001 |
| Bíblias grátis em várias versões | "apps ou websites que disponibilizam gratuitamente" | Alta | AC-002, AC-003 |
| Contexto histórico | "contextos historicos" | Alta | AC-004 |
| Curiosidades e o porquê | "insight sobre o porque foi daquela forma" | Alta | AC-005, AC-006 |
| Cursos de teologia | "aba parecida ... para teologia e cursos" | Alta | AC-007, AC-008 |
| Livros com afiliado Amazon | "monetização pela indicação da propria amazon" | Alta | AC-009, AC-010 |
| Busca | inferido do facul.dev | Média | AC-011 |
| Sobre | página de referência "about" | Média | AC-012 |

## Escopo e exclusões

Ver [spec](spec.md#fora-de-escopo).

## Regras de produto e domínios

- Conteúdo aceito pela maioria das denominações cristãs; temas debatidos são marcados como tal.
- Links de afiliado sempre com aviso e `rel="sponsored"`.
- Sem rastreamento com cookies.

## Dependências, riscos e suposições

GitHub, Vercel e Programa de Associados da Amazon. Suposições ASM-001 a ASM-003 na spec.

## Validação com o cliente

Respostas literais (ask_question, 21/12/2026): marca "VEREDA — Bíblia em contexto"; GitHub/Vercel via CLI com login do usuário; "Subdomínio gratuito da Vercel"; "Deixar uma variável de ambiente AMAZON_TAG"; "Estrutura limpa do facul.dev + paleta Vereda; hero com tipografia serifada gigante e textura granulada no estilo OVERHEARD".
