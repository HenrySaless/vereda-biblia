import crypto from "node:crypto";
import { seedCommunityQuestions } from "../data/community-seed.ts";
import { getDb, registerCommunitySeed, type VeredaDbAdapter } from "./db.ts";
import type {
  DebateQuestion,
  DebateStance,
  DebateStanceType,
} from "./types.ts";

registerCommunitySeed(seedCommunityQuestions);

export const STANCE_LABELS: Record<DebateStanceType, string> = {
  agree: "Concordo totalmente",
  partial: "Concordo em partes",
  disagree: "Discordo",
};

export const DEFAULT_PROMOTE_MIN_UPVOTES = 5;
export const DEFAULT_PROMOTE_MIN_FREQUENCY = 3;

export type CommunityFilter = "all" | "promoted" | "active";
export type CommunitySort = "top" | "recent" | "debated";

export interface PromotionThresholds {
  minUpvotes: number;
  minFrequency: number;
}

export interface PromotionEvaluation {
  shouldPromote: boolean;
  promoted: boolean;
  promotedAt?: string;
  relevance: number;
  frequency: number;
  minUpvotes: number;
  minFrequency: number;
}

export interface ValidatedNewQuestion {
  question: string;
  context: string;
  authorName: string;
  tags: string[];
  references: string[];
}

export interface ValidatedStance {
  stance: DebateStanceType;
  explanation?: string;
  authorName: string;
}

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

const PORTUGUESE_STOPWORDS = new Set([
  "para",
  "como",
  "com",
  "sem",
  "por",
  "que",
  "qual",
  "quais",
  "onde",
  "quando",
  "porque",
  "sobre",
  "entre",
  "mais",
  "menos",
  "muito",
  "muita",
  "todo",
  "toda",
  "todos",
  "todas",
  "esse",
  "essa",
  "este",
  "esta",
  "isso",
  "isto",
  "apenas",
  "ainda",
  "mesmo",
  "mesma",
  "pode",
  "podem",
  "deve",
  "devem",
  "seria",
  "sendo",
  "foram",
  "fazer",
  "feita",
  "feito",
  "pelos",
  "pelas",
  "pelo",
  "pela",
  "numa",
  "numas",
  "entre",
  "hoje",
  "aqui",
  "cada",
  "outra",
  "outro",
  "outros",
  "outras",
  "seus",
  "suas",
  "nosso",
  "nossa",
]);

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function slugifyQuestion(text: string): string {
  const slug = normalizeText(text)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
    .replace(/-+$/g, "");
  return slug || `debate-${crypto.randomUUID().slice(0, 8)}`;
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw.trim(), 10);
  if (!Number.isFinite(parsed) || parsed < 1) return fallback;
  return parsed;
}

export function getPromotionThresholds(
  env: NodeJS.ProcessEnv = process.env,
): PromotionThresholds {
  return {
    minUpvotes: parsePositiveInt(
      env.VEREDA_PROMOTE_MIN_UPVOTES,
      DEFAULT_PROMOTE_MIN_UPVOTES,
    ),
    minFrequency: parsePositiveInt(
      env.VEREDA_PROMOTE_MIN_FREQUENCY,
      DEFAULT_PROMOTE_MIN_FREQUENCY,
    ),
  };
}

function sanitizeStringList(
  raw: unknown,
  maxItems: number,
  maxItemLength: number,
  splitPattern = /[,;]+/,
): string[] {
  let parts: string[] = [];
  if (Array.isArray(raw)) {
    parts = raw
      .filter((item): item is string => typeof item === "string")
      .flatMap((item) => item.split(splitPattern));
  } else if (typeof raw === "string") {
    parts = raw.split(splitPattern);
  }

  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of parts) {
    const clean = part.replace(/\s+/g, " ").trim().slice(0, maxItemLength);
    if (!clean) continue;
    const key = normalizeText(clean);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
    if (result.length >= maxItems) break;
  }
  return result;
}

export function validateNewQuestion(
  input: unknown,
): ValidationResult<ValidatedNewQuestion> {
  if (typeof input !== "object" || input === null) {
    return { ok: false, error: "Envie os dados da pergunta em formato JSON." };
  }

  const body = input as Record<string, unknown>;
  const rawQuestion = typeof body.question === "string" ? body.question : "";
  const question = rawQuestion.replace(/\s+/g, " ").trim();

  if (question.length < 10) {
    return {
      ok: false,
      error: "A pergunta precisa ter pelo menos 10 caracteres.",
    };
  }
  if (question.length > 240) {
    return {
      ok: false,
      error: "A pergunta deve ter no máximo 240 caracteres.",
    };
  }

  const rawContext = typeof body.context === "string" ? body.context : "";
  const context = rawContext.trim().slice(0, 1500);

  const rawAuthor = typeof body.authorName === "string" ? body.authorName : "";
  const authorName = rawAuthor.replace(/\s+/g, " ").trim().slice(0, 60) || "Anônimo";

  const tags = sanitizeStringList(body.tags, 8, 40, /[,;]+/);
  const references = sanitizeStringList(body.references, 10, 60, /[;,]+/);

  return {
    ok: true,
    data: {
      question,
      context,
      authorName,
      tags,
      references,
    },
  };
}

