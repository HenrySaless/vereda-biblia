import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import { bibles } from "../src/data/bibles.ts";
import { books } from "../src/data/books.ts";
import { courses } from "../src/data/courses.ts";
import { eras } from "../src/data/eras.ts";
import { getInsight, insights } from "../src/data/insights.ts";
import { AFFILIATE_REL, amazonLink } from "../src/lib/amazon.ts";
import { filterItems } from "../src/lib/filter.ts";
import { buildIndex, search } from "../src/lib/search.ts";

const APP_HTML_DIR = path.resolve(process.cwd(), ".next/server/app");

function readBuiltHtml(route: string): string {
  const file = route === "/" ? "index.html" : `${route.replace(/^\//, "")}.html`;
  const full = path.join(APP_HTML_DIR, file);
  assert.ok(existsSync(full), `HTML pré-renderizado não encontrado em ${full}. Rode 'npm run build' antes dos testes.`);
  return readFileSync(full, "utf8");
}

test("@spec:AC-001 Página inicial mostra a marca Vereda e links para todas as áreas", () => {
  const html = readBuiltHtml("/");
  assert.match(html, /Vereda/);
  for (const href of ["/biblias", "/contexto", "/por-que", "/cursos", "/livros", "/sobre"]) {
    assert.ok(html.includes(`href="${href}"`), `Link ausente na página inicial: ${href}`);
  }
});

test("@spec:AC-002 Lista de Bíblias gratuitas tem pelo menos 12 recursos verificáveis", () => {
  assert.ok(bibles.length >= 12, `Esperado >= 12 bíblias, obtido ${bibles.length}`);
  for (const b of bibles) {
    assert.ok(b.name.trim().length > 0);
    assert.match(b.url, /^https:\/\//);
    assert.ok(b.platforms.length > 0);
    assert.ok(b.languages.length > 0);
    assert.ok(b.features.length > 0);
    assert.equal(b.free, true);
  }
});

test("@spec:AC-003 Filtro por plataforma Android retorna apenas recursos disponíveis no Android", () => {
  const result = filterItems(bibles, { platforms: ["Android"] }, { platforms: (b) => b.platforms });
  assert.ok(result.length > 0);
  assert.ok(result.length < bibles.length);
  for (const b of result) {
    assert.ok(b.platforms.includes("Android"), `${b.name} não deveria aparecer no filtro Android`);
  }
});

test("@spec:AC-004 Linha do tempo tem pelo menos 8 épocas em ordem cronológica com referências", () => {
  assert.ok(eras.length >= 8, `Esperado >= 8 épocas, obtido ${eras.length}`);
  for (let i = 0; i < eras.length; i++) {
    const era = eras[i];
    assert.ok(era.period.length > 0);
    assert.ok(era.setting.length > 0);
    assert.ok(era.books.length > 0);
    assert.ok(era.references.length > 0);
    if (i > 0) {
      assert.ok(era.order > eras[i - 1].order, `Ordem incorreta em ${era.name}`);
      assert.ok(era.startYear >= eras[i - 1].startYear, `Cronologia incorreta em ${era.name}`);
    }
  }
});

test("@spec:AC-005 Página Por quê? tem pelo menos 10 curiosidades com referências e consenso", () => {
  assert.ok(insights.length >= 10, `Esperado >= 10 curiosidades, obtido ${insights.length}`);
  const validConsensus = new Set(["Consenso", "Amplamente aceito", "Debatido"]);
  for (const item of insights) {
    assert.ok(item.short.trim().length > 0);
    assert.ok(item.references.length > 0);
    assert.ok(validConsensus.has(item.consensus));
  }
});

test("@spec:AC-006 Página dos cantos do galo explica Marcos 14:30 e João 21:15-17", () => {
  const galo = getInsight("cantos-do-galo");
  assert.ok(galo, "Curiosidade 'cantos-do-galo' não encontrada");
  const html = readBuiltHtml("/por-que/cantos-do-galo");
  assert.match(html, /Marcos 14:30/);
  assert.match(html, /João 21:15-17/);
});

test("@spec:AC-007 Cursos de teologia têm pelo menos 12 cursos gratuitos com metadados completos", () => {
  assert.ok(courses.length >= 12, `Esperado >= 12 cursos, obtido ${courses.length}`);
  for (const c of courses) {
    assert.match(c.url, /^https:\/\//);
    assert.ok(c.area.length > 0);
    assert.ok(c.language.length > 0);
    assert.ok(c.level.length > 0);
    assert.ok(c.formats.length > 0);
    assert.ok(c.certificate.length > 0);
  }
});

test("@spec:AC-008 Filtros combinados em Cursos (Línguas originais + Inglês) retornam só os que atendem ambos", () => {
  const result = filterItems(
    courses,
    { area: ["Línguas originais"], language: ["Inglês"] },
    { area: (c) => c.area, language: (c) => c.language },
  );
  assert.ok(result.length > 0);
  for (const c of result) {
    assert.equal(c.area, "Línguas originais");
    assert.equal(c.language, "Inglês");
  }
});

test("@spec:AC-009 Links de livros levam à Amazon Brasil com tag de associado e rel patrocinado", () => {
  const url = amazonLink({ title: "Cristianismo Puro e Simples", author: "C.S. Lewis" }, "vereda-20");
  const parsed = new URL(url);
  assert.equal(parsed.hostname, "www.amazon.com.br");
  assert.equal(parsed.searchParams.get("tag"), "vereda-20");
  assert.match(parsed.searchParams.get("k") ?? "", /C\.S\. Lewis/);
  assert.match(AFFILIATE_REL, /\bsponsored\b/);
  const html = readBuiltHtml("/livros");
  assert.ok(html.includes('rel="sponsored nofollow noopener noreferrer"'));
});

test("@spec:AC-010 Página de Livros inclui C.S. Lewis, Billy Graham e aviso de afiliado", () => {
  assert.ok(books.some((b) => b.author === "C.S. Lewis"));
  assert.ok(books.some((b) => b.author === "Billy Graham"));
  const html = readBuiltHtml("/livros");
  assert.match(html, /C\.S\. Lewis/);
  assert.match(html, /Billy Graham/);
  assert.match(html, /afiliado/i);
});

test("@spec:AC-011 Busca global por 'galo' retorna a curiosidade dos cantos do galo com link", () => {
  const index = buildIndex();
  const hits = search(index, "galo");
  assert.ok(hits.length > 0);
  assert.ok(hits.some((h) => h.href === "/por-que/cantos-do-galo"));
});

test("@spec:AC-012 Página Sobre explica critérios de curadoria e links de afiliado", () => {
  const html = readBuiltHtml("/sobre");
  assert.match(html, /Critérios de curadoria/i);
  assert.match(html, /afiliado/i);
});
