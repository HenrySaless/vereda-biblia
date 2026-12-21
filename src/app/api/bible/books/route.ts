import { NextResponse } from "next/server";
import { bibleCatalog, SUPPORTED_VERSIONS } from "../../../../data/bible-catalog.ts";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      books: bibleCatalog,
      versions: [...SUPPORTED_VERSIONS],
    },
    { status: 200 },
  );
}
