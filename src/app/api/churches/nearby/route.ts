import { NextResponse } from "next/server";
import { MAX_NEARBY_KM } from "../../../../lib/churches.ts";
import { findNearbyChurches } from "../../../../lib/churches-nearby.ts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = Number(searchParams.get("lat"));
  const lng = Number(searchParams.get("lng"));
  const rawRadius = Number(searchParams.get("radiusKm") ?? MAX_NEARBY_KM);

  if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return NextResponse.json(
      { error: "Coordenadas inválidas. Informe lat e lng válidos." },
      { status: 400 },
    );
  }

  const radiusKm = Number.isFinite(rawRadius) ? Math.min(Math.max(1, rawRadius), MAX_NEARBY_KM) : MAX_NEARBY_KM;
  const result = await findNearbyChurches({ lat, lng }, radiusKm);

  return NextResponse.json(result, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1800",
    },
  });
}
