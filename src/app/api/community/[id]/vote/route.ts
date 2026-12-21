import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { upvoteCommunityQuestion } from "../../../../../lib/community.ts";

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

  let voterId: string | undefined;
  try {
    const rawText = await request.text();
    if (rawText.trim()) {
      const parsed = JSON.parse(rawText) as { voterId?: unknown };
      if (typeof parsed.voterId === "string" && parsed.voterId.trim()) {
        voterId = parsed.voterId.trim().slice(0, 120);
      }
    }
  } catch {
    return NextResponse.json(
      { error: "Corpo da requisição inválido. Envie JSON válido." },
      { status: 400 },
    );
  }

  try {
    const item = await upvoteCommunityQuestion(id, voterId);
    if (!item) {
      return NextResponse.json({ error: "Debate não encontrado." }, { status: 404 });
    }
    safeRevalidatePorQue(item.slug);
    return NextResponse.json({ item }, { status: 200 });
  } catch (err) {
    console.error("[api/community/[id]/vote] POST error:", err);
    return NextResponse.json(
      { error: "Não foi possível registrar o voto." },
      { status: 500 },
    );
  }
}
