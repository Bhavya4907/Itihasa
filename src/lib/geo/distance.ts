import { doesYearFallInRange } from "@/lib/chronology";
import type { HistoricalEntity, TerritoryFeature } from "@/types/historical";

export interface AtlasEraCheckpoint {
  year: number;
  label: string;
  shortLabel: string;
}

export const ATLAS_ERA_CHECKPOINTS: AtlasEraCheckpoint[] = [
  { year: -2500, label: "c. 2500 BCE · Mature Harappan", shortLabel: "2500 BCE" },
  { year: -1200, label: "c. 1200 BCE · Vedic & Iron Age", shortLabel: "1200 BCE" },
  { year: -500, label: "c. 500 BCE · Mahajanapadas", shortLabel: "500 BCE" },
  { year: -256, label: "c. 256 BCE · Ashokan Edicts", shortLabel: "256 BCE" },
  { year: 100, label: "c. 100 CE · Satavahana & Kushan", shortLabel: "100 CE" },
  { year: 400, label: "c. 400 CE · Classical Gupta–Vakataka", shortLabel: "400 CE" },
  { year: 800, label: "c. 800 CE · Tripartite Struggle", shortLabel: "800 CE" },
  { year: 1025, label: "c. 1025 CE · Imperial Chola", shortLabel: "1025 CE" },
  { year: 1290, label: "c. 1290 CE · Sultanate & Ahom", shortLabel: "1290 CE" },
  { year: 1540, label: "c. 1540 CE · Vijayanagara & Deccan", shortLabel: "1540 CE" },
  { year: 1600, label: "c. 1600 CE · Mughal Zenith", shortLabel: "1600 CE" },
  { year: 1760, label: "c. 1760 CE · Maratha Confederacy", shortLabel: "1760 CE" },
  { year: 1820, label: "c. 1820 CE · Sikh Empire & Company Rule", shortLabel: "1820 CE" },
  { year: 1947, label: "1947 CE · Independence & Partition", shortLabel: "1947 CE" },
];

export type AtlasPointCategory =
  | "settlement"
  | "archaeology"
  | "religion_education"
  | "fort_monument"
  | "inscription";

export interface NearbyPlaceHit {
  entity: HistoricalEntity;
  distanceKm: number;
}

export interface PeriodDeltaSummary {
  yearA: number;
  yearB: number;
  territoriesGained: TerritoryFeature[];
  territoriesEnded: TerritoryFeature[];
  territoriesPersisting: TerritoryFeature[];
  placesActiveA: number;
  placesActiveB: number;
  placesNewlyActive: HistoricalEntity[];
  placesNoLongerActive: HistoricalEntity[];
}

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const rKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(rKm * c);
}

export function findNearbyPlaces(
  targetLat: number,
  targetLon: number,
  places: HistoricalEntity[],
  excludeSlug?: string,
  maxDistanceKm = 650,
  limit = 5
): NearbyPlaceHit[] {
  return places
    .filter((p) => p.placeDetails && p.slug !== excludeSlug)
    .map((entity) => ({
      entity,
      distanceKm: haversineKm(
        targetLat,
        targetLon,
        entity.placeDetails!.latitude,
        entity.placeDetails!.longitude
      ),
    }))
    .filter((item) => item.distanceKm <= maxDistanceKm)
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}

/**
 * Steps a chronological integer year while omitting Year 0 (-1 BCE <-> +1 CE).
 */
export function stepAtlasYearSkippingZero(
  currentYear: number,
  delta: number,
  minYear = -3000,
  maxYear = 2026
): number {
  if (delta === 0) return currentYear === 0 ? 1 : currentYear;
  let next = currentYear + delta;
  if (currentYear < 0 && next >= 0) {
    next += 1;
  } else if (currentYear > 0 && next <= 0) {
    next -= 1;
  }
  if (next === 0) {
    next = delta > 0 ? 1 : -1;
  }
  return Math.max(minYear, Math.min(maxYear, next));
}

export function stepAtlasEraCheckpoint(
  currentYear: number,
  direction: "prev" | "next"
): number {
  if (direction === "next") {
    const found = ATLAS_ERA_CHECKPOINTS.find((cp) => cp.year > currentYear);
    return found ? found.year : ATLAS_ERA_CHECKPOINTS[ATLAS_ERA_CHECKPOINTS.length - 1].year;
  }
  const reverse = [...ATLAS_ERA_CHECKPOINTS].reverse();
  const found = reverse.find((cp) => cp.year < currentYear);
  return found ? found.year : ATLAS_ERA_CHECKPOINTS[0].year;
}

export function classifyAtlasPointCategory(entity: HistoricalEntity): AtlasPointCategory {
  if (
    entity.entityType === "inscription" ||
    entity.documentDetails?.documentType === "stone_inscription" ||
    entity.documentDetails?.documentType === "copper_plate"
  ) {
    return "inscription";
  }
  const pt = entity.placeDetails?.placeType;
  if (pt === "archaeological_site") return "archaeology";
  if (pt === "temple" || pt === "monastery" || pt === "mosque" || entity.entityType === "institution") {
    return "religion_education";
  }
  if (pt === "fort" || pt === "palace") {
    return "fort_monument";
  }
  return "settlement";
}

export function isCityExplorerEligible(entity: HistoricalEntity): boolean {
  if (!entity.placeDetails) return false;
  if (entity.entityType === "settlement") return true;
  const pt = entity.placeDetails.placeType;
  return pt === "city" || pt === "port" || pt === "settlement" || pt === "archaeological_site";
}

export function computePeriodDelta(
  yearA: number,
  yearB: number,
  territories: TerritoryFeature[],
  places: HistoricalEntity[]
): PeriodDeltaSummary {
  const safeA = yearA === 0 ? -1 : yearA;
  const safeB = yearB === 0 ? 1 : yearB;

  const activeTerrA = new Set(
    territories.filter((t) => doesYearFallInRange(safeA, t.startYear, t.endYear)).map((t) => t.id)
  );
  const activeTerrB = new Set(
    territories.filter((t) => doesYearFallInRange(safeB, t.startYear, t.endYear)).map((t) => t.id)
  );

  const territoriesGained = territories.filter((t) => !activeTerrA.has(t.id) && activeTerrB.has(t.id));
  const territoriesEnded = territories.filter((t) => activeTerrA.has(t.id) && !activeTerrB.has(t.id));
  const territoriesPersisting = territories.filter((t) => activeTerrA.has(t.id) && activeTerrB.has(t.id));

  const placesA = places.filter((p) => doesYearFallInRange(safeA, p.date.startYear, p.date.endYear));
  const placesB = places.filter((p) => doesYearFallInRange(safeB, p.date.startYear, p.date.endYear));
  const setA = new Set(placesA.map((p) => p.slug));
  const setB = new Set(placesB.map((p) => p.slug));

  return {
    yearA: safeA,
    yearB: safeB,
    territoriesGained,
    territoriesEnded,
    territoriesPersisting,
    placesActiveA: placesA.length,
    placesActiveB: placesB.length,
    placesNewlyActive: placesB.filter((p) => !setA.has(p.slug)).slice(0, 6),
    placesNoLongerActive: placesA.filter((p) => !setB.has(p.slug)).slice(0, 6),
  };
}
