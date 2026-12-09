import { NextRequest, NextResponse } from "next/server";
import { getAllEntities, saveSearchQuery } from "@/lib/data/repository";
import { groupSearchHits, searchEntities } from "@/lib/search";
import type { EntityKind, SubcontinentRegion } from "@/types/historical";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q") ?? "";
  const entityType = (searchParams.get("type") ?? "all") as EntityKind | "all";
  const eraKey = searchParams.get("era") ?? "all";
  const region = (searchParams.get("region") ?? "all") as SubcontinentRegion | "all";
  const topic = searchParams.get("topic") ?? "all";
  const language = searchParams.get("language") ?? "all";
  const objectType = searchParams.get("objectType") ?? "all";
  const yearParam = searchParams.get("year");
  const year = yearParam ? Number.parseInt(yearParam, 10) : null;

  if (year === 0) {
    return NextResponse.json(
      { error: "Year 0 does not exist in historical chronology; specify -1 (1 BCE) or 1 (1 CE)." },
      { status: 400 }
    );
  }

  const entities = await getAllEntities();
  const hits = searchEntities(entities, {
    q,
    entityType,
    eraKey,
    region,
    topic,
    language,
    objectType,
    year,
  });

  if (q.trim() && searchParams.get("save") === "true") {
    await saveSearchQuery(q.trim());
  }

  const grouped = groupSearchHits(hits);

  return NextResponse.json({
    query: q,
    total: hits.length,
    hits: hits.map((h) => ({
      slug: h.entity.slug,
      permanentId: h.entity.permanentId,
      canonicalName: h.entity.canonicalName,
      nativeName: h.entity.nativeName,
      entityType: h.entity.entityType,
      displayDate: h.entity.date.displayLabel,
      certainty: h.entity.date.certainty,
      summary: h.entity.summary,
      score: h.score,
      matchedFields: h.matchedFields,
    })),
    groupedCounts: Object.fromEntries(
      Object.entries(grouped).map(([k, list]) => [k, list.length])
    ),
  });
}
