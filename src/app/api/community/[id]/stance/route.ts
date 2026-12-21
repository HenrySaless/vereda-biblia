import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { addCommunityStance, validateStance } from "../../../../../lib/community.ts";

export const dynamic = "force-dynamic";

function safeRevalidatePorQue(slug: string) {
  try {
    revalidatePath("/por-que");
    revalidatePath(`/por-que/${slug}`);
  } catch {
    // Ignora caso executado fora do contexto de request do Next.js (ex.: testes unitários)
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  if (!id || !id.trim()) {
    return NextResponse.json({ error: "Identificador do debate inválido." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corpo da requisição inválido. Envie JSON válido." },
      { status: 400 },
    );
  }

  const validation = validateStance(body);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const result = await addCommunityStance(id, validation.data);
    if (!result) {
      return NextResponse.json({ error: "Debate não encontrado." }, { status: 404 });
    }
    safeRevalidatePorQue(result.item.slug);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error("[api/community/[id]/stance] POST error:", err);
    return NextResponse.json(
      { error: "Não foi possível registrar seu posicionamento." },
      { status: 500 },
    );
  }
}
