import { NextRequest, NextResponse } from "next/server";
import { doesYearFallInRange } from "@/lib/chronology";
import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";

export async function GET(request: NextRequest) {
  const yearParam = request.nextUrl.searchParams.get("year");
  const year = yearParam ? Number.parseInt(yearParam, 10) : null;

  if (year === 0) {
    return NextResponse.json(
      { error: "Year 0 does not exist in historical chronology." },
      { status: 400 }
    );
  }

  const { territories, routes } = getStaticCatalogData();
  const entities = await getAllEntities();

  const filteredTerritories =
    year !== null
      ? territories.filter((t) => doesYearFallInRange(year, t.startYear, t.endYear))
      : territories;

  const filteredRoutes =
    year !== null
      ? routes.filter(
          (r) =>
            r.featureType === "river" ||
            doesYearFallInRange(year, r.startYear, r.endYear)
        )
      : routes;

  const placeFeatures = entities
    .filter((e) => e.placeDetails)
    .filter((e) =>
      year !== null ? doesYearFallInRange(year, e.date.startYear, e.date.endYear) : true
    )
    .map((e) => ({
      type: "Feature" as const,
      geometry: {
        type: "Point" as const,
        coordinates: [e.placeDetails!.longitude, e.placeDetails!.latitude],
      },
      properties: {
        kind: "place",
        coordinateSource: e.placeDetails!.coordinateSource ?? null,
        slug: e.slug,
        permanentId: e.permanentId,
        name: e.canonicalName,
        placeType: e.placeDetails!.placeType,
        displayDate: e.date.displayLabel,
        certainty: e.date.certainty,
        historicalNames: e.placeDetails!.historicalNames.join(", "),
      },
    }));

  const territoryFeatures = filteredTerritories.map((t) => ({
    type: "Feature" as const,
    geometry: {
      type: "Polygon" as const,
      coordinates: t.coordinates,
    },
    properties: {
      kind: "territory",
      sourceId: t.sourceId,
      geometryBasis: t.reconstructionMethodology || "Editorial reconstruction",
      boundaryKind: t.boundaryKind ?? (t.certainty === "well_established" ? "documented_boundary" : "approximate_territory"),
      supportingEvidence: t.supportingEvidence ?? null,
      id: t.id,
      politySlug: t.politySlug,
      name: t.name,
      certainty: t.certainty,
      fillColor: t.fillColor,
      strokeColor: t.strokeColor,
      note: t.note,
      startYear: t.startYear,
      endYear: t.endYear,
    },
  }));

  const routeFeatures = filteredRoutes.map((r) => ({
    type: "Feature" as const,
    geometry: {
      type: "LineString" as const,
      coordinates: r.coordinates,
    },
    properties: {
      kind: "route",
      geometryBasis: "Schematic course",
      id: r.id,
      name: r.name,
      featureType: r.featureType,
      certainty: r.certainty,
      description: r.description,
    },
  }));

  return NextResponse.json({
    type: "FeatureCollection",
    metadata: { yearFilter: year },
    features: [...territoryFeatures, ...routeFeatures, ...placeFeatures],
  });
}
