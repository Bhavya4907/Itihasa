import {
  SEED_ENTITIES,
  VERIFIED_SOURCES,
  HISTORICAL_TERRITORIES,
  KNOWLEDGE_GRAPH_RELATIONSHIPS,
  REGION_LABELS,
} from "../src/data/seed/index";
import { HISTORICAL_ERAS } from "../src/lib/chronology";
import type { EntityKind, SubcontinentRegion } from "../src/types/historical";

const ALL_KINDS: EntityKind[] = [
  "civilization",
  "empire",
  "kingdom",
  "polity",
  "dynasty",
  "person",
  "place",
  "settlement",
  "archaeological_site",
  "event",
  "battle_treaty",
  "period",
  "religion",
  "philosophical_school",
  "language",
  "literary_work",
  "scientific_discovery",
  "technology",
  "cultural_tradition",
  "community",
  "institution",
  "object",
  "document",
  "inscription",
  "manuscript",
  "cultural_topic",
];

const ALL_REGIONS = Object.keys(REGION_LABELS) as SubcontinentRegion[];

const byEra: Record<string, number> = {};
const byRegion: Record<string, number> = {};
const byType: Record<string, number> = {};
const eraRegionMatrix: Record<string, Record<string, number>> = {};

for (const era of HISTORICAL_ERAS) {
  byEra[era.key] = 0;
  eraRegionMatrix[era.key] = {};
  for (const reg of ALL_REGIONS) eraRegionMatrix[era.key][reg] = 0;
}
for (const reg of ALL_REGIONS) byRegion[reg] = 0;
for (const kind of ALL_KINDS) byType[kind] = 0;

let withMedia = 0;
let withRealPhoto = 0;
let withSourceCheck = 0;
let withPageRef = 0;
let claimsWithPageRef = 0;
let totalClaims = 0;
let withCoordSource = 0;
let placeCount = 0;
const entitiesMissingGraphEdge: string[] = [];

const edgeSlugs = new Set<string>();
for (const edge of KNOWLEDGE_GRAPH_RELATIONSHIPS) {
  edgeSlugs.add(edge.sourceSlug);
  edgeSlugs.add(edge.targetSlug);
}

for (const e of SEED_ENTITIES) {
  byEra[e.eraKey] = (byEra[e.eraKey] ?? 0) + 1;
  byType[e.entityType] = (byType[e.entityType] ?? 0) + 1;
  for (const r of e.regions) {
    byRegion[r] = (byRegion[r] ?? 0) + 1;
    if (eraRegionMatrix[e.eraKey]) {
      eraRegionMatrix[e.eraKey][r] = (eraRegionMatrix[e.eraKey][r] ?? 0) + 1;
    }
  }
  if (e.media.length > 0) withMedia += 1;
  if (e.media.some((m) => !m.isDiagrammaticPlate)) withRealPhoto += 1;
  if (e.sourceCheck) withSourceCheck += 1;
  if (e.citations.some((c) => Boolean(c.pageReference))) withPageRef += 1;
  totalClaims += e.claims.length;
  claimsWithPageRef += e.claims.filter((c) => c.citations.some((cit) => Boolean(cit.pageReference))).length;
  if (e.placeDetails) {
    placeCount += 1;
    if (e.placeDetails.coordinateSource) withCoordSource += 1;
  }
  if (!edgeSlugs.has(e.slug)) {
    entitiesMissingGraphEdge.push(e.slug);
  }
}

console.log("=== ITIHASA COVERAGE MATRIX ===");
console.log(
  JSON.stringify(
    {
      totals: {
        entities: SEED_ENTITIES.length,
        sources: VERIFIED_SOURCES.length,
        territories: HISTORICAL_TERRITORIES.length,
        relationships: KNOWLEDGE_GRAPH_RELATIONSHIPS.length,
        claims: totalClaims,
        claimsWithPageRef,
        entitiesWithPageRef: withPageRef,
        entitiesWithSourceCheck: withSourceCheck,
        entitiesWithMedia: withMedia,
        entitiesWithPhotograph: withRealPhoto,
        placesTotal: placeCount,
        placesWithCoordSource: withCoordSource,
        entitiesWithoutGraphEdge: entitiesMissingGraphEdge.length,
      },
      byEra,
      byRegion,
      missingEntityTypes: Object.entries(byType)
        .filter(([, count]) => count === 0)
        .map(([k]) => k),
      byType,
      emptyEraRegionCells: HISTORICAL_ERAS.flatMap((era) =>
        ALL_REGIONS.filter((reg) => eraRegionMatrix[era.key][reg] === 0).map((reg) => `${era.key} x ${reg}`)
      ),
    },
    null,
    2
  )
);
