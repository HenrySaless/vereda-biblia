import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { SUPPORTED_VERSIONS, bibleCatalog } from "../src/data/bible-catalog.ts";
import { getVideosForBook } from "../src/data/bibleproject-videos.ts";
import { bibles } from "../src/data/bibles.ts";
import { books } from "../src/data/books.ts";
import { churches } from "../src/data/churches.ts";
import { seedCommunityQuestions } from "../src/data/community-seed.ts";
import { courses } from "../src/data/courses.ts";
import { curriculumStages, getStageCourses } from "../src/data/curriculum.ts";
import {
  chronologicalBlocks,
  generateCustomDevotional,
  getDevotionalDay,
} from "../src/data/devotionals.ts";
import { eras } from "../src/data/eras.ts";
import { nationalEvents, regionOrder } from "../src/data/events.ts";
import { getInsight, insights, pentecostalSlugs } from "../src/data/insights.ts";
import { talks } from "../src/data/talks.ts";
import { AFFILIATE_REL, amazonLink } from "../src/lib/amazon.ts";
import {
  BibleApiValidationError,
  clearBibleApiCache,
  fetchBiblePassage,
  validatePassageInput,
} from "../src/lib/bible-api.ts";
import {
  CHURCHES_PER_PAGE,
  filterChurches,
  haversineKm,
  paginateChurches,
  sortChurchesByDistance,
} from "../src/lib/churches.ts";
import {
  STANCE_LABELS,
  addCommunityStance,
  createCommunityQuestion,
  evaluatePromotion,
  filterAndSortQuestions,
  getPromotedQuestionBySlug,
  listCommunityQuestions,
  upvoteCommunityQuestion,
  validateNewQuestion,
  validateStance,
} from "../src/lib/community.ts";
import {
  createDbAdapter,
  resetDbCache,
  resolveDbConfig,
} from "../src/lib/db.ts";
import {
  buildPixPayload,
  crc16Ccitt,
  getDonationConfig,
} from "../src/lib/donations.ts";
import { filterItems } from "../src/lib/filter.ts";
import { buildIndex, search } from "../src/lib/search.ts";
import { NAV, NAV_GROUPS } from "../src/lib/site.ts";

const APP_HTML_DIR = path.resolve(process.cwd(), ".next/server/app");

function readBuiltHtml(route: string): string {
  const file = route === "/" ? "index.html" : `${route.replace(/^\//, "")}.html`;
  const full = path.join(APP_HTML_DIR, file);
  assert.ok(existsSync(full), `HTML pré-renderizado não encontrado em ${full}. Rode 'npm run build' antes dos testes.`);
  return readFileSync(full, "utf8");
}

