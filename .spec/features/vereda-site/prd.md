<!-- onp-spec:documentation-contract=v1 -->

# PRD: vereda site

> feature: vereda-site
> status: revisado

[ADR](adr.md) · [TDD](design.md) · [Spec](spec.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)

## Pedido original do cliente

> analise o site facul.dev/pt/about. Crie um rep no github já com dominio na vercel. Quero que você faça nesse estilo, mas o foco do site vai ser biblia: leitura (apps ou websites que disponibilizam gratuitamente a leitura da biblia em varias versões), contextos historicos, curiosidades e insight sobre o porque foi daquela forma (como os 3 cantos do galo); aba parecida com a do facul.dev para teologia e cursos; outras abas como indicação de livros gospels com monetização pela Amazon (livros respeitados e aceitos pela maioria das denominações, C.S. Lewis, Billy Graham).

Origem: chat com o usuário, 21/12/2026. Imagens de referência: identidade "VEREDA — Bíblia em contexto", tipografia Source Serif 4 + Inter, pôster "OVERHEARD" e "imagination".

### Expansão solicitada (v2 — R1 a R5)

> Expandir a aplicação existente **Vereda — Bíblia em contexto** sem destruir a estrutura já feita, mantendo sua identidade visual, acessibilidade e suíte de especificações/testes enquanto adiciona comunidade de debates, leitor bíblico no site com vídeos do BibleProject, conteúdo pentecostal em "Por quê?", trilha de cursos de teologia, grandes pregações, devocionais, livros do JesusCopy, doações, igrejas próximas e eventos nacionais.

Referências literais adicionais fornecidas pelo cliente (21/12/2026):
- Currículo para Cursos de Teologia: `https://www.facul.dev/pt/cs-curriculum`
- Estrutura base para Grandes Pregações: `https://www.facul.dev/pt/talks`
- Vídeos explicativos em português: `https://www.youtube.com/@BibleProject-Portugu%C3%AAs/playlists`
- Linha teológica para "Por quê?": teologia pentecostal, metodologia e ensinamentos da Bola de Neve Church / Ap. Rina (e ensinamentos compatíveis), além de livros, ensinamentos, cursos e pregações do JesusCopy.

## Problema, público e contexto

Leitores cristãos, novos convertidos, estudantes da Bíblia e viajantes procuram em português um espaço gratuito, unificado e confiável para:
- Ler a Bíblia diretamente no site em diferentes traduções (`NVI`, `NAA`, `NAC`, `KJA`), grifar versículos ou palavras específicas e assistir a panoramas visuais do BibleProject Português;
- Cultivar constância devocional (365 dias, ordem cronológica e plano personalizado);
- Entender o contexto histórico e curiosidades bíblicas, com aprofundamento em teologia pentecostal (Bola de Neve Church / Ap. Rina e JesusCopy) e diálogo comunitário respeitoso com votação e promoção por relevância;
- Seguir uma trilha sequencial de cursos gratuitos de teologia (no modelo `facul.dev/pt/cs-curriculum`), ouvir grandes pregações (`facul.dev/pt/talks`) e encontrar livros recomendados (incluindo JesusCopy) com links de afiliado Amazon;
- Localizar igrejas próximas com filtros claros (denominação, público-alvo, modelo e presença de célula), conferir eventos nacionais por região do Brasil e apoiar o projeto voluntariamente via Pix, PayPal ou Stripe.

## Resultados desejados e métricas

Resultado: plataforma web publicada na Vercel preservando integralmente as rotas da v1 (`/`, `/biblias`, `/contexto`, `/por-que`, `/por-que/[slug]`, `/cursos`, `/livros`, `/sobre`) e entregando as seis novas áreas (`/comunidade`, `/devocional`, `/pregacoes`, `/apoie`, `/igrejas`, `/eventos`), com persistência compartilhada configurável por variáveis de ambiente e 100% de cobertura por testes `@spec:AC-001`..`AC-026` e `onp-spec audit --ci`. Linha de base v1: 12 critérios provados; linha de base v2: 26 critérios provados e build estático verde.

