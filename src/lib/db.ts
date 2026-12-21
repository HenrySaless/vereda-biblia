import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import type {
  BibleHighlight,
  BibleVersion,
  CreateQuestionRecord,
  DebateQuestion,
  DebateStance,
  DebateStanceType,
  HighlightColor,
  HighlightFilter,
  HighlightScope,
} from "./types.ts";

export type DbDriver = "json" | "supabase" | "postgres-http";

export type DbConfig =
  | {
      driver: "json";
      filePath: string;
      explicitFile: boolean;
    }
  | {
      driver: "supabase";
      url: string;
      serviceRoleKey: string;
    }
  | {
      driver: "postgres-http";
      url: string;
      token?: string;
    };

export interface VeredaDbAdapter {
  readonly driver: DbDriver;
  listQuestions(): Promise<DebateQuestion[]>;
  getQuestionById(id: string): Promise<DebateQuestion | null>;
  createQuestion(input: CreateQuestionRecord): Promise<DebateQuestion>;
  updateQuestion(id: string, patch: Partial<DebateQuestion>): Promise<DebateQuestion | null>;
  recordUpvote(questionId: string, voterId?: string): Promise<DebateQuestion | null>;
  addStance(questionId: string, stance: DebateStance): Promise<DebateQuestion | null>;
  listHighlights(filter?: HighlightFilter): Promise<BibleHighlight[]>;
  upsertHighlight(highlight: BibleHighlight): Promise<BibleHighlight>;
  deleteHighlight(id: string): Promise<boolean>;
  ensureSeeded(seed: DebateQuestion[]): Promise<void>;
}

interface JsonStoreData {
  questions: DebateQuestion[];
  highlights: BibleHighlight[];
}

interface SupabaseQuestionRow {
  id: string;
  slug: string;
  question: string;
  context: string;
  author_name: string;
  tags: string[] | null;
  references_list: string[] | null;
  upvotes: number;
  stance_agree: number;
  stance_partial: number;
  stance_disagree: number;
  promoted: boolean;
  promoted_at: string | null;
  created_at: string;
}

interface SupabaseStanceRow {
  id: string;
  question_id: string;
  stance: DebateStanceType;
  explanation: string | null;
  author_name: string;
  created_at: string;
}

interface SupabaseUpvoteRow {
  question_id: string;
  voter_id: string;
}

interface SupabaseHighlightRow {
  id: string;
  reader_id: string;
  version: BibleVersion;
  book: string;
  chapter: number;
  verse: number;
  scope: HighlightScope;
  color: HighlightColor;
  word_index: number | null;
  word_text: string | null;
  created_at: string;
}

let registeredCommunitySeed: DebateQuestion[] = [];
let cachedAdapter: VeredaDbAdapter | null = null;
let cachedEnvSignature: string | null = null;
const fileWriteQueues = new Map<string, Promise<unknown>>();

function cloneValue<T>(value: T): T {
  return structuredClone(value);
}

function slugifyFallback(text: string): string {
  const normalized = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return normalized || `debate-${crypto.randomUUID().slice(0, 8)}`;
}

function computeStanceCounts(
  stances: DebateStance[],
  fallback?: { agree: number; partial: number; disagree: number },
): { agree: number; partial: number; disagree: number } {
  if (stances.length === 0 && fallback) {
    return {
      agree: fallback.agree,
      partial: fallback.partial,
      disagree: fallback.disagree,
    };
  }
  const counts = { agree: 0, partial: 0, disagree: 0 };
  for (const item of stances) {
    if (item.stance === "agree") counts.agree += 1;
    else if (item.stance === "partial") counts.partial += 1;
    else if (item.stance === "disagree") counts.disagree += 1;
  }
  return counts;
}

function normalizeCreateQuestionRecord(input: CreateQuestionRecord): DebateQuestion {
  const id = input.id?.trim() || crypto.randomUUID();
  const createdAt = input.createdAt?.trim() || new Date().toISOString();
  const stances = cloneValue(input.stances ?? []).map((s) => ({
    ...s,
    questionId: id,
  }));
  const stanceCounts = computeStanceCounts(stances, input.stanceCounts);
  const voterIds = Array.from(new Set((input.voterIds ?? []).map((v) => v.trim()).filter(Boolean)));

  return {
    id,
    slug: input.slug?.trim() || slugifyFallback(input.question),
    question: input.question.trim(),
    context: (input.context ?? "").trim(),
    authorName: input.authorName?.trim() || "Anônimo",
    tags: [...(input.tags ?? [])],
    references: [...(input.references ?? [])],
    upvotes: typeof input.upvotes === "number" ? input.upvotes : voterIds.length,
    voterIds,
    stanceCounts,
    stances,
    promoted: Boolean(input.promoted),
    ...(input.promotedAt ? { promotedAt: input.promotedAt } : {}),
    createdAt,
  };
}

function isReadOnlyFsError(err: unknown): boolean {
  if (typeof err !== "object" || err === null || !("code" in err)) {
    return false;
  }
  const code = (err as { code?: unknown }).code;
  return code === "EROFS" || code === "EACCES";
}

function isNotFoundError(err: unknown): boolean {
  if (typeof err !== "object" || err === null || !("code" in err)) {
    return false;
  }
  return (err as { code?: unknown }).code === "ENOENT";
}

