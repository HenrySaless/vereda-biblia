import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  createCommunityQuestion,
  listCommunityQuestions,
  validateNewQuestion,
} from "../../../lib/community.ts";

export const dynamic = "force-dynamic";

function safeRevalidatePorQue(slug: string) {
  try {
    revalidatePath("/por-que");
    revalidatePath(`/por-que/${slug}`);
  } catch {
    // Ignora caso executado fora do contexto de request do Next.js (ex.: testes unitários)
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const result = await listCommunityQuestions({
      q: searchParams.get("q"),
      filter: searchParams.get("filter"),
      sort: searchParams.get("sort"),
    });
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("[api/community] GET error:", err);
    return NextResponse.json(
      { error: "Não foi possível carregar os debates da comunidade." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corpo da requisição inválido. Envie JSON válido." },
      { status: 400 },
    );
  }

  const validation = validateNewQuestion(body);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const item = await createCommunityQuestion(validation.data);
    safeRevalidatePorQue(item.slug);
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    console.error("[api/community] POST error:", err);
    return NextResponse.json(
      { error: "Não foi possível publicar a pergunta no banco de dados." },
      { status: 500 },
    );
  }
}
