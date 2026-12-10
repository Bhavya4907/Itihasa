import { doesYearFallInRange } from "@/lib/chronology";
import type { EntityKind, HistoricalEntity, SubcontinentRegion } from "@/types/historical";

export interface SearchQueryOptions {
  q?: string;
  entityType?: EntityKind | "all";
  eraKey?: string;
  region?: SubcontinentRegion | "all";
  year?: number | null;
  topic?: string;
  language?: string;
  objectType?: string;
  certainty?: string;
  hasMedia?: boolean;
  verificationTier?: "all" | "reviewed" | "source_checked";
}

export interface SearchResultHit {
  entity: HistoricalEntity;
  score: number;
  matchedFields: string[];
}

export function levenshteinDistance(a: string, b: string): number {
  const s = a.toLowerCase();
  const t = b.toLowerCase();
  if (s === t) return 0;
  if (!s.length) return t.length;
  if (!t.length) return s.length;

  const matrix: number[][] = Array.from({ length: s.length + 1 }, () =>
    new Array<number>(t.length + 1).fill(0)
  );

  for (let i = 0; i <= s.length; i += 1) matrix[i][0] = i;
  for (let j = 0; j <= t.length; j += 1) matrix[0][j] = j;

  for (let i = 1; i <= s.length; i += 1) {
    for (let j = 1; j <= t.length; j += 1) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[s.length][t.length];
}

function tokenFuzzyMatch(queryToken: string, candidate: string): number {
  const q = queryToken.toLowerCase().trim();
  const c = candidate.toLowerCase().trim();
  if (!q || !c) return 0;
  if (c === q) return 100;
  if (c.startsWith(q)) return 85;
  if (c.includes(q)) return 65;

  const words = c.split(/[\s\-/,()]+/).filter(Boolean);
  let best = 0;
  for (const word of words) {
    if (Math.abs(word.length - q.length) > 2) continue;
    const dist = levenshteinDistance(q, word);
    const maxDist = q.length >= 6 ? 2 : 1;
    if (dist <= maxDist) {
      best = Math.max(best, 50 - dist * 15);
    }
  }
  return best;
}

export function searchEntities(
  entities: HistoricalEntity[],
  options: SearchQueryOptions
): SearchResultHit[] {
  const q = (options.q ?? "").trim();
  const queryTokens = q ? q.split(/\s+/).filter(Boolean) : [];
  const parsedYear =
    options.year !== undefined && options.year !== null && options.year !== 0
      ? options.year
      : null;

  const hits: SearchResultHit[] = [];

  for (const entity of entities) {
    if (options.entityType && options.entityType !== "all" && entity.entityType !== options.entityType) {
      continue;
    }
    if (options.eraKey && options.eraKey !== "all" && entity.eraKey !== options.eraKey) {
      continue;
    }
    if (options.region && options.region !== "all" && !entity.regions.includes(options.region)) {
      continue;
    }
    if (options.certainty && options.certainty !== "all" && entity.date.certainty !== options.certainty) {
      continue;
    }
    if (options.hasMedia && entity.media.length === 0) {
      continue;
    }
    if (options.verificationTier === "source_checked" && !entity.sourceCheck) {
      continue;
    }
    if (options.verificationTier === "reviewed" && !entity.independentReview) {
      continue;
    }
    if (
      options.topic &&
      options.topic !== "all" &&
      !entity.topics.some((t) => t.toLowerCase().includes(options.topic!.toLowerCase()))
    ) {
      continue;
    }
    if (
      options.language &&
      options.language !== "all" &&
      !entity.documentDetails?.languageName.toLowerCase().includes(options.language.toLowerCase()) &&
      !entity.alternateNames.some((n) => n.languageCode.toLowerCase() === options.language!.toLowerCase())
    ) {
      continue;
    }
    if (
      options.objectType &&
      options.objectType !== "all" &&
      entity.objectDetails?.objectType !== options.objectType
    ) {
      continue;
    }
    if (parsedYear !== null && !doesYearFallInRange(parsedYear, entity.date.startYear, entity.date.endYear)) {
      continue;
    }

    if (queryTokens.length === 0) {
      hits.push({ entity, score: 10, matchedFields: ["filter"] });
      continue;
    }

    const matchedFields = new Set<string>();
    let totalScore = 0;

    for (const token of queryTokens) {
      let tokenBest = 0;

      const nameScore = tokenFuzzyMatch(token, entity.canonicalName);
      if (nameScore > 0) {
        tokenBest = Math.max(tokenBest, nameScore * 1.6);
        matchedFields.add("canonical_name");
      }

      if (entity.nativeName) {
        const nativeScore = tokenFuzzyMatch(token, entity.nativeName);
        if (nativeScore > 0) {
          tokenBest = Math.max(tokenBest, nativeScore * 1.5);
          matchedFields.add("native_name");
        }
      }

      for (const alt of entity.alternateNames) {
        const altScore = tokenFuzzyMatch(token, alt.name);
        const translitScore = alt.transliteration ? tokenFuzzyMatch(token, alt.transliteration) : 0;
        const bestAlt = Math.max(altScore, translitScore);
        if (bestAlt > 0) {
          tokenBest = Math.max(tokenBest, bestAlt * 1.4);
          matchedFields.add(`alias:${alt.nameType}`);
        }
      }

      if (entity.placeDetails) {
        for (const histName of entity.placeDetails.historicalNames) {
          const s = tokenFuzzyMatch(token, histName);
          if (s > 0) {
            tokenBest = Math.max(tokenBest, s * 1.3);
            matchedFields.add("historical_place_name");
          }
        }
      }

      const summaryScore = tokenFuzzyMatch(token, entity.summary);
      if (summaryScore > 0) {
        tokenBest = Math.max(tokenBest, summaryScore * 0.8);
        matchedFields.add("summary");
      }

      const topicJoin = [...entity.topics, ...entity.regions, entity.date.displayLabel].join(" ");
      const metaScore = tokenFuzzyMatch(token, topicJoin);
      if (metaScore > 0) {
        tokenBest = Math.max(tokenBest, metaScore * 0.9);
        matchedFields.add("metadata");
      }

      if (entity.objectDetails) {
        const objScore = tokenFuzzyMatch(
          token,
          `${entity.objectDetails.objectType} ${entity.objectDetails.materials.join(" ")} ${entity.objectDetails.currentRepository}`
        );
        if (objScore > 0) {
          tokenBest = Math.max(tokenBest, objScore * 0.95);
          matchedFields.add("object_metadata");
        }
      }

      if (entity.documentDetails) {
        const docScore = tokenFuzzyMatch(
          token,
          `${entity.documentDetails.languageName} ${entity.documentDetails.scriptName} ${entity.documentDetails.repositoryName}`
        );
        if (docScore > 0) {
          tokenBest = Math.max(tokenBest, docScore * 0.95);
          matchedFields.add("document_metadata");
        }
      }

      totalScore += tokenBest;
    }

    if (totalScore > 0 && matchedFields.size > 0) {
      hits.push({
        entity,
        score: Math.round(totalScore),
        matchedFields: Array.from(matchedFields),
      });
    }
  }

  return hits.sort((a, b) => b.score - a.score);
}

export function groupSearchHits(hits: SearchResultHit[]): Record<string, SearchResultHit[]> {
  return hits.reduce<Record<string, SearchResultHit[]>>((acc, hit) => {
    const key = hit.entity.entityType;
    if (!acc[key]) acc[key] = [];
    acc[key].push(hit);
    return acc;
  }, {});
}

export function summarizeSearch(hits: SearchResultHit[], q: string, limit?: number) {
  const grouped = groupSearchHits(hits);
  const subset = typeof limit === "number" && limit > 0 ? hits.slice(0, limit) : hits;

  return {
    query: q,
    total: hits.length,
    hits: subset.map((h) => ({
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
      hasMedia: h.entity.media.length > 0,
      thumbUrl: h.entity.media[0]?.assetUrl,
      sourceChecked: Boolean(h.entity.sourceCheck),
      independentlyReviewed: Boolean(h.entity.independentReview),
    })),
    groupedCounts: Object.fromEntries(
      Object.entries(grouped).map(([k, list]) => [k, list.length])
    ),
  };
}