export function validateStance(input: unknown): ValidationResult<ValidatedStance> {
  if (typeof input !== "object" || input === null) {
    return { ok: false, error: "Envie os dados do posicionamento em formato JSON." };
  }

  const body = input as Record<string, unknown>;
  const stance = body.stance;
  if (stance !== "agree" && stance !== "partial" && stance !== "disagree") {
    return {
      ok: false,
      error:
        "Posicionamento inválido. Escolha 'Concordo totalmente', 'Concordo em partes' ou 'Discordo'.",
    };
  }

  const rawExplanation =
    typeof body.explanation === "string" ? body.explanation.trim().slice(0, 1200) : "";

  if (stance === "partial" && rawExplanation.length < 5) {
    return {
      ok: false,
      error:
        "Em 'Concordo em partes', explique brevemente (mínimo 5 caracteres) onde sua opinião difere.",
    };
  }

  const rawAuthor = typeof body.authorName === "string" ? body.authorName : "";
  const authorName = rawAuthor.replace(/\s+/g, " ").trim().slice(0, 60) || "Anônimo";

  return {
    ok: true,
    data: {
      stance,
      ...(rawExplanation ? { explanation: rawExplanation } : {}),
      authorName,
    },
  };
}

function extractRelevantTokens(question: DebateQuestion): Set<string> {
  const combined = `${question.question} ${question.context}`;
  const tokens = normalizeText(combined)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 4 && !PORTUGUESE_STOPWORDS.has(token));
  return new Set(tokens);
}

export function countRelatedDebates(
  question: DebateQuestion,
  allQuestions: DebateQuestion[],
): number {
  const baseTags = new Set(question.tags.map((t) => normalizeText(t)).filter(Boolean));
  const baseRefs = new Set(
    question.references.map((r) => normalizeText(r)).filter(Boolean),
  );
  const baseTokens = extractRelevantTokens(question);

  let related = 0;
  for (const other of allQuestions) {
    if (other.id === question.id) continue;

    const sharesTag = other.tags.some((t) => baseTags.has(normalizeText(t)));
    if (sharesTag) {
      related += 1;
      continue;
    }

    const sharesRef = other.references.some((r) => baseRefs.has(normalizeText(r)));
    if (sharesRef) {
      related += 1;
      continue;
    }

    const otherTokens = extractRelevantTokens(other);
    let sharedTokenCount = 0;
    for (const token of baseTokens) {
      if (otherTokens.has(token)) {
        sharedTokenCount += 1;
        if (sharedTokenCount >= 2) break;
      }
    }
    if (sharedTokenCount >= 2) {
      related += 1;
    }
  }
  return related;
}

export function evaluatePromotion(
  question: DebateQuestion,
  allQuestions: DebateQuestion[],
  env: NodeJS.ProcessEnv = process.env,
): PromotionEvaluation {
  const { minUpvotes, minFrequency } = getPromotionThresholds(env);
  const relevance = question.upvotes;
  const frequency =
    question.stances.length + countRelatedDebates(question, allQuestions);

  if (question.promoted) {
    return {
      shouldPromote: true,
      promoted: true,
      promotedAt: question.promotedAt ?? new Date().toISOString(),
      relevance,
      frequency,
      minUpvotes,
      minFrequency,
    };
  }

  const meetsCriteria = relevance >= minUpvotes && frequency >= minFrequency;
  return {
    shouldPromote: meetsCriteria,
    promoted: meetsCriteria,
    ...(meetsCriteria ? { promotedAt: new Date().toISOString() } : {}),
    relevance,
    frequency,
    minUpvotes,
    minFrequency,
  };
}

