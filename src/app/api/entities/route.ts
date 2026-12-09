import { NextRequest, NextResponse } from "next/server";
import { getAllEntities } from "@/lib/data/repository";
import { searchEntities } from "@/lib/search";
import type { EntityKind, SubcontinentRegion } from "@/types/historical";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const entities = await getAllEntities();

  const entityType = (searchParams.get("type") ?? "all") as EntityKind | "all";
  const eraKey = searchParams.get("era") ?? "all";
  const region = (searchParams.get("region") ?? "all") as SubcontinentRegion | "all";
  const q = searchParams.get("q") ?? "";
  const yearParam = searchParams.get("year");
  const year = yearParam ? Number.parseInt(yearParam, 10) : null;
  const limit = Math.min(Number.parseInt(searchParams.get("limit") ?? "50", 10) || 50, 200);
  const cursor = Number.parseInt(searchParams.get("cursor") ?? "0", 10) || 0;

  const hits = searchEntities(entities, {
    q,
    entityType,
    eraKey,
    region,
    year: year && year !== 0 ? year : null,
  });

  const sliced = hits.slice(cursor, cursor + limit).map((h) => h.entity);
  const nextCursor = cursor + limit < hits.length ? cursor + limit : null;

  return NextResponse.json({
    total: hits.length,
    nextCursor,
    items: sliced,
  });
}