function enqueueWrite<T>(filePath: string, task: () => Promise<T>): Promise<T> {
  const key = path.resolve(filePath);
  const previous = fileWriteQueues.get(key) ?? Promise.resolve();
  const current = previous.catch(() => undefined).then(task);
  const tail = current.then(
    () => undefined,
    () => undefined,
  );
  fileWriteQueues.set(key, tail);
  void tail.finally(() => {
    if (fileWriteQueues.get(key) === tail) {
      fileWriteQueues.delete(key);
    }
  });
  return current;
}

export function registerCommunitySeed(questions: DebateQuestion[]): void {
  registeredCommunitySeed = cloneValue(questions);
}

export function getRegisteredCommunitySeed(): DebateQuestion[] {
  return cloneValue(registeredCommunitySeed);
}

function resolveJsonFilePath(env: NodeJS.ProcessEnv): { filePath: string; explicitFile: boolean } {
  const custom = env.VEREDA_DB_FILE?.trim();
  if (custom) {
    return { filePath: path.resolve(custom), explicitFile: true };
  }
  return {
    filePath: path.join(process.cwd(), ".data", "vereda.json"),
    explicitFile: false,
  };
}

function envSignature(env: NodeJS.ProcessEnv): string {
  return JSON.stringify([
    env.VEREDA_DB_DRIVER ?? "",
    env.VEREDA_DB_FILE ?? "",
    env.SUPABASE_URL ?? "",
    env.SUPABASE_SERVICE_ROLE_KEY ?? "",
    env.DATABASE_URL ?? "",
    env.VEREDA_PG_HTTP_URL ?? "",
    env.VEREDA_PG_HTTP_TOKEN ?? "",
  ]);
}

export function resolveDbConfig(env: NodeJS.ProcessEnv = process.env): DbConfig {
  const driverRaw = (env.VEREDA_DB_DRIVER ?? "auto").trim().toLowerCase();
  const supabaseUrl = env.SUPABASE_URL?.trim() || "";
  const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";
  const databaseUrl = env.DATABASE_URL?.trim() || "";
  const pgHttpEnvUrl = env.VEREDA_PG_HTTP_URL?.trim() || "";
  const pgHttpToken = env.VEREDA_PG_HTTP_TOKEN?.trim() || undefined;
  const pgHttpUrl =
    pgHttpEnvUrl || (databaseUrl.startsWith("https://") ? databaseUrl : "");

  if (driverRaw === "json") {
    const jsonCfg = resolveJsonFilePath(env);
    return {
      driver: "json",
      filePath: jsonCfg.filePath,
      explicitFile: jsonCfg.explicitFile,
    };
  }

  if (driverRaw === "supabase") {
    if (!supabaseUrl || !supabaseKey) {
      throw new Error(
        "VEREDA_DB_DRIVER='supabase' requer SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY configurados.",
      );
    }
    return {
      driver: "supabase",
      url: supabaseUrl.replace(/\/+$/, ""),
      serviceRoleKey: supabaseKey,
    };
  }

  if (driverRaw === "postgres-http") {
    if (!pgHttpUrl) {
      throw new Error(
        "VEREDA_DB_DRIVER='postgres-http' requer endpoint HTTP SQL configurado em VEREDA_PG_HTTP_URL ou DATABASE_URL (https://...).",
      );
    }
    return {
      driver: "postgres-http",
      url: pgHttpUrl,
      token: pgHttpToken,
    };
  }

  if (driverRaw !== "auto" && driverRaw !== "") {
    throw new Error(
      `VEREDA_DB_DRIVER inválido ('${driverRaw}'). Valores suportados: auto | json | supabase | postgres-http.`,
    );
  }

  if (supabaseUrl && supabaseKey) {
    return {
      driver: "supabase",
      url: supabaseUrl.replace(/\/+$/, ""),
      serviceRoleKey: supabaseKey,
    };
  }

  if (pgHttpUrl) {
    return {
      driver: "postgres-http",
      url: pgHttpUrl,
      token: pgHttpToken,
    };
  }

  if (databaseUrl && !databaseUrl.startsWith("https://")) {
    console.warn(
      "[vereda/db] DATABASE_URL usa conexão TCP nativa (postgresql://) sem VEREDA_PG_HTTP_URL; este adaptador pure-TS sem binários nativos usará fallback local JSON. Configure VEREDA_PG_HTTP_URL ou SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY para persistência remota.",
    );
  }

  const jsonCfg = resolveJsonFilePath(env);
  return {
    driver: "json",
    filePath: jsonCfg.filePath,
    explicitFile: jsonCfg.explicitFile,
  };
}

export class JsonFileDbAdapter implements VeredaDbAdapter {
  readonly driver: DbDriver = "json";
  private filePath: string;
  private readonly explicitFile: boolean;
  private fallbackWarned = false;

  constructor(filePath: string, explicitFile = false) {
    this.filePath = path.resolve(filePath);
    this.explicitFile = explicitFile;
  }

  getFilePath(): string {
    return this.filePath;
  }

  private switchToTmpDir(): void {
    const tmpPath = path.join(os.tmpdir(), "vereda-data", "vereda.json");
    if (!this.fallbackWarned) {
      this.fallbackWarned = true;
      console.warn(
        `[vereda/db] Sistema de arquivos somente leitura em '${this.filePath}'; usando fallback temporário em '${tmpPath}'.`,
      );
    }
    this.filePath = tmpPath;
  }

