<!-- onp-spec:documentation-contract=v1 -->

# Tasks: Vereda site

> feature: vereda-site

## T-001 — Base do projeto, layout e identidade visual [concluida]

- Refs: US-001, AC-001
- Arquivos: src/app/layout.tsx, src/app/globals.css, src/app/page.tsx, src/app/not-found.tsx, src/components/Header.tsx, src/components/Footer.tsx, src/components/Logo.tsx, src/components/ThemeToggle.tsx, src/components/DailyInsight.tsx, src/components/MotionPrimitives.tsx, src/components/ui.tsx, src/lib/site.ts, src/lib/types.ts, src/app/icon.svg
- Notas: Next.js App Router + Tailwind v4; Source Serif 4 + Inter; paleta Vereda.

## T-002 — Dados e página de Bíblias grátis [concluida]

- Refs: US-002, AC-002, AC-003
- Arquivos: src/data/bibles.ts, src/lib/filter.ts, src/app/biblias/page.tsx, src/components/FilterableList.tsx, src/components/BiblesDirectory.tsx

## T-003 — Linha do tempo histórica [concluida]

- Refs: US-003, AC-004
- Arquivos: src/data/eras.ts, src/app/contexto/page.tsx, src/components/TimelineStory.tsx

## T-004 — Curiosidades e páginas de detalhe [concluida]

- Refs: US-004, AC-005, AC-006
- Arquivos: src/data/insights.ts, src/app/por-que/page.tsx, src/app/por-que/[slug]/page.tsx

## T-005 — Cursos de teologia com filtros [concluida]

- Refs: US-005, AC-007, AC-008
- Arquivos: src/data/courses.ts, src/app/cursos/page.tsx, src/components/CoursesDirectory.tsx

## T-006 — Livros com links de afiliado [concluida]

- Refs: US-006, AC-009, AC-010
- Arquivos: src/data/books.ts, src/lib/amazon.ts, src/app/livros/page.tsx, src/components/BooksDirectory.tsx

## T-007 — Busca global [concluida]

- Refs: US-007, AC-011
- Arquivos: src/lib/search.ts, src/components/SearchDialog.tsx

## T-008 — Página Sobre [concluida]

- Refs: US-008, AC-012
- Arquivos: src/app/sobre/page.tsx

## Documentos relacionados

[PRD](prd.md) · [ADR](adr.md) · [TDD](design.md) · [Spec](spec.md) · [Pesquisa](research.md)
