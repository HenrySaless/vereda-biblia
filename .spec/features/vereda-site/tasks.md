<!-- onp-spec:documentation-contract=v1 -->

# Tasks: Vereda site

> feature: vereda-site

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Spec](spec.md) · [Pesquisa](research.md)

## T-001 — Base do projeto, layout e identidade visual [concluida]

- Refs: US-001, AC-001, AC-013
- Arquivos: src/app/layout.tsx, src/app/globals.css, src/app/page.tsx, src/app/not-found.tsx, src/components/Header.tsx, src/components/Footer.tsx, src/components/Logo.tsx, src/components/ThemeToggle.tsx, src/components/DailyInsight.tsx, src/components/MotionPrimitives.tsx, src/components/ui.tsx, src/lib/site.ts, src/lib/types.ts, src/app/icon.svg
- Notas: Next.js App Router + Tailwind v4; Source Serif 4 + Inter; paleta Vereda; navegação agrupada para as 12 áreas.

## T-002 — Dados e página de Bíblias grátis [concluida]

- Refs: US-002, AC-002, AC-003
- Arquivos: src/data/bibles.ts, src/lib/filter.ts, src/app/biblias/page.tsx, src/components/FilterableList.tsx, src/components/BiblesDirectory.tsx

## T-003 — Linha do tempo histórica [concluida]

- Refs: US-003, AC-004
- Arquivos: src/data/eras.ts, src/app/contexto/page.tsx, src/components/TimelineStory.tsx

## T-004 — Curiosidades e páginas de detalhe [concluida]

- Refs: US-004, US-012, AC-005, AC-006, AC-017
- Arquivos: src/data/insights.ts, src/app/por-que/page.tsx, src/app/por-que/[slug]/page.tsx, src/components/PromotedInsightsSection.tsx

## T-005 — Cursos de teologia com filtros [concluida]

- Refs: US-005, US-015, AC-007, AC-008, AC-021
- Arquivos: src/data/courses.ts, src/data/curriculum.ts, src/app/cursos/page.tsx, src/components/CoursesDirectory.tsx, src/components/CurriculumRoadmap.tsx

## T-006 — Livros com links de afiliado [concluida]

- Refs: US-006, US-016, AC-009, AC-010, AC-023
- Arquivos: src/data/books.ts, src/lib/amazon.ts, src/app/livros/page.tsx, src/components/BooksDirectory.tsx

## T-007 — Busca global [concluida]

- Refs: US-007, US-009, AC-011, AC-013
- Arquivos: src/lib/search.ts, src/components/SearchDialog.tsx

## T-008 — Página Sobre [concluida]

- Refs: US-008, AC-012
- Arquivos: src/app/sobre/page.tsx

## T-009 — Adaptador de banco pure-TypeScript configurável por variáveis de ambiente [concluida]

- Refs: US-010, AC-014
- Arquivos: src/lib/db.ts
- Notas: Suporta drivers json, supabase (PostgREST) e postgres-http sem dependências binárias nativas; esquema SQL em supabase/schema.sql e env vars em .env.example.

## T-010 — Comunidade de debates, votos up e promoção para Por quê? [concluida]

- Refs: US-011, AC-015, AC-016
- Arquivos: src/lib/community.ts, src/data/community-seed.ts, src/app/api/community/route.ts, src/app/api/community/[id]/vote/route.ts, src/app/api/community/[id]/stance/route.ts, src/components/CommunityBoard.tsx, src/app/comunidade/page.tsx

## T-011 — Leitor bíblico no site (NVI, NAA, NAC, KJA), grifos e BibleProject Português [concluida]

- Refs: US-013, AC-018, AC-019
- Arquivos: src/data/bible-catalog.ts, src/data/bible-passages.ts, src/data/bibleproject-videos.ts, src/lib/bible-api.ts, src/app/api/bible/books/route.ts, src/app/api/bible/passage/route.ts, src/app/api/highlights/route.ts, src/components/BibleReader.tsx

## T-012 — Devocional Clássica (365 dias, ordem cronológica e personalizado) [concluida]

- Refs: US-014, AC-020
- Arquivos: src/data/devotionals.ts, src/components/DevotionalPlanner.tsx, src/app/devocional/page.tsx

## T-013 — Grandes Pregações (estilo facul.dev/pt/talks + JesusCopy) [concluida]

- Refs: US-016, AC-022
- Arquivos: src/data/talks.ts, src/components/TalksDirectory.tsx, src/app/pregacoes/page.tsx

## T-014 — Apoie o projeto (Pix, PayPal e Stripe) [concluida]

- Refs: US-017, AC-024
- Arquivos: src/lib/donations.ts, src/components/SupportClient.tsx, src/app/apoie/page.tsx

## T-015 — Igrejas Próximas (geolocalização, filtros e células) [concluida]

- Refs: US-018, AC-025
- Arquivos: src/data/churches.ts, src/lib/churches.ts, src/lib/churches-nearby.ts, src/app/api/churches/nearby/route.ts, src/components/ChurchesDirectory.tsx, src/app/igrejas/page.tsx

## T-016 — Eventos Nacionais por região do Brasil [concluida]

- Refs: US-019, AC-026
- Arquivos: src/data/events.ts, src/components/EventsDirectory.tsx, src/app/eventos/page.tsx

## Documentos relacionados

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Spec](spec.md) · [Pesquisa](research.md)
