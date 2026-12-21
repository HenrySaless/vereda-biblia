<!-- onp-spec:documentation-contract=v1 -->

# TDD: vereda site

> feature: vereda-site
> status: revisado

[PRD](prd.md) · [ADR](adr.md) · [Spec](spec.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)

## 1. Identificação e responsáveis

Autor: equipe Vereda / agentes Antigravity. Responsável: Henrique Santos. Data: 21/12/2026. Versão 2 (expansão R1–R5 sobre v1).

## 2. Contexto e sistema atual

A v1 do Vereda entregou o portal estático com 7 rotas principais (`/`, `/biblias`, `/contexto`, `/por-que`, `/cursos`, `/livros`, `/sobre`), busca `Ctrl+K`, filtros por facetas e suíte `onp-spec-driven` (`AC-001`..`AC-012`). A expansão v2 acrescenta interatividade persistente (comunidade e grifos bíblicos) e 6 novas rotas mantendo compatibilidade integral com `next build` estático e `node --test`.

## 3. Problema e motivação

Ver [PRD](prd.md#problema-público-e-contexto). Sem leitor integrado, comunidade, devocional guiada, trilha curricular, pregações, apoio transparente e guia de igrejas/eventos, o visitante ainda precisava sair do Vereda logo após descobrir os links.

## 4. Escopo e não objetivos

Entregas: `AC-001` a `AC-026` cobrindo todas as rotas v1 e v2. Não objetivos listados em [spec](spec.md#fora-de-escopo).

## 5. Solução e arquitetura

- **Persistência (`src/lib/types.ts`, `src/lib/db.ts`, `supabase/schema.sql`)**: Adaptador `VeredaDbAdapter` pure-TypeScript com `JsonFileDbAdapter` (fila mutex por arquivo + escrita atômica + fallback `os.tmpdir()` em `EROFS`/`EACCES`), `SupabaseRestDbAdapter` (PostgREST com `ignore-duplicates` em `vereda_upvotes` e auto-seed idempotente) e `PostgresHttpDbAdapter` (HTTP SQL endpoint).
- **Comunidade e "Por quê?" (`src/lib/community.ts`, `src/data/community-seed.ts`, `src/data/insights.ts`, `src/app/api/community/**`, `src/app/comunidade/page.tsx`, `src/app/por-que/**`)**: Validação de pergunta e dos 3 posicionamentos (`agree`, `partial` com explicação >= 5 chars, `disagree`), promoção automática por `upvotes >= VEREDA_PROMOTE_MIN_UPVOTES` (padrão 5) e `frequency >= VEREDA_PROMOTE_MIN_FREQUENCY` (padrão 3), e 5 estudos pentecostais (Bola de Neve Church / Ap. Rina e JesusCopy) somados aos 13 originais.
- **Leitor Bíblico & BibleProject (`src/data/bible-catalog.ts`, `src/data/bible-passages.ts`, `src/data/bibleproject-videos.ts`, `src/lib/bible-api.ts`, `src/app/api/bible/**`, `src/app/api/highlights/route.ts`, `src/components/BibleReader.tsx`)**: Seletor `NVI`, `NAA`, `NAC`, `KJA`, 66 livros, grifos por versículo (`scope: "verse"`) ou palavra (`scope: "word"`, `wordIndex`, `wordText`), vídeos `youtube-nocookie.com/embed` do BibleProject Português lado a lado e diretório preservado abaixo.
- **Devocional Clássica (`src/data/devotionals.ts`, `src/components/DevotionalPlanner.tsx`, `src/app/devocional/page.tsx`)**: Plano 365 dias (`getDevotionalDay(1..365)`), blocos em ordem cronológica (`chronologicalBlocks`) e gerador personalizado (`generateCustomDevotional`).
- **Cursos, Pregações e Livros (`src/data/curriculum.ts`, `src/data/courses.ts`, `src/components/CurriculumRoadmap.tsx`, `src/data/talks.ts`, `src/components/TalksDirectory.tsx`, `src/data/books.ts`)**: Trilha em 6 etapas inspirada em `facul.dev/pt/cs-curriculum` com pré-requisitos e cursos JesusCopy; 15 grandes pregações no estilo `facul.dev/pt/talks`; livros JesusCopy integrados com `AMAZON_TAG` e `AFFILIATE_REL`.
- **Apoie, Igrejas Próximas e Eventos Nacionais (`src/lib/donations.ts`, `src/components/SupportClient.tsx`, `src/data/churches.ts`, `src/lib/churches.ts`, `src/components/ChurchesDirectory.tsx`, `src/data/events.ts`, `src/components/EventsDirectory.tsx`)**: Pix EMV CRC16-CCITT + QR SVG + PayPal + Stripe; geolocalização + presets de cidades + 5 igrejas por página com filtro estrito de `"célula"`; eventos separados pelas 5 regiões do Brasil com destaque Dunamis.
- **Navegação e Busca (`src/lib/site.ts`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/app/page.tsx`, `src/lib/search.ts`, `src/components/SearchDialog.tsx`)**: 4 grupos semânticos no Header/Footer, Home com todas as 12 áreas e índice global cobrindo todas as novas entidades.

## 6. Riscos e mitigação

| Risco | Evidência / hipótese | Probabilidade | Impacto | Mitigação | Responsável |
|---|---|---|---|---|---|
| Filesystem somente leitura na Vercel sem DB externo configurado | Serverless impede escrita em `.data/` | Alta | Médio | Fallback automático de `JsonFileDbAdapter` para `os.tmpdir()` + suporte nativo a `SUPABASE_URL` e `VEREDA_PG_HTTP_URL` | Henrique |
| API externa bíblica fora do ar ou sem versão `NAA`/`NAC`/`KJA` | APIs públicas variam em disponibilidade | Alta | Médio | Fallback local estruturado (`bible-passages.ts`) + guia resumido não-quebrável (`source: "summary"`) | Henrique |
| Conteúdo teológico sensível entre denominações | Temas pentecostais e dons espirituais | Média | Médio | Rótulos de consenso (`Consenso`, `Amplamente aceito`, `Debatido`), referências bíblicas explícitas e debate respeitoso com 3 posicionamentos | Henrique |
| Mutação acidental de `.data/vereda.json` em testes | Testes de integração poderiam poluir dados locais | Média | Médio | Isolamento obrigatório via `VEREDA_DB_FILE` em `os.tmpdir()` com limpeza em `finally` | Henrique |

## 7. Plano de implementação

Marcos disjuntos: `M1` (tipos, DB e `.env.example`) -> `M2` (Comunidade & Por quê?), `M3` (Leitor Bíblico, Grifos & Devocional) e `M4` (Cursos, Pregações, Livros, Apoie, Igrejas, Eventos) em paralelo -> `M5` (Navegação, Home, Busca, Specs e Testes).

## 8. Segurança e privacidade

Sem autenticação de senha ou armazenamento de credenciais no cliente; nenhuma chave ou tag de afiliado hardcoded (`P-002`); links externos com `noopener noreferrer` e links Amazon com `rel="sponsored nofollow noopener noreferrer"`; validação estrita de payload e IDs em todos os Route Handlers; geolocalização solicitada somente por ação explícita do usuário no navegador, sem envio de coordenadas ao servidor.

## 9. Estratégia de testes

Execução via `node --test tests/vereda-site.test.ts` cobrindo `AC-001`..`AC-026`: integridade dos dados, lógica pura (filtros, busca, promoção, Haversine/paginação, Pix CRC16, devocional 365/personalizado), persistência pure-TS isolada em `os.tmpdir()` (`VEREDA_DB_FILE`), leitor bíblico offline sem chamadas de rede em `NODE_ENV=test` e inspeção dos HTMLs gerados por `next build`.

## 10. Operação e observabilidade

Logs estruturados no console apenas para diagnósticos de fallback/erro de API (`console.warn` / `console.error`), sem expor segredos ou tokens. Analytics padrão da Vercel sem cookies de rastreamento.

## 11. Reversão e recuperação

Rollback instantâneo de deploy na Vercel; persistência JSON com gravação atômica por arquivo temporário + `rename`; esquema SQL idempotente em `supabase/schema.sql`.

## 12. Métricas de sucesso

`npm run build` concluindo sem erros (todas as páginas estáticas/SSG geradas), 26/26 testes `@spec:AC-xxx` passando em `npm test`, `npm run spec:verify` com 26/26 PASS e `npm run spec:audit` saindo com código 0 e zero arquivos órfãos.

## 13. Glossário e domínios

**Célula**: pequeno grupo de comunhão e discipulado nas casas (termo mantido estritamente em `/igrejas`). **Promoção**: passagem automática de pergunta da comunidade para `/por-que` ao atingir critérios mínimos de relevância (upvotes) e frequência. **BR Code / Pix EMV**: padrão do Banco Central do Brasil com checksum CRC16-CCITT.

## 14. Alternativas e decisões

Ver [ADR](adr.md).

## 15. Dependências e compatibilidade

Node.js >= 20 (validado em Node 24.4.1), Next.js 16.5.3, React 19.3.1, Tailwind CSS v4, GSAP 3.15.1, Vercel serverless ou servidor Node padrão.

## 16. Performance e capacidade

Páginas de conteúdo pré-renderizadas estaticamente e servidas por CDN; cache em memória LRU (até 200 passagens) no conector bíblico; fila de escrita em memória por arquivo no driver JSON; orçamento de resposta local < 50ms em leituras estáticas/JSON e timeout de 3500ms para chamadas externas opcionais.

## 17. Migração e implantação

Compatível com a v1 sem quebra de URLs. Para habilitar banco compartilhado em produção, executar `supabase/schema.sql` e configurar `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (ou `VEREDA_PG_HTTP_URL`) na Vercel; na ausência, o fallback JSON opera automaticamente.

## 18. Perguntas e suposições

Ver [spec](spec.md#suposições) e [spec](spec.md#perguntas-em-aberto).

## 19. Marcos e acompanhamento

`M1` (Base DB/Tipos) -> `M2` + `M3` + `M4` (Funcionalidades R1–R4) -> `M5` (Integração UI, Specs e Testes `AC-001`..`AC-026`) -> Gate final (`build`, `test`, `spec:verify`, `spec:audit`).

## 20. Revisão e rastreabilidade

PRD -> ADR -> TDD -> spec (`AC-001`..`AC-026`) -> tasks (`T-001`..`T-019`) -> `tests/vereda-site.test.ts` -> `.spec/verification/vereda-site.json`.

Estrutura baseada no [Technical Design Doc Creator, Tech Leads Club](https://github.com/tech-leads-club/agent-skills/blob/main/packages/skills-catalog/skills/%28creation%29/create-technical-design-doc/SKILL.md); texto e requisitos de rastreabilidade adaptados para este projeto.
