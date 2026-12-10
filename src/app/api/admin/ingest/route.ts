import { localEditorialEnabled } from "@/config/release";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addIngestedEntities } from "@/lib/data/repository";
import {
  parseCsvIngestion,
  parseGeoJsonIngestion,
  parseJsonIngestion,
  parseTeiXmlIngestion,
} from "@/lib/ingestion/adapters";
import type { EntityKind, HistoricalEntity, SubcontinentRegion } from "@/types/historical";

const ingestRequestSchema = z.object({
  format: z.enum(["json", "csv", "geojson", "tei-xml"]),
  payload: z.string().min(4),
  commitAsDraft: z.boolean().default(true),
});

export async function POST(request: NextRequest) {
  if (!localEditorialEnabled) return new Response(null, { status: 404 });
  try {
    const body = await request.json();
    const parsedReq = ingestRequestSchema.safeParse(body);
    if (!parsedReq.success) {
      return NextResponse.json(
        { error: "Invalid ingestion request", details: parsedReq.error.issues },
        { status: 400 }
      );
    }

    const { format, payload, commitAsDraft } = parsedReq.data;
    const result =
      format === "json"
        ? parseJsonIngestion(payload)
        : format === "csv"
        ? parseCsvIngestion(payload)
        : format === "geojson"
        ? parseGeoJsonIngestion(payload)
        : parseTeiXmlIngestion(payload);

    let committedCount = 0;
    if (commitAsDraft && result.accepted.length > 0) {
      const now = new Date().toISOString().slice(0, 10);
      const mapped: HistoricalEntity[] = result.accepted.map((draft, idx) => ({
        permanentId: draft.permanentId || `ITH-ING-${Date.now()}-${idx + 1}`,
        entityType: (draft.entityType as EntityKind) || "place",
        slug: draft.slug,
        canonicalName: draft.canonicalName,
        nativeName: draft.nativeName,
        summary: draft.summary,
        overview: [draft.summary],
        historicalBackground: [
          `Imported via ${format.toUpperCase()} ingestion adapter. Source: ${draft.sourceCitation}.`,
        ],
        date: {
          startYear: draft.startYear,
          endYear: draft.endYear,
          precision: "circa",
          certainty: draft.certainty,
          displayLabel: draft.displayDate,
        },
        eraKey: "unassigned",
        regions: draft.regions as SubcontinentRegion[],
        topics: ["Imported Dataset"],
        alternateNames: [],
        infobox: {
          "Ingestion Format": format.toUpperCase(),
          "Provenance Source": draft.sourceCitation,
          License: draft.license,
        },
        claims: [],
        uncertaintyNotes: ["Awaiting editorial verification after structured import."],
        citations: [],
        media: [],
        verificationStatus: "source_verification",
        completenessScore: 55,
        recentlyUpdatedAt: now,
        revisions: [
          {
            revisionNumber: 1,
            date: now,
            author: "Structured Ingestion Adapter",
            summary: `Imported (${format}) awaiting editorial review.`,
            stage: "source_verification",
          },
        ],
      }));
      committedCount = await addIngestedEntities(mapped);
    }

    return NextResponse.json({
      result,
      committedCount,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Failed to ingest payload" },
      { status: 400 }
    );
  }
}