  private async readStoreRaw(): Promise<JsonStoreData | null> {
    try {
      const content = await fs.readFile(this.filePath, "utf8");
      if (!content.trim()) {
        return { questions: [], highlights: [] };
      }
      const parsed = JSON.parse(content) as Partial<JsonStoreData>;
      return {
        questions: Array.isArray(parsed.questions) ? parsed.questions : [],
        highlights: Array.isArray(parsed.highlights) ? parsed.highlights : [],
      };
    } catch (err) {
      if (isNotFoundError(err)) {
        return null;
      }
      if (!this.explicitFile && isReadOnlyFsError(err)) {
        this.switchToTmpDir();
        return this.readStoreRaw();
      }
      throw err;
    }
  }

  private async writeStoreAtomic(data: JsonStoreData): Promise<void> {
    const attemptWrite = async (targetPath: string): Promise<void> => {
      const dir = path.dirname(targetPath);
      await fs.mkdir(dir, { recursive: true });
      const tmpPath = `${targetPath}.${process.pid}.${crypto.randomUUID()}.tmp`;
      try {
        await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf8");
        await fs.rename(tmpPath, targetPath);
      } catch (err) {
        await fs.unlink(tmpPath).catch(() => undefined);
        throw err;
      }
    };

    try {
      await attemptWrite(this.filePath);
    } catch (err) {
      if (!this.explicitFile && isReadOnlyFsError(err)) {
        this.switchToTmpDir();
        await attemptWrite(this.filePath);
        return;
      }
      throw err;
    }
  }

  private async withStoreRead(): Promise<JsonStoreData> {
    const existing = await this.readStoreRaw();
    if (existing !== null) {
      return existing;
    }
    return enqueueWrite(this.filePath, async () => {
      const recheck = await this.readStoreRaw();
      if (recheck !== null) {
        return recheck;
      }
      const seeded: JsonStoreData = {
        questions: cloneValue(registeredCommunitySeed),
        highlights: [],
      };
      await this.writeStoreAtomic(seeded);
      return seeded;
    });
  }

  private async withStoreMutation<T>(
    mutator: (store: JsonStoreData) => { result: T; changed: boolean },
  ): Promise<T> {
    return enqueueWrite(this.filePath, async () => {
      let store = await this.readStoreRaw();
      let initialized = false;
      if (store === null) {
        store = {
          questions: cloneValue(registeredCommunitySeed),
          highlights: [],
        };
        initialized = true;
      }
      const { result, changed } = mutator(store);
      if (changed || initialized) {
        await this.writeStoreAtomic(store);
      }
      return result;
    });
  }

  async ensureSeeded(seed: DebateQuestion[]): Promise<void> {
    if (seed.length === 0) return;
    await this.withStoreMutation((store) => {
      if (store.questions.length > 0) {
        return { result: undefined, changed: false };
      }
      store.questions = cloneValue(seed);
      return { result: undefined, changed: true };
    });
  }

  async listQuestions(): Promise<DebateQuestion[]> {
    const store = await this.withStoreRead();
    return cloneValue(store.questions);
  }

  async getQuestionById(id: string): Promise<DebateQuestion | null> {
    const store = await this.withStoreRead();
    const found = store.questions.find((q) => q.id === id);
    return found ? cloneValue(found) : null;
  }

  async createQuestion(input: CreateQuestionRecord): Promise<DebateQuestion> {
    const record = normalizeCreateQuestionRecord(input);
    return this.withStoreMutation((store) => {
      store.questions.unshift(record);
      return { result: cloneValue(record), changed: true };
    });
  }

  async updateQuestion(
    id: string,
    patch: Partial<DebateQuestion>,
  ): Promise<DebateQuestion | null> {
    return this.withStoreMutation((store) => {
      const idx = store.questions.findIndex((q) => q.id === id);
      if (idx === -1) {
        return { result: null, changed: false };
      }
      const current = store.questions[idx];
      const updated: DebateQuestion = {
        ...current,
        ...cloneValue(patch),
        id: current.id,
      };
      store.questions[idx] = updated;
      return { result: cloneValue(updated), changed: true };
    });
  }

  async recordUpvote(questionId: string, voterId?: string): Promise<DebateQuestion | null> {
    const cleanVoter = voterId?.trim() || "";
    return this.withStoreMutation((store) => {
      const idx = store.questions.findIndex((q) => q.id === questionId);
      if (idx === -1) {
        return { result: null, changed: false };
      }
      const current = store.questions[idx];
      if (cleanVoter) {
        if (current.voterIds.includes(cleanVoter)) {
          return { result: cloneValue(current), changed: false };
        }
        const updated: DebateQuestion = {
          ...current,
          upvotes: current.upvotes + 1,
          voterIds: [...current.voterIds, cleanVoter],
        };
        store.questions[idx] = updated;
        return { result: cloneValue(updated), changed: true };
      }
      const updated: DebateQuestion = {
        ...current,
        upvotes: current.upvotes + 1,
      };
      store.questions[idx] = updated;
      return { result: cloneValue(updated), changed: true };
    });
  }

  async addStance(questionId: string, stance: DebateStance): Promise<DebateQuestion | null> {
    return this.withStoreMutation((store) => {
      const idx = store.questions.findIndex((q) => q.id === questionId);
      if (idx === -1) {
        return { result: null, changed: false };
      }
      const current = store.questions[idx];
      const nextStance: DebateStance = {
        ...cloneValue(stance),
        questionId,
      };
      const nextStances = [...current.stances, nextStance];
      const updated: DebateQuestion = {
        ...current,
        stances: nextStances,
        stanceCounts: computeStanceCounts(nextStances),
      };
      store.questions[idx] = updated;
      return { result: cloneValue(updated), changed: true };
    });
  }

