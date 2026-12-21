<!-- onp-spec:documentation-contract=v1 -->

# Pesquisa de produto: vereda site

> feature: vereda-site
> status: revisado

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Spec](spec.md) · [Tarefas](tasks.md)

## Pergunta e hipótese

Como expandir o diretório Vereda v1 para uma plataforma completa de leitura, estudo bíblico, comunidade e conexão com a igreja local no Brasil preservando a clareza editorial do `facul.dev`? Hipótese: adotar a trilha sequencial de `facul.dev/pt/cs-curriculum` nos cursos, o formato curado de `facul.dev/pt/talks` nas pregações e integrar leitura bíblica com playlists em português do BibleProject junto a comunidade moderada por votos e posicionamentos resolve o abandono pós-descoberta sem sacrificar simplicidade.

## Concorrentes e alternativas

| Produto / alternativa | Comportamento observado | Fonte primária | Data da consulta | Limitações |
|---|---|---|---|---|
| facul.dev (`about`, `free-courses`, `cs-curriculum`, `talks`) | Hub limpo por seções, busca `Ctrl+K`, trilha curricular sequencial com pré-requisitos por etapa e curadoria de palestras com tema/duração | `https://www.facul.dev/pt/cs-curriculum`, `https://www.facul.dev/pt/talks` | 21/12/2026 | Voltado a computação; sem persistência comunitária ou leitor de textos |
| BibleProject Português | Vídeos panorâmicos animados por livro e tema bíblico organizados em playlists abertas no YouTube (AT e NT) | `https://www.youtube.com/@BibleProject-Portugu%C3%AAs/playlists` | 21/12/2026 | Não oferece texto bíblico interativo com grifos ao lado do vídeo |
| YouVersion / Bible Gateway | Leitura em múltiplas traduções e grifos vinculados a conta fechada | bible.com, biblegateway.com | 21/12/2026 | Não reúne curadoria teológica brasileira, cursos sequenciais, igrejas por célula nem eventos nacionais |

## Evidências e dados

Análise direta da estrutura pública do `facul.dev` (`cs-curriculum` e `talks`) e das playlists públicas do `@BibleProject-Português`. Para traduções brasileiras com restrições de licenciamento (`NVI`, `NAA`, `NAC`, `KJA`), constatou-se que APIs públicas sem chave nem sempre cobrem todas as 4 versões ao mesmo tempo; portanto, é indispensável combinar conector configurável por `BIBLE_API_URL` com base local estruturada de passagens-chave e guia resumido não-quebrável para os 66 livros. Sem dados quantitativos de tráfego prévios para as novas abas (inconclusivo até telemetria pós-deploy).

## Viabilidade matemática e estatística

Custo de hospedagem inicial permanece R$ 0 na camada gratuita da Vercel + camada gratuita de Supabase/Neon quando ativada via variáveis de ambiente. O critério inicial de promoção automática na comunidade (`VEREDA_PROMOTE_MIN_UPVOTES=5` e `VEREDA_PROMOTE_MIN_FREQUENCY=3`) evita ruído de postagens únicas sem exigir volume massivo no lançamento, sendo ajustável por ambiente sem alterar código.

## Proposta e alternativas ao pedido

Seguir integralmente os requisitos R1–R5 mantendo as 7 rotas v1 e acrescentando as 6 novas rotas com navegação agrupada em 4 domínios para evitar quebra visual no cabeçalho desktop e mobile.

## Decisão e experimento

Arquitetura e escopo validados com base nas referências e requisitos R1–R5 entregues pelo cliente em 21/12/2026. Após publicação, acompanhar uso do leitor bíblico, promoções da comunidade para `/por-que`, buscas de igrejas por cidade/célula e cliques nos métodos voluntários de apoio.
