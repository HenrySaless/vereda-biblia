import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getBibleBook,
  isValidBibleVersion,
  normalizeBookId,
} from "../../../data/bible-catalog.ts";
import { getDb } from "../../../lib/db.ts";
import type {
  BibleHighlight,
  HighlightColor,
  HighlightFilter,
  HighlightScope,
} from "../../../lib/types.ts";

export const dynamic = "force-dynamic";

const VALID_SCOPES = new Set<HighlightScope>(["verse", "word"]);
const VALID_COLORS = new Set<HighlightColor>(["gold", "sage", "clay"]);

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const filter: HighlightFilter = {};

  const readerId = searchParams.get("readerId")?.trim();
  if (readerId) {
    filter.readerId = readerId;
  }

  const rawVersion = searchParams.get("version")?.trim();
  if (rawVersion) {
    const upper = rawVersion.toUpperCase();
    if (!isValidBibleVersion(upper)) {
      return NextResponse.json(
        { error: `Versão inválida ('${rawVersion}'). Use NVI, NAA, NAC ou KJA.` },
        { status: 400 },
      );
    }
    filter.version = upper;
  }

  const rawBook = searchParams.get("book")?.trim();
  if (rawBook) {
    const normalized = normalizeBookId(rawBook);
    const bookMeta = getBibleBook(normalized);
    if (!bookMeta) {
      return NextResponse.json(
        { error: `Livro inválido ('${rawBook}').` },
        { status: 400 },
      );
    }
    filter.book = bookMeta.id;
  }

  const rawChapter = searchParams.get("chapter")?.trim();
  if (rawChapter) {
    const chapter = Number(rawChapter);
    if (!Number.isInteger(chapter) || chapter <= 0) {
      return NextResponse.json(
        { error: "Parâmetro 'chapter' deve ser um inteiro positivo." },
        { status: 400 },
      );
    }
    filter.chapter = chapter;
  }

  try {
    const items = await getDb().listHighlights(filter);
    return NextResponse.json({ items }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Erro ao consultar grifos salvos." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo JSON inválido." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Payload inválido." }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;
  const versionRaw = typeof raw.version === "string" ? raw.version.trim().toUpperCase() : "";
  if (!isValidBibleVersion(versionRaw)) {
    return NextResponse.json(
      { error: "Campo 'version' inválido. Use NVI, NAA, NAC ou KJA." },
      { status: 400 },
    );
  }

  const bookRaw = typeof raw.book === "string" ? raw.book.trim() : "";
  const bookMeta = bookRaw ? getBibleBook(bookRaw) : undefined;
  if (!bookMeta) {
    return NextResponse.json(
      { error: "Campo 'book' inválido ou ausente no catálogo canônico." },
      { status: 400 },
    );
  }

  const chapter = Number(raw.chapter);
  if (!Number.isInteger(chapter) || chapter <= 0 || chapter > bookMeta.chapters) {
    return NextResponse.json(
      { error: `Campo 'chapter' deve ser um inteiro entre 1 e ${bookMeta.chapters}.` },
      { status: 400 },
    );
  }

  const verse = Number(raw.verse);
  if (!Number.isInteger(verse) || verse <= 0) {
    return NextResponse.json(
      { error: "Campo 'verse' deve ser um inteiro positivo." },
      { status: 400 },
    );
  }

  const scope = typeof raw.scope === "string" ? raw.scope.trim() : "";
  if (!VALID_SCOPES.has(scope as HighlightScope)) {
    return NextResponse.json(
      { error: "Campo 'scope' deve ser 'verse' ou 'word'." },
      { status: 400 },
    );
  }

  const color = typeof raw.color === "string" ? raw.color.trim() : "";
  if (!VALID_COLORS.has(color as HighlightColor)) {
    return NextResponse.json(
      { error: "Campo 'color' deve ser 'gold', 'sage' ou 'clay'." },
      { status: 400 },
    );
  }

  let wordIndex: number | undefined;
  let wordText: string | undefined;

  if (scope === "word") {
    if (
      typeof raw.wordIndex !== "number" ||
      !Number.isInteger(raw.wordIndex) ||
      raw.wordIndex < 0
    ) {
      return NextResponse.json(
        { error: "Grifo de palavra exige 'wordIndex' inteiro maior ou igual a 0." },
        { status: 400 },
      );
    }
    const cleanWordText = typeof raw.wordText === "string" ? raw.wordText.trim() : "";
    if (!cleanWordText) {
      return NextResponse.json(
        { error: "Grifo de palavra exige 'wordText' não vazio." },
        { status: 400 },
      );
    }
    wordIndex = raw.wordIndex;
    wordText = cleanWordText.slice(0, 80);
  }

  const readerId =
    typeof raw.readerId === "string" && raw.readerId.trim().length > 0
      ? raw.readerId.trim().slice(0, 80)
      : "shared";

  try {
    const db = getDb();
    const existingForChapter = await db.listHighlights({
      readerId,
      version: versionRaw,
      book: bookMeta.id,
      chapter,
    });

    const matchingExisting = existingForChapter.find((h) => {
      if (h.verse !== verse || h.scope !== scope) return false;
      if (scope === "word") return h.wordIndex === wordIndex;
      return true;
    });

    const providedId =
      typeof raw.id === "string" && raw.id.trim().length > 0 ? raw.id.trim() : undefined;

    const highlight: BibleHighlight = {
      id: providedId || matchingExisting?.id || crypto.randomUUID(),
      readerId,
      version: versionRaw,
      book: bookMeta.id,
      chapter,
      verse,
      scope: scope as HighlightScope,
      color: color as HighlightColor,
      ...(scope === "word" ? { wordIndex, wordText } : {}),
      createdAt: matchingExisting?.createdAt ?? new Date().toISOString(),
    };

    const saved = await db.upsertHighlight(highlight);
    return NextResponse.json({ item: saved }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erro ao salvar grifo." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  let id = request.nextUrl.searchParams.get("id")?.trim() || "";

  if (!id) {
    try {
      const body = (await request.json()) as { id?: unknown };
      if (body && typeof body.id === "string") {
        id = body.id.trim();
      }
    } catch {
      // Sem corpo JSON; validado abaixo
    }
  }

  if (!id) {
    return NextResponse.json(
      { error: "Informe o 'id' do grifo via query param (?id=...) ou corpo JSON." },
      { status: 400 },
    );
  }

  try {
    const deleted = await getDb().deleteHighlight(id);
    if (!deleted) {
      return NextResponse.json(
        { error: `Grifo '${id}' não encontrado.` },
        { status: 404 },
      );
    }

    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Erro ao remover grifo." },
      { status: 500 },
    );
  }
}