  async listHighlights(filter?: HighlightFilter): Promise<BibleHighlight[]> {
    const store = await this.withStoreRead();
    const filtered = store.highlights.filter((h) => {
      if (filter?.readerId && h.readerId !== filter.readerId) return false;
      if (filter?.version && h.version !== filter.version) return false;
      if (filter?.book && h.book !== filter.book) return false;
      if (typeof filter?.chapter === "number" && h.chapter !== filter.chapter) return false;
      return true;
    });
    return cloneValue(filtered);
  }

  async upsertHighlight(highlight: BibleHighlight): Promise<BibleHighlight> {
    const clean = cloneValue(highlight);
    return this.withStoreMutation((store) => {
      const idx = store.highlights.findIndex((h) => h.id === clean.id);
      if (idx >= 0) {
        store.highlights[idx] = clean;
      } else {
        store.highlights.push(clean);
      }
      return { result: cloneValue(clean), changed: true };
    });
  }

  async deleteHighlight(id: string): Promise<boolean> {
    return this.withStoreMutation((store) => {
      const idx = store.highlights.findIndex((h) => h.id === id);
      if (idx === -1) {
        return { result: false, changed: false };
      }
      store.highlights.splice(idx, 1);
      return { result: true, changed: true };
    });
  }
}

function mapSupabaseQuestion(
  row: SupabaseQuestionRow,
  stances: DebateStance[],
  voterIds: string[],
): DebateQuestion {
  return {
    id: row.id,
    slug: row.slug,
    question: row.question,
    context: row.context ?? "",
    authorName: row.author_name ?? "Anônimo",
    tags: Array.isArray(row.tags) ? row.tags : [],
    references: Array.isArray(row.references_list) ? row.references_list : [],
    upvotes: Number(row.upvotes ?? 0),
    voterIds,
    stanceCounts: {
      agree: Number(row.stance_agree ?? 0),
      partial: Number(row.stance_partial ?? 0),
      disagree: Number(row.stance_disagree ?? 0),
    },
    stances,
    promoted: Boolean(row.promoted),
    ...(row.promoted_at ? { promotedAt: row.promoted_at } : {}),
    createdAt: row.created_at,
  };
}

function mapSupabaseStance(row: SupabaseStanceRow): DebateStance {
  return {
    id: row.id,
    questionId: row.question_id,
    stance: row.stance,
    ...(row.explanation ? { explanation: row.explanation } : {}),
    authorName: row.author_name,
    createdAt: row.created_at,
  };
}

function mapSupabaseHighlight(row: SupabaseHighlightRow): BibleHighlight {
  return {
    id: row.id,
    readerId: row.reader_id,
    version: row.version,
    book: row.book,
    chapter: Number(row.chapter),
    verse: Number(row.verse),
    scope: row.scope,
    color: row.color,
    ...(typeof row.word_index === "number" ? { wordIndex: row.word_index } : {}),
    ...(row.word_text ? { wordText: row.word_text } : {}),
    createdAt: row.created_at,
  };
}

export class SupabaseRestDbAdapter implements VeredaDbAdapter {
  readonly driver: DbDriver = "supabase";
  private readonly baseUrl: string;
  private readonly serviceRoleKey: string;

  constructor(url: string, serviceRoleKey: string) {
    this.baseUrl = url.replace(/\/+$/, "");
    this.serviceRoleKey = serviceRoleKey;
  }

  private async request<T>(
    resourcePath: string,
    init: RequestInit = {},
  ): Promise<{ status: number; data: T }> {
    const headers = new Headers(init.headers);
    headers.set("apikey", this.serviceRoleKey);
    headers.set("Authorization", `Bearer ${this.serviceRoleKey}`);
    if (!headers.has("Content-Type") && init.body !== undefined) {
      headers.set("Content-Type", "application/json");
    }
    const res = await fetch(`${this.baseUrl}/rest/v1/${resourcePath}`, {
      ...init,
      headers,
    });
    const text = await res.text();
    if (!res.ok) {
      throw new Error(
        `Supabase PostgREST error (${res.status}) em ${resourcePath}: ${text.slice(0, 280)}`,
      );
    }
    const data = text ? (JSON.parse(text) as T) : ([] as unknown as T);
    return { status: res.status, data };
  }

  async ensureSeeded(seed: DebateQuestion[]): Promise<void> {
    if (seed.length === 0) return;
    const { data: existing } = await this.request<{ id: string }[]>(
      "vereda_questions?select=id&limit=1",
    );
    if (existing.length > 0) return;

    const questionRows = seed.map((q) => ({
      id: q.id,
      slug: q.slug,
      question: q.question,
      context: q.context,
      author_name: q.authorName,
      tags: q.tags,
      references_list: q.references,
      upvotes: q.upvotes,
      stance_agree: q.stanceCounts.agree,
      stance_partial: q.stanceCounts.partial,
      stance_disagree: q.stanceCounts.disagree,
      promoted: q.promoted,
      promoted_at: q.promotedAt ?? null,
      created_at: q.createdAt,
    }));

    await this.request("vereda_questions?on_conflict=id", {
      method: "POST",
      headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify(questionRows),
    });

    const stanceRows = seed.flatMap((q) =>
      q.stances.map((s) => ({
        id: s.id,
        question_id: q.id,
        stance: s.stance,
        explanation: s.explanation ?? null,
        author_name: s.authorName,
        created_at: s.createdAt,
      })),
    );
    if (stanceRows.length > 0) {
      await this.request("vereda_stances?on_conflict=id", {
        method: "POST",
        headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
        body: JSON.stringify(stanceRows),
      });
    }

    const upvoteRows = seed.flatMap((q) =>
      q.voterIds.map((voterId) => ({
        question_id: q.id,
        voter_id: voterId,
      })),
    );
    if (upvoteRows.length > 0) {
      await this.request("vereda_upvotes?on_conflict=question_id,voter_id", {
        method: "POST",
        headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
        body: JSON.stringify(upvoteRows),
      });
    }
  }

