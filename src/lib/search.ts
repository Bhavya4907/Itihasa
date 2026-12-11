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
  polity?: string;
  sourceId?: string;
  certainty?: string;
  hasMedia?: boolean;
  verificationTier?: "all" | "reviewed" | "source_checked";
  allowPlaceFamily?: boolean;
}

export interface ParsedNaturalHistoricalQuery {
  rawQuery: string;
  effectiveQuery: string;
  inferredYear: number | null;
  inferredEntityType: EntityKind | "all" | null;
  inferredPlaceFamily: boolean;
  inferredRegion: SubcontinentRegion | null;
  inferredPolity: string | null;
  inferredWesternPort: boolean;
  appliedHints: string[];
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

export function parseNaturalHistoricalQuery(rawQuery: string): ParsedNaturalHistoricalQuery {
  const original = rawQuery.trim();
  const lower = original.toLowerCase();
  const appliedHints: string[] = [];

  let inferredYear: number | null = null;
  let inferredEntityType: EntityKind | "all" | null = null;
  let inferredPlaceFamily = false;
  let inferredRegion: SubcontinentRegion | null = null;
  let inferredPolity: string | null = null;
  let inferredWesternPort = false;
  let working = original;

  // 1. Explicit BCE / CE year phrases e.g. "around 300 BCE", "in 1025 CE"
  const bceMatch = working.match(/(?:around|circa|c\.?|near|in)?\s*(\d{1,5})\s*bce\b/i);
  const ceMatch = working.match(/(?:around|circa|c\.?|near|in)?\s*(\d{1,4})\s*ce\b/i);
  if (bceMatch) {
    const val = Number.parseInt(bceMatch[1], 10);
    if (val > 0) {
      inferredYear = -val;
      appliedHints.push(`Year ≈ ${val} BCE`);
      working = working.replace(bceMatch[0], " ");
    }
  } else if (ceMatch) {
    const val = Number.parseInt(ceMatch[1], 10);
    if (val > 0) {
      inferredYear = val;
      appliedHints.push(`Year ≈ ${val} CE`);
      working = working.replace(ceMatch[0], " ");
    }
  }

  // 2. Contemporary anchor phrases e.g. "contemporary with Ashoka"
  if (/\bcontemporary\s+with\s+ashoka\b/i.test(lower)) {
    inferredYear = inferredYear ?? -256;
    appliedHints.push("Contemporary horizon: c. 256 BCE (Ashokan period)");
    working = working.replace(/\bcontemporary\s+with\s+ashoka\b/i, " ");
  } else if (/\bcontemporary\s+with\s+akbar\b/i.test(lower)) {
    inferredYear = inferredYear ?? 1580;
    appliedHints.push("Contemporary horizon: c. 1580 CE (Akbar reign)");
    working = working.replace(/\bcontemporary\s+with\s+akbar\b/i, " ");
  }

  // 3. Entity type cues
  if (/\b(cities|city|settlements|towns|capitals)\b/i.test(lower)) {
    inferredEntityType = "place";
    inferredPlaceFamily = true;
    appliedHints.push("Places, Cities & Settlements");
    working = working.replace(/\b(cities|city|settlements|towns)\b/gi, " ");
  } else if (/\b(ports?|harbours?|emporia)\b/i.test(lower)) {
    inferredPlaceFamily = true;
    appliedHints.push("Historical Ports");
  } else if (/\b(inscriptions?|epigraphs?|edicts?)\b/i.test(lower)) {
    inferredEntityType = "inscription";
    appliedHints.push("Inscriptions & Epigraphs");
    working = working.replace(/\b(inscriptions?)\b/gi, " ");
  } else if (/\b(figures?|rulers?|kings?|emperors?|queens?|scholars?)\b/i.test(lower)) {
    inferredEntityType = "person";
    appliedHints.push("Historical Figures");
    working = working.replace(/\b(historical\s+figures?|figures?)\b/gi, " ");
  } else if (/\b(monaster(y|ies)|viharas?)\b/i.test(lower)) {
    appliedHints.push("Monastic Sites & Records");
  }

  // 4. Geographic cues
  if (/\bwestern\s+coast\b/i.test(lower)) {
    inferredWesternPort = true;
    inferredPlaceFamily = true;
    appliedHints.push("Western Subcontinent Littoral");
    working = working.replace(/\b(?:on|along)?\s*(?:india'?s\s*)?western\s+coast\b/gi, " port ");
  } else if (/\beastern\s+india\b/i.test(lower)) {
    inferredRegion = "eastern_bengal_odisha";
    appliedHints.push("Region: Bengal, Bihar & Odisha");
    working = working.replace(/\b(?:in\s+)?(?:ancient\s+)?eastern\s+india\b/gi, " ");
  } else if (/\bnortheast\s+india\b|\bassam\b|\bmanipur\b/i.test(lower)) {
    inferredRegion = "northeast_india";
    appliedHints.push("Region: Northeast India");
  } else if (/\bdeccan\b/i.test(lower)) {
    inferredRegion = "deccan";
    appliedHints.push("Region: Deccan");
  } else if (/\bsouthern\s+india\b|\bsouth\s+india\b/i.test(lower)) {
    inferredRegion = "southern_peninsula";
    appliedHints.push("Region: Southern Peninsula");
  }

  // 5. Polity / Era association cues
  if (/\bmauryan\b/i.test(lower)) {
    inferredPolity = "mauryan";
    appliedHints.push("Polity: Mauryan");
  } else if (/\bchola\b/i.test(lower)) {
    inferredPolity = "chola";
    appliedHints.push("Polity: Chola");
  } else if (/\bmughal\b/i.test(lower)) {
    inferredPolity = "mughal";
    appliedHints.push("Polity: Mughal");
  } else if (/\bharappan\b|\bindus\b/i.test(lower)) {
    inferredPolity = "indus";
    appliedHints.push("Civilization: Indus Valley");
  }

  // Remove structural NL stop phrases while keeping meaningful query tokens
  const effectiveQuery = working
    .replace(
      /\b(that\s+existed|associated\s+with|evidence\s+of|connected\s+to|located\s+in|era|historical|ancient|the|of|with|and|in|on|from|for|to|by)\b/gi,
      " "
    )
    .replace(/[-–]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return {
    rawQuery: original,
    effectiveQuery,
    inferredYear,
    inferredEntityType,
    inferredPlaceFamily,
    inferredRegion,
    inferredPolity,
    inferredWesternPort,
    appliedHints,
  };
}

export function searchEntities(
  entities: HistoricalEntity[],
  options: SearchQueryOptions
): SearchResultHit[] {
  const rawInput = (options.q ?? "").trim();
  const parsedNl = rawInput ? parseNaturalHistoricalQuery(rawInput) : null;

  const effectiveType =
    options.entityType && options.entityType !== "all"
      ? options.entityType
      : parsedNl?.inferredEntityType ?? "all";
  const allowPlaceFamily = Boolean(options.allowPlaceFamily || parsedNl?.inferredPlaceFamily);

  const effectiveRegion =
    options.region && options.region !== "all"
      ? options.region
      : parsedNl?.inferredRegion ?? "all";

  const parsedYear =
    options.year !== undefined && options.year !== null && options.year !== 0
      ? options.year
      : parsedNl?.inferredYear ?? null;

  const effectivePolity = (options.polity && options.polity !== "all"
    ? options.polity
    : parsedNl?.inferredPolity ?? ""
  )
    .trim()
    .toLowerCase();

  // If the NL parser extracted filters cleanly and left empty keywords, run filter-only match!
  const effectiveQ = parsedNl
    ? parsedNl.appliedHints.length > 0
      ? parsedNl.effectiveQuery
      : rawInput
    : rawInput;

  const queryTokens = effectiveQ ? effectiveQ.split(/\s+/).filter(Boolean) : [];

  const hits: SearchResultHit[] = [];

  for (const entity of entities) {
    if (effectiveType && effectiveType !== "all") {
      if (allowPlaceFamily && effectiveType === "place") {
        if (!entity.placeDetails) continue;
      } else if (entity.entityType !== effectiveType) {
        continue;
      }
    }
    if (parsedNl?.inferredWesternPort) {
      const westRegions: SubcontinentRegion[] = [
        "western_gujarat_rajasthan",
        "deccan",
        "southern_peninsula",
        "maritime_islands",
        "indus_northwest",
      ];
      if (
        !entity.placeDetails ||
        entity.placeDetails.longitude > 77.6 ||
        !entity.regions.some((r) => westRegions.includes(r))
      ) {
        continue;
      }
      if (
        entity.placeDetails.placeType !== "port" &&
        !entity.topics.some((t) => /trade|maritime/i.test(t))
      ) {
        continue;
      }
    }
    if (options.eraKey && options.eraKey !== "all" && entity.eraKey !== options.eraKey) {
      continue;
    }
    if (effectiveRegion && effectiveRegion !== "all" && !entity.regions.includes(effectiveRegion)) {
      continue;
    }
    if (options.certainty && options.certainty !== "all" && entity.date.certainty !== options.certainty) {
      continue;
    }
    if (options.hasMedia && entity.media.length === 0) {
      continue;
    }
    if (
      options.sourceId &&
      options.sourceId !== "all" &&
      !entity.citations.some((c) => c.sourceId === options.sourceId) &&
      !entity.claims.some((cl) => cl.citations.some((c) => c.sourceId === options.sourceId))
    ) {
      continue;
    }
    if (effectivePolity && effectivePolity !== "all") {
      const polityHay = `${entity.canonicalName} ${entity.summary} ${entity.personDetails?.dynastySlug ?? ""} ${entity.overview.join(" ")}`.toLowerCase();
      if (!polityHay.includes(effectivePolity)) {
        continue;
      }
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
  const parsedQuery = q.trim() ? parseNaturalHistoricalQuery(q) : null;

  return {
    query: q,
    parsedHints: parsedQuery?.appliedHints ?? [],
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
