import { HISTORICAL_ERAS } from "@/lib/chronology";
import type {
  HistoricalEntity,
  RelationshipEdge,
  SourceRecord,
  SubcontinentRegion,
  TerritoryFeature,
} from "@/types/historical";

export interface CoverageReport {
  totals: {
    entities: number;
    sources: number;
    territories: number;
    relationships: number;
    withMedia: number;
    withPhotographs: number;
    withSourceCheck: number;
    withIndependentReview: number;
    withPageRef: number;
    publishedCount: number;
    draftOrImportedCount: number;
    disputedOrCorrectionCount: number;
  };
  byEra: Array<{ key: string; label: string; spanLabel: string; count: number }>;
  byRegion: Array<{ region: SubcontinentRegion; count: number }>;
  byType: Record<string, number>;
  byVerificationStatus: Record<string, number>;
  emptyEraRegionCells: Array<{ eraKey: string; eraLabel: string; region: SubcontinentRegion }>;
}

const ALL_REGIONS: SubcontinentRegion[] = [
  "indus_northwest",
  "gangetic_plain",
  "deccan",
  "southern_peninsula",
  "eastern_bengal_odisha",
  "northeast_india",
  "western_gujarat_rajasthan",
  "central_india",
  "himalayan_kashmir",
  "maritime_islands",
  "transregional_afghan_central_asia",
  "sri_lanka_maldives",
];

export function computeCoverageMatrix(
  entities: HistoricalEntity[],
  sources: SourceRecord[],
  territories: TerritoryFeature[],
  relationships: RelationshipEdge[]
): CoverageReport {
  const eraCount = new Map<string, number>();
  const regionCount = new Map<SubcontinentRegion, number>();
  const byType: Record<string, number> = {};
  const byVerificationStatus: Record<string, number> = {};
  const occupiedCells = new Set<string>();

  for (const r of ALL_REGIONS) regionCount.set(r, 0);

  let withMedia = 0;
  let withPhotographs = 0;
  let withSourceCheck = 0;
  let withIndependentReview = 0;
  let withPageRef = 0;
  let publishedCount = 0;
  let draftOrImportedCount = 0;
  let disputedOrCorrectionCount = 0;

  for (const e of entities) {
    eraCount.set(e.eraKey, (eraCount.get(e.eraKey) ?? 0) + 1);
    byType[e.entityType] = (byType[e.entityType] ?? 0) + 1;
    byVerificationStatus[e.verificationStatus] =
      (byVerificationStatus[e.verificationStatus] ?? 0) + 1;

    for (const reg of e.regions) {
      regionCount.set(reg, (regionCount.get(reg) ?? 0) + 1);
      occupiedCells.add(`${e.eraKey}__${reg}`);
    }

    if (e.media.length > 0) withMedia += 1;
    if (e.media.some((m) => !m.isDiagrammaticPlate)) withPhotographs += 1;
    if (e.sourceCheck) withSourceCheck += 1;
    if (e.independentReview) withIndependentReview += 1;
    if (
      e.citations.some((c) => Boolean(c.pageReference)) ||
      e.claims.some((c) => c.citations.some((cit) => Boolean(cit.pageReference)))
    ) {
      withPageRef += 1;
    }

    if (e.verificationStatus === "published" || e.verificationStatus === "independently_reviewed") {
      publishedCount += 1;
    } else if (e.verificationStatus === "disputed" || e.verificationStatus === "needs_correction") {
      disputedOrCorrectionCount += 1;
    } else {
      draftOrImportedCount += 1;
    }
  }

  const emptyEraRegionCells: CoverageReport["emptyEraRegionCells"] = [];
  for (const era of HISTORICAL_ERAS) {
    for (const reg of ALL_REGIONS) {
      if (!occupiedCells.has(`${era.key}__${reg}`)) {
        emptyEraRegionCells.push({ eraKey: era.key, eraLabel: era.label, region: reg });
      }
    }
  }

  return {
    totals: {
      entities: entities.length,
      sources: sources.length,
      territories: territories.length,
      relationships: relationships.length,
      withMedia,
      withPhotographs,
      withSourceCheck,
      withIndependentReview,
      withPageRef,
      publishedCount,
      draftOrImportedCount,
      disputedOrCorrectionCount,
    },
    byEra: HISTORICAL_ERAS.map((era) => ({
      key: era.key,
      label: era.label,
      spanLabel: era.spanLabel,
      count: eraCount.get(era.key) ?? 0,
    })),
    byRegion: ALL_REGIONS.map((region) => ({
      region,
      count: regionCount.get(region) ?? 0,
    })).sort((a, b) => a.count - b.count),
    byType,
    byVerificationStatus,
    emptyEraRegionCells,
  };
}