  async listQuestions(): Promise<DebateQuestion[]> {
    let { data: qRows } = await this.request<SupabaseQuestionRow[]>(
      "vereda_questions?select=*&order=created_at.desc",
    );
    if (qRows.length === 0 && registeredCommunitySeed.length > 0) {
      await this.ensureSeeded(registeredCommunitySeed);
      const reloaded = await this.request<SupabaseQuestionRow[]>(
        "vereda_questions?select=*&order=created_at.desc",
      );
      qRows = reloaded.data;
    }
    if (qRows.length === 0) return [];

    const [{ data: stanceRows }, { data: upvoteRows }] = await Promise.all([
      this.request<SupabaseStanceRow[]>("vereda_stances?select=*&order=created_at.asc"),
      this.request<SupabaseUpvoteRow[]>("vereda_upvotes?select=question_id,voter_id"),
    ]);

    const stancesByQ = new Map<string, DebateStance[]>();
    for (const row of stanceRows) {
      const list = stancesByQ.get(row.question_id) ?? [];
      list.push(mapSupabaseStance(row));
      stancesByQ.set(row.question_id, list);
    }

    const votersByQ = new Map<string, string[]>();
    for (const row of upvoteRows) {
      const list = votersByQ.get(row.question_id) ?? [];
      list.push(row.voter_id);
      votersByQ.set(row.question_id, list);
    }

    return qRows.map((row) =>
      mapSupabaseQuestion(row, stancesByQ.get(row.id) ?? [], votersByQ.get(row.id) ?? []),
    );
  }

  async getQuestionById(id: string): Promise<DebateQuestion | null> {
    const encoded = encodeURIComponent(id);
    const { data: qRows } = await this.request<SupabaseQuestionRow[]>(
      `vereda_questions?id=eq.${encoded}&select=*`,
    );
    if (qRows.length === 0) return null;

    const [{ data: stanceRows }, { data: upvoteRows }] = await Promise.all([
      this.request<SupabaseStanceRow[]>(
        `vereda_stances?question_id=eq.${encoded}&select=*&order=created_at.asc`,
      ),
      this.request<SupabaseUpvoteRow[]>(
        `vereda_upvotes?question_id=eq.${encoded}&select=question_id,voter_id`,
      ),
    ]);

    return mapSupabaseQuestion(
      qRows[0],
      stanceRows.map(mapSupabaseStance),
      upvoteRows.map((u) => u.voter_id),
    );
  }

  async createQuestion(input: CreateQuestionRecord): Promise<DebateQuestion> {
    const record = normalizeCreateQuestionRecord(input);
    await this.request("vereda_questions", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({
        id: record.id,
        slug: record.slug,
        question: record.question,
        context: record.context,
        author_name: record.authorName,
        tags: record.tags,
        references_list: record.references,
        upvotes: record.upvotes,
        stance_agree: record.stanceCounts.agree,
        stance_partial: record.stanceCounts.partial,
        stance_disagree: record.stanceCounts.disagree,
        promoted: record.promoted,
        promoted_at: record.promotedAt ?? null,
        created_at: record.createdAt,
      }),
    });

