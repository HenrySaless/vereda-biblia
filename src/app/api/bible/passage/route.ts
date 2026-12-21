import { NextRequest, NextResponse } from "next/server";
import { BibleApiValidationError, fetchBiblePassage } from "../../../../lib/bible-api.ts";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const rawVersion = searchParams.get("version");
  const rawBook = searchParams.get("book");
  const rawChapter = searchParams.get("chapter");

  if (!rawBook || !rawBook.trim()) {
    return NextResponse.json(
      { error: "Parâmetro 'book' é obrigatório (ex.: ?version=NVI&book=jo&chapter=3)." },
      { status: 400 },
    );
  }

  if (!rawChapter || !rawChapter.trim()) {
    return NextResponse.json(
      { error: "Parâmetro 'chapter' é obrigatório e deve ser um inteiro positivo." },
      { status: 400 },
    );
  }

  const version = rawVersion === null ? "NVI" : rawVersion;
  const chapter = Number(rawChapter);

  try {
    const result = await fetchBiblePassage({
      version,
      book: rawBook,
      chapter,
    });
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    if (err instanceof BibleApiValidationError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    return NextResponse.json(
      { error: "Não foi possível carregar a passagem bíblica solicitada." },
      { status: 500 },
    );
  }
}
