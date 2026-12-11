import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { toCorpusBibtex, toCorpusCslJson } from "@/lib/citations/export";
import { getAllEntities, getSourcesMap, getStaticCatalogData } from "@/lib/data/repository";

function csvEscape(val: string): string {
  if (val.includes(",") || val.includes('"') || val.includes("\n")) {
    return `"${val.replaceAll('"', '""')}"`;
  }
  return val;
}

export async function GET(request: NextRequest) {
  const format = request.nextUrl.searchParams.get("format") ?? "json";
  const entities = await getAllEntities();
  const catalog = getStaticCatalogData();

  if (format === "bibtex") {
    const sourcesMap = await getSourcesMap();
    const bib = toCorpusBibtex(entities, sourcesMap, siteConfig.url);
    return new NextResponse(bib, {
      status: 200,
      headers: {
        "Content-Type": "application/x-bibtex; charset=utf-8",
        "Content-Disposition": 'attachment; filename="itihasa-corpus.bib"',
      },
    });
  }

  if (format === "csl" || format === "csl-json") {
    const sourcesMap = await getSourcesMap();
    return NextResponse.json(toCorpusCslJson(entities, sourcesMap, siteConfig.url), {
      headers: {
        "Content-Type": "application/vnd.citationstyles.csl+json; charset=utf-8",
        "Content-Disposition": 'attachment; filename="itihasa-corpus.csl.json"',
      },
    });
  }

  if (format === "csv") {
    const header = [
      "permanent_id",
      "entity_type",
      "slug",
      "canonical_name",
      "native_name",
      "start_year",
      "end_year",
      "display_date",
      "certainty",
      "regions",
      "summary",
    ].join(",");

    const rows = entities.map((e) =>
      [
        e.permanentId,
        e.entityType,
        e.slug,
        e.canonicalName,
        e.nativeName ?? "",
        e.date.startYear ?? "",
        e.date.endYear ?? "",
        e.date.displayLabel,
        e.date.certainty,
        e.regions.join(";"),
        e.summary,
      ]
        .map((cell) => csvEscape(String(cell)))
        .join(",")
    );

    return new NextResponse([header, ...rows].join("\n"), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="itihasa-entities.csv"',
      },
    });
  }

  if (format === "geojson") {
    const placeFeatures = entities
      .filter((e) => e.placeDetails)
      .map((e) => ({
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [e.placeDetails!.longitude, e.placeDetails!.latitude],
        },
        properties: {
          permanentId: e.permanentId,
          slug: e.slug,
          name: e.canonicalName,
          placeType: e.placeDetails!.placeType,
          displayDate: e.date.displayLabel,
          certainty: e.date.certainty,
        },
      }));

    return NextResponse.json(
      {
        type: "FeatureCollection",
        features: placeFeatures,
      },
      {
        headers: {
          "Content-Disposition": 'attachment; filename="itihasa-places.geojson"',
        },
      }
    );
  }

  return NextResponse.json(
    {
      exportedAt: new Date().toISOString(),
      totalEntities: entities.length,
      entities,
      sources: catalog.sources,
      relationships: catalog.relationships,
    },
    {
      headers: {
        "Content-Disposition": 'attachment; filename="itihasa-dataset.json"',
      },
    }
  );
}