    if (record.stances.length > 0) {
      await this.request("vereda_stances", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify(
          record.stances.map((s) => ({
            id: s.id,
            question_id: record.id,
            stance: s.stance,
            explanation: s.explanation ?? null,
            author_name: s.authorName,
            created_at: s.createdAt,
          })),
        ),
      });
    }

    if (record.voterIds.length > 0) {
      await this.request("vereda_upvotes?on_conflict=question_id,voter_id", {
        method: "POST",
        headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
        body: JSON.stringify(
          record.voterIds.map((voterId) => ({
            question_id: record.id,
            voter_id: voterId,
          })),
        ),
      });
    }

    return record;
  }

  async updateQuestion(
    id: string,
    patch: Partial<DebateQuestion>,
  ): Promise<DebateQuestion | null> {
    const existing = await this.getQuestionById(id);
    if (!existing) return null;

    const payload: Record<string, unknown> = {};
    if (patch.slug !== undefined) payload.slug = patch.slug;
    if (patch.question !== undefined) payload.question = patch.question;
    if (patch.context !== undefined) payload.context = patch.context;
    if (patch.authorName !== undefined) payload.author_name = patch.authorName;
    if (patch.tags !== undefined) payload.tags = patch.tags;
    if (patch.references !== undefined) payload.references_list = patch.references;
    if (patch.upvotes !== undefined) payload.upvotes = patch.upvotes;
    if (patch.stanceCounts !== undefined) {
      payload.stance_agree = patch.stanceCounts.agree;
      payload.stance_partial = patch.stanceCounts.partial;
      payload.stance_disagree = patch.stanceCounts.disagree;
    }
    if (patch.promoted !== undefined) payload.promoted = patch.promoted;
    if (patch.promotedAt !== undefined) payload.promoted_at = patch.promotedAt;

    if (Object.keys(payload).length > 0) {
      await this.request(`vereda_questions?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify(payload),
      });
    }

    return this.getQuestionById(id);
  }

  async recordUpvote(questionId: string, voterId?: string): Promise<DebateQuestion | null> {
    const existing = await this.getQuestionById(questionId);
    if (!existing) return null;

    const cleanVoter = voterId?.trim() || "";
    if (cleanVoter) {
      const headers = new Headers({
        apikey: this.serviceRoleKey,
        Authorization: `Bearer ${this.serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "resolution=ignore-duplicates,return=representation",
      });
      const res = await fetch(
        `${this.baseUrl}/rest/v1/vereda_upvotes?on_conflict=question_id,voter_id`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            question_id: questionId,
            voter_id: cleanVoter,
          }),
        },
      );
      if (res.status === 409) {
        return existing;
      }
      const text = await res.text();
      if (!res.ok) {
        throw new Error(
          `Supabase PostgREST error (${res.status}) em vereda_upvotes: ${text.slice(0, 280)}`,
        );
      }
      const inserted = text ? (JSON.parse(text) as unknown[]) : [];
      if (Array.isArray(inserted) && inserted.length === 0) {
        return existing;
      }
    }

    await this.request(`vereda_questions?id=eq.${encodeURIComponent(questionId)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ upvotes: existing.upvotes + 1 }),
    });

    return this.getQuestionById(questionId);
  }

  async addStance(questionId: string, stance: DebateStance): Promise<DebateQuestion | null> {
    const existing = await this.getQuestionById(questionId);
    if (!existing) return null;

    await this.request("vereda_stances", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        id: stance.id,
        question_id: questionId,
        stance: stance.stance,
        explanation: stance.explanation ?? null,
        author_name: stance.authorName,
        created_at: stance.createdAt,
      }),
    });

    const nextCounts = {
      agree: existing.stanceCounts.agree + (stance.stance === "agree" ? 1 : 0),
      partial: existing.stanceCounts.partial + (stance.stance === "partial" ? 1 : 0),
      disagree: existing.stanceCounts.disagree + (stance.stance === "disagree" ? 1 : 0),
    };

    await this.request(`vereda_questions?id=eq.${encodeURIComponent(questionId)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        stance_agree: nextCounts.agree,
        stance_partial: nextCounts.partial,
        stance_disagree: nextCounts.disagree,
      }),
    });

    return this.getQuestionById(questionId);
  }

  async listHighlights(filter?: HighlightFilter): Promise<BibleHighlight[]> {
    const params = ["select=*", "order=created_at.desc"];
    if (filter?.readerId) params.push(`reader_id=eq.${encodeURIComponent(filter.readerId)}`);
    if (filter?.version) params.push(`version=eq.${encodeURIComponent(filter.version)}`);
    if (filter?.book) params.push(`book=eq.${encodeURIComponent(filter.book)}`);
    if (typeof filter?.chapter === "number") params.push(`chapter=eq.${filter.chapter}`);

    const { data } = await this.request<SupabaseHighlightRow[]>(
      `vereda_highlights?${params.join("&")}`,
    );
    return data.map(mapSupabaseHighlight);
  }

  async upsertHighlight(highlight: BibleHighlight): Promise<BibleHighlight> {
    const { data } = await this.request<SupabaseHighlightRow[]>(
      "vereda_highlights?on_conflict=id",
      {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify({
          id: highlight.id,
          reader_id: highlight.readerId,
          version: highlight.version,
          book: highlight.book,
          chapter: highlight.chapter,
          verse: highlight.verse,
          scope: highlight.scope,
          color: highlight.color,
          word_index: highlight.wordIndex ?? null,
          word_text: highlight.wordText ?? null,
          created_at: highlight.createdAt,
        }),
      },
    );
    return data[0] ? mapSupabaseHighlight(data[0]) : cloneValue(highlight);
  }

  async deleteHighlight(id: string): Promise<boolean> {
    const { data } = await this.request<SupabaseHighlightRow[]>(
      `vereda_highlights?id=eq.${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: { Prefer: "return=representation" },
      },
    );
    return data.length > 0;
  }
}

export class PostgresHttpDbAdapter implements VeredaDbAdapter {
  readonly driver: DbDriver = "postgres-http";
  private readonly url: string;
  private readonly token?: string;

  constructor(url: string, token?: string) {
    this.url = url;
    this.token = token;
  }

  private async sql<T>(query: string, params: unknown[] = []): Promise<T[]> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const res = await fetch(this.url, {
      method: "POST",
      headers,
      body: JSON.stringify({ query, params }),
    });
    const text = await res.text();
    if (!res.ok) {
      throw new Error(
        `Postgres HTTP SQL error (${res.status}): ${text.slice(0, 280)}`,
      );
    }
    if (!text) return [];
    const parsed = JSON.parse(text) as { rows?: T[] };
    return Array.isArray(parsed.rows) ? parsed.rows : [];
  }

  async ensureSeeded(seed: DebateQuestion[]): Promise<void> {
    if (seed.length === 0) return;
    const existing = await this.sql<{ id: string }>(
      "SELECT id FROM vereda_questions LIMIT 1",
    );
    if (existing.length > 0) return;

    for (const q of seed) {
      await this.sql(
        `INSERT INTO vereda_questions
          (id, slug, question, context, author_name, tags, references_list, upvotes, stance_agree, stance_partial, stance_disagree, promoted, promoted_at, created_at)
         VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, $8, $9, $10, $11, $12, $13, $14)
         ON CONFLICT (id) DO NOTHING`,
        [
          q.id,
          q.slug,
          q.question,
          q.context,
          q.authorName,
          JSON.stringify(q.tags),
          JSON.stringify(q.references),
          q.upvotes,
          q.stanceCounts.agree,
          q.stanceCounts.partial,
          q.stanceCounts.disagree,
          q.promoted,
          q.promotedAt ?? null,
          q.createdAt,
        ],
      );
      for (const s of q.stances) {
        await this.sql(
          `INSERT INTO vereda_stances (id, question_id, stance, explanation, author_name, created_at)
           VALUES ($1, $2, $3, $4, $5, $6)
           ON CONFLICT (id) DO NOTHING`,
          [s.id, q.id, s.stance, s.explanation ?? null, s.authorName, s.createdAt],
        );
      }
      for (const voterId of q.voterIds) {
        await this.sql(
          `INSERT INTO vereda_upvotes (question_id, voter_id)
           VALUES ($1, $2)
           ON CONFLICT (question_id, voter_id) DO NOTHING`,
          [q.id, voterId],
        );
      }
    }
  }

  async listQuestions(): Promise<DebateQuestion[]> {
    let qRows = await this.sql<SupabaseQuestionRow>(
      "SELECT * FROM vereda_questions ORDER BY created_at DESC",
    );
    if (qRows.length === 0 && registeredCommunitySeed.length > 0) {
      await this.ensureSeeded(registeredCommunitySeed);
      qRows = await this.sql<SupabaseQuestionRow>(
        "SELECT * FROM vereda_questions ORDER BY created_at DESC",
      );
    }
    if (qRows.length === 0) return [];

    const [stanceRows, upvoteRows] = await Promise.all([
      this.sql<SupabaseStanceRow>(
        "SELECT * FROM vereda_stances ORDER BY created_at ASC",
      ),
      this.sql<SupabaseUpvoteRow>(
        "SELECT question_id, voter_id FROM vereda_upvotes",
      ),
    ]);

    const stancesByQ = new Map<string, DebateStance[]>();
    for (const row of stanceRows) {
      const list = stancesByQ.get(row.question_id) ?? [];
      list.push(mapSupabaseStance(row));
      stancesByQ.set(row.question_id, list);
    }

    const votersByQ = new Map<string, string[]>();
    for (const row of upvoteRows) {
      const list = votersByQ.get(row.question_id) ?? [];
      list.push(row.voter_id);
      votersByQ.set(row.question_id, list);
    }

    return qRows.map((row) =>
      mapSupabaseQuestion(row, stancesByQ.get(row.id) ?? [], votersByQ.get(row.id) ?? []),
    );
  }

  async getQuestionById(id: string): Promise<DebateQuestion | null> {
    const qRows = await this.sql<SupabaseQuestionRow>(
      "SELECT * FROM vereda_questions WHERE id = $1 LIMIT 1",
      [id],
    );
    if (qRows.length === 0) return null;

    const [stanceRows, upvoteRows] = await Promise.all([
      this.sql<SupabaseStanceRow>(
        "SELECT * FROM vereda_stances WHERE question_id = $1 ORDER BY created_at ASC",
        [id],
      ),
      this.sql<SupabaseUpvoteRow>(
        "SELECT question_id, voter_id FROM vereda_upvotes WHERE question_id = $1",
        [id],
      ),
    ]);

    return mapSupabaseQuestion(
      qRows[0],
      stanceRows.map(mapSupabaseStance),
      upvoteRows.map((u) => u.voter_id),
    );
  }

  async createQuestion(input: CreateQuestionRecord): Promise<DebateQuestion> {
    const record = normalizeCreateQuestionRecord(input);
    await this.sql(
      `INSERT INTO vereda_questions
        (id, slug, question, context, author_name, tags, references_list, upvotes, stance_agree, stance_partial, stance_disagree, promoted, promoted_at, created_at)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, $8, $9, $10, $11, $12, $13, $14)`,
      [
        record.id,
        record.slug,
        record.question,
        record.context,
        record.authorName,
        JSON.stringify(record.tags),
        JSON.stringify(record.references),
        record.upvotes,
        record.stanceCounts.agree,
        record.stanceCounts.partial,
        record.stanceCounts.disagree,
        record.promoted,
        record.promotedAt ?? null,
        record.createdAt,
      ],
    );

    for (const s of record.stances) {
      await this.sql(
        `INSERT INTO vereda_stances (id, question_id, stance, explanation, author_name, created_at)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [s.id, record.id, s.stance, s.explanation ?? null, s.authorName, s.createdAt],
      );
    }

    for (const voterId of record.voterIds) {
      await this.sql(
        `INSERT INTO vereda_upvotes (question_id, voter_id)
         VALUES ($1, $2)
         ON CONFLICT (question_id, voter_id) DO NOTHING`,
        [record.id, voterId],
      );
    }

    return record;
  }

  async updateQuestion(
    id: string,
    patch: Partial<DebateQuestion>,
  ): Promise<DebateQuestion | null> {
    const existing = await this.getQuestionById(id);
    if (!existing) return null;

    const merged: DebateQuestion = {
      ...existing,
      ...cloneValue(patch),
      id: existing.id,
    };

    await this.sql(
      `UPDATE vereda_questions
       SET slug = $2,
           question = $3,
           context = $4,
           author_name = $5,
           tags = $6::jsonb,
           references_list = $7::jsonb,
           upvotes = $8,
           stance_agree = $9,
           stance_partial = $10,
           stance_disagree = $11,
           promoted = $12,
           promoted_at = $13
       WHERE id = $1`,
      [
        id,
        merged.slug,
        merged.question,
        merged.context,
        merged.authorName,
        JSON.stringify(merged.tags),
        JSON.stringify(merged.references),
        merged.upvotes,
        merged.stanceCounts.agree,
        merged.stanceCounts.partial,
        merged.stanceCounts.disagree,
        merged.promoted,
        merged.promotedAt ?? null,
      ],
    );

    return this.getQuestionById(id);
  }

  async recordUpvote(questionId: string, voterId?: string): Promise<DebateQuestion | null> {
    const existing = await this.getQuestionById(questionId);
    if (!existing) return null;

    const cleanVoter = voterId?.trim() || "";
    if (cleanVoter) {
      const inserted = await this.sql<{ voter_id: string }>(
        `INSERT INTO vereda_upvotes (question_id, voter_id)
         VALUES ($1, $2)
         ON CONFLICT (question_id, voter_id) DO NOTHING
         RETURNING voter_id`,
        [questionId, cleanVoter],
      );
      if (inserted.length === 0) {
        return existing;
      }
    }

    await this.sql(
      "UPDATE vereda_questions SET upvotes = upvotes + 1 WHERE id = $1",
      [questionId],
    );

    return this.getQuestionById(questionId);
  }

  async addStance(questionId: string, stance: DebateStance): Promise<DebateQuestion | null> {
    const existing = await this.getQuestionById(questionId);
    if (!existing) return null;

    await this.sql(
      `INSERT INTO vereda_stances (id, question_id, stance, explanation, author_name, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        stance.id,
        questionId,
        stance.stance,
        stance.explanation ?? null,
        stance.authorName,
        stance.createdAt,
      ],
    );

    await this.sql(
      `UPDATE vereda_questions
       SET stance_agree = stance_agree + $2,
           stance_partial = stance_partial + $3,
           stance_disagree = stance_disagree + $4
       WHERE id = $1`,
      [
        questionId,
        stance.stance === "agree" ? 1 : 0,
        stance.stance === "partial" ? 1 : 0,
        stance.stance === "disagree" ? 1 : 0,
      ],
    );

    return this.getQuestionById(questionId);
  }

  async listHighlights(filter?: HighlightFilter): Promise<BibleHighlight[]> {
    const conditions: string[] = [];
    const params: unknown[] = [];

    if (filter?.readerId) {
      params.push(filter.readerId);
      conditions.push(`reader_id = $${params.length}`);
    }
    if (filter?.version) {
      params.push(filter.version);
      conditions.push(`version = $${params.length}`);
    }
    if (filter?.book) {
      params.push(filter.book);
      conditions.push(`book = $${params.length}`);
    }
    if (typeof filter?.chapter === "number") {
      params.push(filter.chapter);
      conditions.push(`chapter = $${params.length}`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const rows = await this.sql<SupabaseHighlightRow>(
      `SELECT * FROM vereda_highlights ${whereClause} ORDER BY created_at DESC`,
      params,
    );
    return rows.map(mapSupabaseHighlight);
  }

  async upsertHighlight(highlight: BibleHighlight): Promise<BibleHighlight> {
    const rows = await this.sql<SupabaseHighlightRow>(
      `INSERT INTO vereda_highlights
        (id, reader_id, version, book, chapter, verse, scope, color, word_index, word_text, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       ON CONFLICT (id) DO UPDATE SET
         reader_id = EXCLUDED.reader_id,
         version = EXCLUDED.version,
         book = EXCLUDED.book,
         chapter = EXCLUDED.chapter,
         verse = EXCLUDED.verse,
         scope = EXCLUDED.scope,
         color = EXCLUDED.color,
         word_index = EXCLUDED.word_index,
         word_text = EXCLUDED.word_text
       RETURNING *`,
      [
        highlight.id,
        highlight.readerId,
        highlight.version,
        highlight.book,
        highlight.chapter,
        highlight.verse,
        highlight.scope,
        highlight.color,
        highlight.wordIndex ?? null,
        highlight.wordText ?? null,
        highlight.createdAt,
      ],
    );
    return rows[0] ? mapSupabaseHighlight(rows[0]) : cloneValue(highlight);
  }

  async deleteHighlight(id: string): Promise<boolean> {
    const rows = await this.sql<{ id: string }>(
      "DELETE FROM vereda_highlights WHERE id = $1 RETURNING id",
      [id],
    );
    return rows.length > 0;
  }
}

export function createDbAdapter(env: NodeJS.ProcessEnv = process.env): VeredaDbAdapter {
  const config = resolveDbConfig(env);
  switch (config.driver) {
    case "supabase":
      return new SupabaseRestDbAdapter(config.url, config.serviceRoleKey);
    case "postgres-http":
      return new PostgresHttpDbAdapter(config.url, config.token);
    case "json":
      return new JsonFileDbAdapter(config.filePath, config.explicitFile);
  }
}

export function getDb(env: NodeJS.ProcessEnv = process.env): VeredaDbAdapter {
  const signature = envSignature(env);
  if (cachedAdapter && cachedEnvSignature === signature) {
    return cachedAdapter;
  }
  cachedAdapter = createDbAdapter(env);
  cachedEnvSignature = signature;
  return cachedAdapter;
}

export function resetDbCache(): void {
  cachedAdapter = null;
  cachedEnvSignature = null;
}
