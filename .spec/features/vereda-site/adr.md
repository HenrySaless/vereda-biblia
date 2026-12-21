<!-- onp-spec:documentation-contract=v1 -->

# ADR: vereda site

> feature: vereda-site
> status: revisado

[PRD](prd.md) · [TDD](design.md) · [Spec](spec.md) · [Tarefas](tasks.md) · [Pesquisa](research.md)

## Identificação e contexto

Decisão: arquitetura híbrida estática + Route Handlers pure-TypeScript para o site Vereda v1 (`AC-001`..`AC-012`) e sua expansão v2 (`AC-013`..`AC-026`). Data: 21/12/2026.

## Restrições e regras anteriores

Preservar integralmente a Constituição base (`.spec/constituicao.md`: `P-001` e `P-002`), o design system da v1 (Next.js App Router + Tailwind CSS v4 + GSAP com `prefers-reduced-motion`), execução direta dos testes em Node.js v24 (`node --test`) com type stripping e implantação gratuita na Vercel sem dependências nativas C++ que falhem em Windows ou serverless.

## Alternativas consideradas

| Alternativa | Benefício | Custo / limitação |
|---|---|---|
| Páginas estáticas pré-renderizadas + API Route Handlers com adaptador pure-TS multi-driver (`json` / `supabase` / `postgres-http`) (escolhida) | Preserva `.next/server/app/*.html` para `readBuiltHtml`, funciona sem build nativo, suporta Supabase/Postgres HTTP em produção via env vars e fallback JSON atômico local/testes | Conexões TCP `postgresql://` tradicionais exigem endpoint HTTP SQL ou Supabase PostgREST |
| `better-sqlite3` ou `pg-native` no servidor | Driver SQL tradicional | Compilação nativa falha entre Windows/Vercel serverless e adiciona acoplamento de runtime |
| SPA pura sem API/persistência compartilhada | Sem backend | Não persiste debates, votos, promoções nem grifos entre sessões |

## Decisão e justificativa

1. **Páginas estáticas + APIs dinâmicas**: Todas as rotas HTML (`/` e as 12 seções principais, incluindo `/por-que/[slug]` via `generateStaticParams()` + `dynamicParams = true`) são pré-renderizadas no `next build`, enquanto leitura e mutação em banco ocorrem via Route Handlers (`src/app/api/**` com `export const dynamic = "force-dynamic"`).
2. **Persistência pure-TS configurável por variáveis de ambiente (`src/lib/db.ts`)**: `resolveDbConfig(env)` seleciona `supabase` (PostgREST), `postgres-http` (endpoint HTTP SQL) ou `json` (arquivo local atômico com fila mutex e fallback `os.tmpdir()` em `EROFS`/`EACCES`), sempre sem binários nativos.
3. **Leitor bíblico resiliente (`src/lib/bible-api.ts`)**: Integra `BIBLE_API_URL` / `BIBLE_API_PROVIDER` para `NVI`, `NAA`, `NAC` e `KJA` com timeout curto, cache em memória, isolamento de rede em `NODE_ENV=test` / `next build`, fallback para passagens estruturadas locais (`src/data/bible-passages.ts`) e guia resumido não-quebrável (`source: "summary"`) para os demais capítulos dos 66 livros.
4. **Doações por variáveis de ambiente (`src/lib/donations.ts`)**: Gera payload EMV Pix Copia e Cola com CRC16-CCITT e matriz QR SVG determinística, além de botões PayPal e Stripe a partir de `PIX_KEY`, `PAYPAL_ME_URL` e `STRIPE_DONATION_URL`.
5. **Navegação agrupada acessível (`src/lib/site.ts`, `Header.tsx`, `Footer.tsx`)**: Organiza as 12 áreas em 4 grupos semânticos (`Palavra`, `Entendimento`, `Formação`, `Comunhão`) mantendo todos os `<Link href="...">` no HTML SSR e ocultando menus fechados com `hidden`/`inert` fora da ordem de tabulação.

## Consequências e riscos

Ganho: zero dependências nativas, testes isoláveis via `VEREDA_DB_FILE` em `os.tmpdir()`, compatibilidade total com `node --test` e deploy serverless na Vercel. Risco: `supabase` e `postgres-http` exigem provisionamento prévio do esquema (`supabase/schema.sql`) e configuração das variáveis de ambiente no projeto Vercel; sem elas, o modo JSON local atua como fallback seguro para desenvolvimento e testes. Ver [TDD](design.md#6-riscos-e-mitigação).

## Validade, revisão e substituição

Válida para a v1 e v2 do Vereda. Revisar caso a aplicação passe a exigir autenticação individual de usuários ou busca full-text server-side sobre dezenas de milhares de debates.

## Respostas e aprovação

Baseada na entrevista inicial aprovada pelo cliente e nas especificações R1–R5 fornecidas explicitamente em 21/12/2026.