export function filterAndSortQuestions(
  items: DebateQuestion[],
  options: {
    q?: string | null;
    filter?: string | null;
    sort?: string | null;
  } = {},
): DebateQuestion[] {
  const query = normalizeText(options.q ?? "");
  const filter: CommunityFilter =
    options.filter === "promoted" || options.filter === "active"
      ? options.filter
      : "all";
  const sort: CommunitySort =
    options.sort === "recent" || options.sort === "debated"
      ? options.sort
      : "top";

  const filtered = items.filter((item) => {
    if (filter === "promoted" && !item.promoted) return false;
    if (filter === "active" && item.promoted) return false;
    if (!query) return true;

    const haystack = normalizeText(
      [
        item.question,
        item.context,
        item.authorName,
        ...item.tags,
        ...item.references,
      ].join(" "),
    );
    return haystack.includes(query);
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (sort === "recent") {
      return b.createdAt.localeCompare(a.createdAt);
    }
    if (sort === "debated") {
      const diffStances = b.stances.length - a.stances.length;
      if (diffStances !== 0) return diffStances;
      const diffVotes = b.upvotes - a.upvotes;
      if (diffVotes !== 0) return diffVotes;
      return b.createdAt.localeCompare(a.createdAt);
    }
    const diffVotes = b.upvotes - a.upvotes;
    if (diffVotes !== 0) return diffVotes;
    const diffStances = b.stances.length - a.stances.length;
    if (diffStances !== 0) return diffStances;
    return b.createdAt.localeCompare(a.createdAt);
  });

  return sorted;
}

async function getDbWithSeed(
  env: NodeJS.ProcessEnv = process.env,
): Promise<VeredaDbAdapter> {
  const db = getDb(env);
  await db.ensureSeeded(seedCommunityQuestions);
  return db;
}

async function syncPromotionIfNeeded(
  db: VeredaDbAdapter,
  target: DebateQuestion,
  allQuestions: DebateQuestion[],
  env: NodeJS.ProcessEnv,
): Promise<DebateQuestion> {
  const evaluation = evaluatePromotion(target, allQuestions, env);
  if (evaluation.promoted && !target.promoted) {
    const promotedAt = evaluation.promotedAt ?? new Date().toISOString();
    const updated = await db.updateQuestion(target.id, {
      promoted: true,
      promotedAt,
    });
    if (updated) return updated;
  }
  return target;
}

export async function listCommunityQuestions(
  options: {
    q?: string | null;
    filter?: string | null;
    sort?: string | null;
  } = {},
  env: NodeJS.ProcessEnv = process.env,
): Promise<{
  items: DebateQuestion[];
  thresholds: PromotionThresholds;
  total: number;
  promotedCount: number;
}> {
  const db = await getDbWithSeed(env);
  const all = await db.listQuestions();
  const thresholds = getPromotionThresholds(env);
  const promotedCount = all.filter((q) => q.promoted).length;
  const items = filterAndSortQuestions(all, options);

  return {
    items,
    thresholds,
    total: all.length,
    promotedCount,
  };
}

export async function createCommunityQuestion(
  input: ValidatedNewQuestion,
  env: NodeJS.ProcessEnv = process.env,
): Promise<DebateQuestion> {
  const db = await getDbWithSeed(env);
  const existing = await db.listQuestions();
  const existingSlugs = new Set(existing.map((q) => q.slug));

  const baseSlug = slugifyQuestion(input.question);
  let slug = baseSlug;
  let counter = 2;
  while (existingSlugs.has(slug)) {
    slug = `${baseSlug.slice(0, 58)}-${counter}`;
    counter += 1;
  }

  const created = await db.createQuestion({
    slug,
    question: input.question,
    context: input.context,
    authorName: input.authorName,
    tags: input.tags,
    references: input.references,
    upvotes: 1,
    voterIds: [],
    stances: [],
    promoted: false,
  });

  const allAfterCreate = [created, ...existing];
  return syncPromotionIfNeeded(db, created, allAfterCreate, env);
}

export async function upvoteCommunityQuestion(
  questionId: string,
  voterId?: string,
  env: NodeJS.ProcessEnv = process.env,
): Promise<DebateQuestion | null> {
  const db = await getDbWithSeed(env);
  const updated = await db.recordUpvote(questionId, voterId);
  if (!updated) return null;

  const all = await db.listQuestions();
  return syncPromotionIfNeeded(db, updated, all, env);
}

export async function addCommunityStance(
  questionId: string,
  input: ValidatedStance,
  env: NodeJS.ProcessEnv = process.env,
): Promise<{ item: DebateQuestion; stance: DebateStance } | null> {
  const db = await getDbWithSeed(env);
  const stance: DebateStance = {
    id: `st-${crypto.randomUUID()}`,
    questionId,
    stance: input.stance,
    ...(input.explanation ? { explanation: input.explanation } : {}),
    authorName: input.authorName,
    createdAt: new Date().toISOString(),
  };

  const updated = await db.addStance(questionId, stance);
  if (!updated) return null;

  const all = await db.listQuestions();
  const synced = await syncPromotionIfNeeded(db, updated, all, env);
  return { item: synced, stance };
}

export async function getPromotedQuestionBySlug(
  slug: string,
  env: NodeJS.ProcessEnv = process.env,
): Promise<DebateQuestion | null> {
  const db = await getDbWithSeed(env);
  const all = await db.listQuestions();
  return all.find((q) => q.promoted && q.slug === slug) ?? null;
}