function makeTempDbEnv(extra: Record<string, string> = {}): {
  tmpDir: string;
  dbFile: string;
  env: NodeJS.ProcessEnv;
} {
  const tmpDir = mkdtempSync(path.join(os.tmpdir(), "vereda-test-"));
  const dbFile = path.join(tmpDir, "vereda.json");
  return {
    tmpDir,
    dbFile,
    env: {
      ...process.env,
      VEREDA_DB_DRIVER: "json",
      VEREDA_DB_FILE: dbFile,
      SUPABASE_URL: "",
      SUPABASE_SERVICE_ROLE_KEY: "",
      VEREDA_PG_HTTP_URL: "",
      DATABASE_URL: "",
      ...extra,
    },
  };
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

test("@spec:AC-013 Novas rotas na navegação, busca global, HTML pré-renderizado e identidade visual preservada", () => {
  const newRoutes = ["/comunidade", "/devocional", "/pregacoes", "/apoie", "/igrejas", "/eventos"];
  const allRoutes = [
    "/biblias",
    "/contexto",
    "/por-que",
    "/cursos",
    "/livros",
    "/sobre",
    ...newRoutes,
  ];

  assert.equal(NAV_GROUPS.length, 4);
  for (const href of allRoutes) {
    assert.ok(NAV.some((item) => item.href === href), `Rota ausente em NAV: ${href}`);
  }

  const homeHtml = readBuiltHtml("/");
  for (const href of allRoutes) {
    assert.ok(homeHtml.includes(`href="${href}"`), `Link ausente no HTML da Home: ${href}`);
  }

  for (const route of newRoutes) {
    const html = readBuiltHtml(route);
    assert.match(html, /Vereda/);
    assert.ok(html.includes('href="/comunidade"'));
  }

  const globalsCss = readFileSync(path.resolve(process.cwd(), "src/app/globals.css"), "utf8");
  for (const token of ["#173b35", "#9aae9a", "#c39a55", "#b96f50", "#f6f2e9", "prefers-reduced-motion"]) {
    assert.ok(
      globalsCss.toLowerCase().includes(token),
      `Token visual/acessibilidade ausente em globals.css: ${token}`,
    );
  }
  const layoutSrc = readFileSync(path.resolve(process.cwd(), "src/app/layout.tsx"), "utf8");
  assert.match(layoutSrc, /Source_Serif_4/);
  assert.match(layoutSrc, /Inter/);

  const index = buildIndex();
  assert.ok(search(index, "dunamis").some((h) => h.href.startsWith("/eventos")));
  assert.ok(search(index, "devocional").some((h) => h.href.startsWith("/devocional")));
  assert.ok(search(index, "celula").some((h) => h.href.startsWith("/igrejas")));
  assert.ok(search(index, "pix").some((h) => h.href.startsWith("/apoie")));
});

test("@spec:AC-014 Persistência pure-TS resolve drivers via variáveis de ambiente e grava atomicamente em arquivo isolado", async () => {
  const supaCfg = resolveDbConfig({
    VEREDA_DB_DRIVER: "auto",
    SUPABASE_URL: "https://example.supabase.co/",
    SUPABASE_SERVICE_ROLE_KEY: "test-role-key",
  });
  assert.equal(supaCfg.driver, "supabase");
  if (supaCfg.driver === "supabase") {
    assert.equal(supaCfg.url, "https://example.supabase.co");
  }

  assert.throws(
    () => resolveDbConfig({ VEREDA_DB_DRIVER: "supabase" }),
    /SUPABASE_URL/,
  );

  const pgHttpCfg = resolveDbConfig({
    VEREDA_DB_DRIVER: "postgres-http",
    VEREDA_PG_HTTP_URL: "https://pg-http.example.com/sql",
    VEREDA_PG_HTTP_TOKEN: "pg-token",
  });
  assert.equal(pgHttpCfg.driver, "postgres-http");

  assert.throws(
    () => resolveDbConfig({ VEREDA_DB_DRIVER: "postgres-http" }),
    /VEREDA_PG_HTTP_URL/,
  );

  const { tmpDir, dbFile, env } = makeTempDbEnv();
  try {
    resetDbCache();
    const tcpFallbackCfg = resolveDbConfig({
      VEREDA_DB_DRIVER: "auto",
      DATABASE_URL: "postgresql://user:pass@localhost:5432/vereda",
      VEREDA_DB_FILE: dbFile,
    });
    assert.equal(tcpFallbackCfg.driver, "json");

    const db = createDbAdapter(env);
    assert.equal(db.driver, "json");
    await db.ensureSeeded(seedCommunityQuestions);

    const initial = await db.listQuestions();
    assert.ok(initial.length >= seedCommunityQuestions.length);

    const created = await db.createQuestion({
      question: "Como aplicar Atos 2:42 na vida diária da igreja?",
      context: "Teste de persistência atômica em arquivo temporário.",
      authorName: "Tester",
      tags: ["Igreja"],
      references: ["Atos 2:42"],
    });
    assert.ok(created.id);

    await Promise.all([
      db.recordUpvote(created.id, "voter-1"),
      db.recordUpvote(created.id, "voter-2"),
      db.recordUpvote(created.id, "voter-2"),
    ]);

    const fetched = await db.getQuestionById(created.id);
    assert.ok(fetched);
    assert.equal(fetched.upvotes, 2);
    assert.deepEqual(fetched.voterIds.sort(), ["voter-1", "voter-2"]);
    assert.ok(existsSync(dbFile), "Arquivo DB isolado deve existir em os.tmpdir()");
  } finally {
    resetDbCache();
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("@spec:AC-015 Comunidade cria perguntas, busca sem acento, registra votos up e valida 3 posicionamentos", async () => {
  assert.equal(STANCE_LABELS.agree, "Concordo totalmente");
  assert.equal(STANCE_LABELS.partial, "Concordo em partes");
  assert.equal(STANCE_LABELS.disagree, "Discordo");

  assert.equal(validateNewQuestion({ question: "Curta" }).ok, false);
  assert.equal(validateStance({ stance: "partial", explanation: "" }).ok, false);
  assert.equal(
    validateStance({ stance: "partial", explanation: "Concordo com a base, mas divirjo na aplicação." }).ok,
    true,
  );
  assert.equal(validateStance({ stance: "disagree" }).ok, true);

  const { tmpDir, env } = makeTempDbEnv({
    VEREDA_PROMOTE_MIN_UPVOTES: "50",
    VEREDA_PROMOTE_MIN_FREQUENCY: "50",
  });

  try {
    resetDbCache();
    const qValidation = validateNewQuestion({
      question: "Qual o papel do jejum na oração comunitária em Atos 13?",
      context: "Debate sobre oração, direção do Espírito Santo e jejum bíblico.",
      authorName: "Lucas",
      tags: ["Jejum", "Oração"],
      references: ["Atos 13:2-3"],
    });
    assert.equal(qValidation.ok, true);
    if (!qValidation.ok) return;

    const created = await createCommunityQuestion(qValidation.data, env);
    assert.equal(created.upvotes, 1);

    const searchResult = await listCommunityQuestions({ q: "oracao comunitaria", sort: "recent" }, env);
    assert.ok(searchResult.items.some((item) => item.id === created.id));

    const vote1 = await upvoteCommunityQuestion(created.id, "user-a", env);
    const vote2 = await upvoteCommunityQuestion(created.id, "user-a", env);
    assert.equal(vote1?.upvotes, 2);
    assert.equal(vote2?.upvotes, 2, "Mesmo voterId não deve duplicar upvote");

    const stanceAgree = validateStance({ stance: "agree", authorName: "Ana" });
    const stancePartial = validateStance({
      stance: "partial",
      explanation: "Concordo com a prática, mas divirjo sobre a frequência semanal.",
      authorName: "Bruno",
    });
    const stanceDisagree = validateStance({
      stance: "disagree",
      authorName: "Carla",
    });
    assert.ok(stanceAgree.ok && stancePartial.ok && stanceDisagree.ok);

    await addCommunityStance(created.id, stanceAgree.data, env);
    await addCommunityStance(created.id, stancePartial.data, env);
    const afterDisagree = await addCommunityStance(created.id, stanceDisagree.data, env);

    assert.ok(afterDisagree);
    assert.deepEqual(afterDisagree.item.stanceCounts, {
      agree: 1,
      partial: 1,
      disagree: 1,
    });

    const filteredTop = filterAndSortQuestions([afterDisagree.item], { filter: "active", sort: "debated" });
    assert.equal(filteredTop.length, 1);
  } finally {
    resetDbCache();
    rmSync(tmpDir, { recursive: true, force: true });
  }

  const comunidadeHtml = readBuiltHtml("/comunidade");
  assert.match(comunidadeHtml, /Concordo totalmente/);
  assert.match(comunidadeHtml, /Concordo em partes/);
  assert.match(comunidadeHtml, /Discordo/);
});

test("@spec:AC-016 Promoção automática da Comunidade para Por quê? exige relevância e frequência mínimas", async () => {
  const { tmpDir, env } = makeTempDbEnv({
    VEREDA_PROMOTE_MIN_UPVOTES: "3",
    VEREDA_PROMOTE_MIN_FREQUENCY: "2",
  });

  try {
    resetDbCache();
    const created = await createCommunityQuestion(
      {
        question: "Qual o significado bíblico da unidade do corpo em Efésios 4?",
        context: "Tema isolado para verificar os limiares exatos de promoção.",
        authorName: "Marcos",
        tags: ["ZetaUnicaTagTeste"],
        references: ["Efésios 4:1-6"],
      },
      env,
    );
    assert.equal(created.promoted, false);

    const afterVote1 = await upvoteCommunityQuestion(created.id, "v1", env);
    assert.equal(afterVote1?.upvotes, 2);
    assert.equal(afterVote1?.promoted, false);

    const afterVote2 = await upvoteCommunityQuestion(created.id, "v2", env);
    assert.equal(afterVote2?.upvotes, 3);
    assert.equal(afterVote2?.promoted, false, "Não deve promover antes de atingir frequência mínima");

    const checkPure = evaluatePromotion(afterVote2!, [afterVote2!], env);
    assert.equal(checkPure.shouldPromote, false);

    await addCommunityStance(created.id, { stance: "agree", authorName: "Paulo" }, env);
    const secondStance = await addCommunityStance(
      created.id,
      {
        stance: "partial",
        explanation: "Concordo com a unidade doutrinária, divirjo na forma organizacional.",
        authorName: "Sara",
      },
      env,
    );

    assert.ok(secondStance);
    assert.equal(secondStance.item.promoted, true);
    assert.ok(secondStance.item.promotedAt);

    const promoted = await getPromotedQuestionBySlug(created.slug, env);
    assert.ok(promoted);
    assert.equal(promoted.id, created.id);
    assert.equal(promoted.promoted, true);
  } finally {
    resetDbCache();
    rmSync(tmpDir, { recursive: true, force: true });
  }

  for (const routeRelPath of [
    "src/app/api/community/route.ts",
    "src/app/api/community/[id]/vote/route.ts",
    "src/app/api/community/[id]/stance/route.ts",
  ]) {
    const routeSrc = readFileSync(path.resolve(process.cwd(), routeRelPath), "utf8");
    assert.match(
      routeSrc,
      /import\s*\{\s*revalidatePath\s*\}\s*from\s*["']next\/cache["']/,
      `${routeRelPath} deve importar revalidatePath de next/cache`,
    );
    assert.match(
      routeSrc,
      /revalidatePath\(\s*["']\/por-que["']\s*\)/,
      `${routeRelPath} deve revalidar /por-que após mutação`,
    );
    assert.match(
      routeSrc,
      /revalidatePath\(\s*`\/por-que\/\$\{[^}]+\}`\s*\)/,
      `${routeRelPath} deve revalidar /por-que/\${slug} após mutação`,
    );
  }
});

test("@spec:AC-017 Página Por quê? traz teologia pentecostal (Bola de Neve / Ap. Rina / JesusCopy) e seção promovida", () => {
  const requiredSlugs = [
    "batismo-no-espirito-santo-e-dons",
    "cultura-tribos-e-evangelho",
    "vida-no-altar-e-discipulado",
    "copia-de-jesus-na-geracao-atual",
    "cura-jejum-e-oracao-de-fe",
  ];
  for (const slug of requiredSlugs) {
    assert.ok(pentecostalSlugs.has(slug), `Slug pentecostal ausente: ${slug}`);
    const item = getInsight(slug);
    assert.ok(item, `Insight pentecostal não encontrado: ${slug}`);
    assert.ok(item.references.length > 0);
  }

  const porQueHtml = readBuiltHtml("/por-que");
  assert.match(porQueHtml, /Teologia Pentecostal/i);
  assert.match(porQueHtml, /Espírito Santo/i);
  assert.match(porQueHtml, /Promovidas pela Comunidade/i);

  const batismoHtml = readBuiltHtml("/por-que/batismo-no-espirito-santo-e-dons");
  assert.match(batismoHtml, /Atos 2:1-4/);
  assert.match(batismoHtml, /1 Coríntios 12:1-11/);
});

test("@spec:AC-018 Leitor bíblico suporta NVI, NAA, NAC e KJA offline com BibleProject Português lado a lado", async () => {
  assert.deepEqual([...SUPPORTED_VERSIONS], ["NVI", "NAA", "NAC", "KJA"]);
  assert.equal(bibleCatalog.length, 66);
  assert.equal(bibleCatalog.filter((b) => b.testament === "AT").length, 39);
  assert.equal(bibleCatalog.filter((b) => b.testament === "NT").length, 27);

  clearBibleApiCache();
  const offlineEnv: NodeJS.ProcessEnv = {
    ...process.env,
    NODE_ENV: "test",
    BIBLE_API_PROVIDER: "local",
  };

  for (const version of SUPPORTED_VERSIONS) {
    const res = await fetchBiblePassage({ version, book: "jo", chapter: 3 }, offlineEnv);
    assert.equal(res.source, "local");
    assert.equal(res.passage.version, version);
    assert.equal(res.passage.book, "jo");
    assert.equal(res.passage.chapter, 3);
    assert.ok(res.passage.verses.length > 0);
  }

  const summaryRes = await fetchBiblePassage({ version: "NVI", book: "ob", chapter: 1 }, offlineEnv);
  assert.equal(summaryRes.source, "summary");
  assert.ok(summaryRes.notice && summaryRes.notice.length > 10);
  assert.ok(summaryRes.passage.verses.length > 0);

  assert.throws(
    () => validatePassageInput({ version: "INVALIDA", book: "jo", chapter: 3 }),
    BibleApiValidationError,
  );
  assert.throws(
    () => validatePassageInput({ version: "NVI", book: "jo", chapter: 999 }),
    BibleApiValidationError,
  );

  for (const bookId of ["gn", "jo", "ob"]) {
    const videos = getVideosForBook(bookId, 1);
    assert.ok(videos.length > 0, `Sem vídeos BibleProject para ${bookId}`);
    for (const video of videos) {
      assert.match(video.embedUrl, /^https:\/\/www\.youtube-nocookie\.com\/embed\//);
      assert.match(video.playlistUrl, /^https:\/\/www\.youtube\.com\//);
    }
  }
  const mt13 = getVideosForBook("mt", 13);
  const mt14 = getVideosForBook("mt", 14);
  assert.equal(mt13[0].id, "bp-mt-1");
  assert.equal(mt14[0].id, "bp-mt-2");
  const fallbackSearch = getVideosForBook("livro-inexistente", 1);
  assert.equal(fallbackSearch[0].isSearchFallback, true);
  assert.match(fallbackSearch[0].youtubeUrl, /youtube\.com\/results\?search_query=/);

  const bibliasHtml = readBuiltHtml("/biblias");
  for (const version of SUPPORTED_VERSIONS) {
    assert.ok(bibliasHtml.includes(version), `Versão ${version} ausente em /biblias`);
  }
  assert.match(bibliasHtml, /BibleProject Português/);
  assert.match(bibliasHtml, /Apps e sites gratuitos/i);
});

test("@spec:AC-019 Grifos de versículo inteiro e palavra específica persistem no banco via variáveis de ambiente", async () => {
  const { tmpDir, env } = makeTempDbEnv();

  try {
    resetDbCache();
    const db = createDbAdapter(env);

    const verseHighlight = await db.upsertHighlight({
      id: "hl-verse-1",
      readerId: "reader-test",
      version: "NVI",
      book: "jo",
      chapter: 3,
      verse: 16,
      scope: "verse",
      color: "gold",
      createdAt: "2026-12-21T12:00:00.000Z",
    });
    assert.equal(verseHighlight.scope, "verse");

    const wordHighlight = await db.upsertHighlight({
      id: "hl-word-1",
      readerId: "reader-test",
      version: "NVI",
      book: "jo",
      chapter: 3,
      verse: 16,
      scope: "word",
      color: "sage",
      wordIndex: 1,
      wordText: "Deus",
      createdAt: "2026-12-21T12:01:00.000Z",
    });
    assert.equal(wordHighlight.scope, "word");
    assert.equal(wordHighlight.wordText, "Deus");

    const listed = await db.listHighlights({
      readerId: "reader-test",
      version: "NVI",
      book: "jo",
      chapter: 3,
    });
    assert.equal(listed.length, 2);
    assert.ok(listed.some((h) => h.id === "hl-verse-1" && h.scope === "verse"));
    assert.ok(listed.some((h) => h.id === "hl-word-1" && h.scope === "word" && h.wordIndex === 1));

    const deleted = await db.deleteHighlight("hl-word-1");
    assert.equal(deleted, true);
    assert.equal(await db.deleteHighlight("hl-inexistente"), false);

    const remaining = await db.listHighlights({ readerId: "reader-test" });
    assert.equal(remaining.length, 1);
    assert.equal(remaining[0].id, "hl-verse-1");
  } finally {
    resetDbCache();
    rmSync(tmpDir, { recursive: true, force: true });
  }

  const bibliasHtml = readBuiltHtml("/biblias");
  assert.match(bibliasHtml, /Grifar versículo/);
  assert.match(bibliasHtml, /Grifar palavra/);

  const highlightsRouteSrc = readFileSync(
    path.resolve(process.cwd(), "src/app/api/highlights/route.ts"),
    "utf8",
  );
  const status500Matches = highlightsRouteSrc.match(/\{\s*status:\s*500\s*\}/g) ?? [];
  assert.ok(
    status500Matches.length >= 3,
    `src/app/api/highlights/route.ts deve tratar falhas de DB com HTTP 500 em GET, POST e DELETE (encontrado ${status500Matches.length})`,
  );
});

test("@spec:AC-020 Devocional Clássica oferece 365 dias, ordem cronológica e plano personalizado", () => {
  for (const dayInput of [1, 150, 365]) {
    const day = getDevotionalDay(dayInput);
    assert.equal(day.day, dayInput);
    assert.ok(day.title.length > 0);
    assert.ok(day.meditation.length > 0);
    assert.ok(day.prayer.length > 0);
    assert.match(day.readerHref, /^\/biblias\?book=/);
  }
  assert.equal(getDevotionalDay(0).day, 1);
  assert.equal(getDevotionalDay(999).day, 365);

  assert.ok(chronologicalBlocks.length >= 6);
  for (let i = 0; i < chronologicalBlocks.length; i++) {
    const block = chronologicalBlocks[i];
    assert.ok(block.readings.length > 0);
    for (const r of block.readings) {
      assert.match(r.readerHref, /^\/biblias\?book=/);
    }
    if (i > 0) {
      assert.ok(block.order > chronologicalBlocks[i - 1].order);
    }
  }

  const custom = generateCustomDevotional({
    theme: "Vida no Espírito e oração",
    duration: 14,
    pace: "Profundo",
  });
  assert.equal(custom.entries.length, 14);
  for (const entry of custom.entries) {
    assert.ok(entry.meditation.length > 0);
    assert.ok(entry.practice.length > 0);
    assert.match(entry.readerHref, /^\/biblias\?book=/);
  }

  const html = readBuiltHtml("/devocional");
  assert.match(html, /365 dias/i);
  assert.match(html, /ordem cronológica/i);
  assert.match(html, /personalizado/i);
});

test("@spec:AC-021 Cursos apresentam trilha sequencial estilo facul.dev/cs-curriculum e formações JesusCopy", () => {
  assert.ok(curriculumStages.length >= 6);
  for (let i = 0; i < curriculumStages.length; i++) {
    const stage = curriculumStages[i];
    assert.ok(stage.whatYouLearn.length > 0);
    assert.ok(stage.prerequisites.length > 0);
    const stageCourses = getStageCourses(stage, courses);
    assert.ok(stageCourses.length > 0, `Etapa ${stage.id} sem cursos recomendados`);
    if (i > 0) {
      assert.ok(stage.order > curriculumStages[i - 1].order);
    }
  }

  const jesusCopyCourses = courses.filter((c) => /JesusCopy/i.test(`${c.title} ${c.provider}`));
  assert.ok(jesusCopyCourses.length > 0, "Cursos do JesusCopy não encontrados");
  for (const jc of jesusCopyCourses) {
    assert.ok(typeof jc.stageOrder === "number");
    assert.ok(Array.isArray(jc.prerequisites) && jc.prerequisites.length > 0);
  }

  const html = readBuiltHtml("/cursos");
  assert.match(html, /Trilha sequencial/i);
  assert.match(html, /Pré-requisitos/i);
  assert.match(html, /JesusCopy/);
});

test("@spec:AC-022 Grandes Pregações reúne pregações nacionais, internacionais e do JesusCopy", () => {
  assert.ok(talks.length >= 12);
  assert.ok(talks.some((t) => t.origin === "Nacional"));
  assert.ok(talks.some((t) => t.origin === "Internacional"));
  assert.ok(talks.some((t) => /JesusCopy/i.test(t.ministry)));
  assert.ok(talks.some((t) => /Rina/i.test(t.speaker)));
  assert.ok(talks.some((t) => /Billy Graham/i.test(t.speaker)));
  assert.ok(talks.some((t) => /Tim Keller/i.test(t.speaker)));

  for (const talk of talks) {
    assert.match(talk.url, /^https:\/\//);
    assert.ok(talk.scriptureRefs.length > 0);
    assert.ok(talk.summary.trim().length > 0);
  }

  const html = readBuiltHtml("/pregacoes");
  assert.match(html, /Grandes pregações/i);
  assert.match(html, /JesusCopy/);
  assert.match(html, /Billy Graham/);
  assert.match(html, /Tim Keller/);
});

test("@spec:AC-023 Página de Livros inclui títulos do JesusCopy preservando tag Amazon e rel patrocinado", () => {
  const jesusCopyBooks = books.filter((b) => /JesusCopy/i.test(`${b.title} ${b.author}`));
  assert.ok(jesusCopyBooks.length > 0, "Livros do JesusCopy ausentes em books.ts");

  const jcUrl = amazonLink(jesusCopyBooks[0], "vereda-jc-20");
  const parsed = new URL(jcUrl);
  assert.equal(parsed.hostname, "www.amazon.com.br");
  assert.equal(parsed.searchParams.get("tag"), "vereda-jc-20");
  assert.equal(AFFILIATE_REL, "sponsored nofollow noopener noreferrer");

  const html = readBuiltHtml("/livros");
  assert.match(html, /JesusCopy/);
  assert.ok(html.includes('rel="sponsored nofollow noopener noreferrer"'));
});

test("@spec:AC-024 Apoie o projeto suporta Pix (EMV CRC16-CCITT), PayPal e Stripe via variáveis de ambiente", () => {
  const config = getDonationConfig({
    PIX_KEY: "contato@veredabiblia.org",
    PIX_RECEIVER_NAME: "Vereda Biblia em Contexto",
    PIX_CITY: "Sao Paulo",
    PAYPAL_ME_URL: "https://paypal.me/veredabiblia",
    STRIPE_DONATION_URL: "https://buy.stripe.com/test_vereda",
  });

  assert.equal(config.pix.enabled, true);
  assert.ok(config.pix.payload.startsWith("000201"));
  assert.ok(config.pix.payload.includes("br.gov.bcb.pix"));
  const bodyWithoutCrc = config.pix.payload.slice(0, -4);
  const crc = config.pix.payload.slice(-4);
  assert.equal(crc, crc16Ccitt(bodyWithoutCrc));
  assert.equal(config.pix.qrMatrix.length, 25);

  const emptyPayload = buildPixPayload({ pixKey: "   " });
  assert.equal(emptyPayload, "");

  assert.equal(config.paypal.enabled, true);
  assert.equal(config.stripe.enabled, true);

  const insecureConfig = getDonationConfig({
    PAYPAL_ME_URL: "http://insecure.example.com",
    STRIPE_DONATION_URL: "javascript:alert(1)",
  });
  assert.equal(insecureConfig.paypal.enabled, false);
  assert.equal(insecureConfig.stripe.enabled, false);

  const html = readBuiltHtml("/apoie");
  assert.match(html, /Pix/);
  assert.match(html, /PayPal/);
  assert.match(html, /Stripe/);
  assert.match(html, /100% gratuito/i);
});

test("@spec:AC-025 Igrejas Próximas pagina 5 por vez, ordena por proximidade e filtra estritamente por célula", () => {
  assert.equal(CHURCHES_PER_PAGE, 5);
  assert.ok(churches.length >= 15);

  const firstPage = paginateChurches(churches, 1);
  assert.equal(firstPage.items.length, 5);
  assert.ok(firstPage.totalPages >= 3);

  const sortedFromSp = sortChurchesByDistance(churches, { lat: -23.5505, lng: -46.6333 });
  assert.ok(sortedFromSp.length > 0);
  for (let i = 0; i < sortedFromSp.length; i++) {
    assert.ok(sortedFromSp[i].distanceKm < 20, `Igreja acima de 20 km retornada: ${sortedFromSp[i].name} (${sortedFromSp[i].distanceKm} km)`);
    if (i > 0) {
      assert.ok(sortedFromSp[i].distanceKm >= sortedFromSp[i - 1].distanceKm);
    }
  }
  assert.ok(haversineKm({ lat: -23.5505, lng: -46.6333 }, { lat: -22.9068, lng: -43.1729 }) > 300);

  const withCelula = filterChurches(churches, { celula: "Com célula" });
  const withoutCelula = filterChurches(churches, { celula: "Sem célula" });
  assert.ok(withCelula.length > 0 && withoutCelula.length > 0);
  assert.ok(withCelula.every((c) => c.hasCelula && c.celulaLabel === "Com célula"));
  assert.ok(withoutCelula.every((c) => !c.hasCelula && c.celulaLabel === "Sem célula"));

  const youngModern = filterChurches(churches, {
    audience: "Ênfase em jovens",
    celula: "Com célula",
  });
  assert.ok(youngModern.length > 0);

  for (const c of churches) {
    assert.ok(c.description.trim().length > 0);
    assert.ok(c.services.length > 0);
    assert.doesNotMatch(`${c.celulaLabel} ${c.model} ${c.description}`, /\bpequenos?\s+grupos?\b/i);
    assert.doesNotMatch(`${c.celulaLabel} ${c.model} ${c.description}`, /\bPGs?\b/);
  }
  assert.ok(churches.some((c) => Boolean(c.weeklyInstagramSchedule)));
  assert.ok(churches.some((c) => Boolean(c.instagramUrl) && Boolean(c.youtubeUrl)));

  const html = readBuiltHtml("/igrejas");
  assert.match(html, /localização/i);
  assert.match(html, /célula/i);
  assert.match(html, /Ênfase em jovens/);
  assert.match(html, /Perfil moderno/);
  assert.match(html, /Perfil tradicional/);
});

test("@spec:AC-026 Eventos Nacionais separa eventos pelas regiões do Brasil e destaca Dunamis", () => {
  assert.deepEqual(regionOrder, ["Sudeste", "Nordeste", "Sul", "Centro-Oeste", "Norte"]);
  for (const region of regionOrder) {
    const regional = nationalEvents.filter((e) => e.region === region);
    assert.ok(regional.length > 0, `Região sem eventos: ${region}`);
  }

  const dunamisEvents = nationalEvents.filter((e) => /Dunamis/i.test(`${e.name} ${e.organizer}`));
  assert.ok(dunamisEvents.length >= 2, "Destaques do Dunamis não encontrados");

  for (const ev of nationalEvents) {
    assert.match(ev.url, /^https:\/\//);
    assert.ok(ev.highlights.length > 0);
  }

  const html = readBuiltHtml("/eventos");
  for (const region of regionOrder) {
    assert.ok(html.includes(region), `Região ausente em /eventos: ${region}`);
  }
  assert.match(html, /Dunamis/);
  assert.match(html, /JesusCopy/);
  assert.match(html, /Bola de Neve/);
});