## Requisitos e prioridades

| Requisito | Palavras do cliente / origem | Prioridade | Critérios na spec |
|---|---|---|---|
| Página inicial e navegação preservando identidade | "faça nesse estilo" + R5 | Alta | AC-001, AC-013 |
| Bíblias grátis e leitor bíblico no site com grifos e BibleProject | "leitura da biblia em varias versões" + R2 | Alta | AC-002, AC-003, AC-018, AC-019 |
| Contexto histórico | "contextos historicos" | Alta | AC-004 |
| Curiosidades, o porquê e linha pentecostal | "insight sobre o porque" + R1 | Alta | AC-005, AC-006, AC-017 |
| Comunidade de debates, votos up e promoção automática | R1 | Alta | AC-014, AC-015, AC-016 |
| Devocional Clássica (365 dias, cronológica, personalizada) | R3 | Alta | AC-020 |
| Cursos de teologia com trilha sequencial e JesusCopy | "teologia e cursos" + R3 (`cs-curriculum`) | Alta | AC-007, AC-008, AC-021 |
| Grandes Pregações | R3 (`talks`) | Alta | AC-022 |
| Livros com afiliado Amazon (clássicos + JesusCopy) | "monetização pela Amazon" + R3 | Alta | AC-009, AC-010, AC-023 |
| Busca global expandida | inferido do facul.dev + R5 | Média | AC-011, AC-013 |
| Sobre e critérios editoriais | página de referência "about" | Média | AC-012 |
| Apoie o projeto (Pix, PayPal, Stripe) | R4 | Alta | AC-024 |
| Igrejas Próximas (geolocalização, 5/página, célula) | R4 | Alta | AC-025 |
| Eventos Nacionais por região do Brasil | R4 | Alta | AC-026 |

## Escopo e exclusões

Ver [spec](spec.md#fora-de-escopo).

## Regras de produto e domínios

- Preservar integralmente todas as rotas, conteúdos e critérios `AC-001`..`AC-012` existentes.
- Identidade visual (`Source Serif 4`, `Inter`, paleta `#173B35`, `#9AAE9A`, `#C39A55`, `#B96F50`, `#F6F2E9`, textura granulada, suporte a `prefers-reduced-motion`) mantida em todas as páginas.
- Debates comunitários oferecem exatamente os 3 posicionamentos: `"Concordo totalmente"`, `"Concordo em partes"` (com explicação obrigatória de divergência) e `"Discordo"` (justificativa opcional).
- "Igrejas Próximas" utiliza estritamente o termo `"célula"` / `"células"` em todos os dados, filtros e rótulos.
- Segredos, tokens de banco/API, chaves Pix, URLs de doação e `AMAZON_TAG` ficam exclusivamente em variáveis de ambiente (`P-002`); links de afiliado mantêm `rel="sponsored nofollow noopener noreferrer"`.
- Sem cookies de rastreamento de terceiros.

## Dependências, riscos e suposições

GitHub, Vercel, Programa de Associados da Amazon, provedores de banco via HTTP/REST (`Supabase` PostgREST / `Postgres HTTP`) com fallback local JSON em TypeScript puro, API bíblica externa opcional com fallback local estruturado, e geolocalização opcional do navegador. Suposições `ASM-001` a `ASM-007` na spec.

## Validação com o cliente

Respostas literais v1 (ask_question, 21/12/2026): marca "VEREDA — Bíblia em contexto"; GitHub/Vercel via CLI com login do usuário; "Subdomínio gratuito da Vercel"; "Deixar uma variável de ambiente AMAZON_TAG"; "Estrutura limpa do facul.dev + paleta Vereda; hero com tipografia serifada gigante e textura granulada no estilo OVERHEARD". Expansão v2 especificada integralmente pelo usuário em 21/12/2026 (R1–R5).
