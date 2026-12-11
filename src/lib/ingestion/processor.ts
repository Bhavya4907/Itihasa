import { HISTORICAL_ERAS } from "@/lib/chronology";
import { levenshteinDistance } from "@/lib/search";
import type {
  EntityName,
  HistoricalDate,
  HistoricalEntity,
  SubcontinentRegion,
} from "@/types/historical";

export interface SuggestedRelationCandidate {
  targetSlug: string;
  targetName: string;
  relationshipType: string;
  rationale: string;
  isAutomatedSuggestion: true;
}

export interface ConflictOrGapReport {
  missingFields: string[];
  conflictingChronologyNotes: string[];
  duplicateMatches: Array<{
    existingSlug: string;
    existingPermanentId: string;
    existingName: string;
    similarityScore: number;
    reason: string;
  }>;
  detectedScripts: string[];
  suggestedEras: string[];
  suggestedRegions: SubcontinentRegion[];
  suggestedRelationships: SuggestedRelationCandidate[];
  isAutomatedAnalysis: true;
}

const SCRIPT_DETECTORS: Array<[string, RegExp]> = [
  ["Devanagari", /[\u0900-\u097F]/],
  ["Bengali / Assamese", /[\u0980-\u09FF]/],
  ["Gurmukhi", /[\u0A00-\u0A7F]/],
  ["Gujarati", /[\u0A80-\u0AFF]/],
  ["Odia", /[\u0B00-\u0B7F]/],
  ["Tamil", /[\u0B80-\u0BFF]/],
  ["Telugu", /[\u0C00-\u0C7F]/],
  ["Kannada", /[\u0C80-\u0CFF]/],
  ["Malayalam", /[\u0D00-\u0D7F]/],
  ["Sinhala", /[\u0D80-\u0DFF]/],
  ["Tibetan", /[\u0F00-\u0FFF]/],
  ["Perso-Arabic / Urdu", /[\u0600-\u06FF]/],
  ["Thaana", /[\u0780-\u07BF]/],
  ["Brahmi", /\uD804[\uDC00-\uDC7F]/],
];

export function detectScriptsInText(text: string): string[] {
  const detected: string[] = [];
  for (const [label, regex] of SCRIPT_DETECTORS) {
    if (regex.test(text)) detected.push(label);
  }
  return detected;
}

export function normalizeHistoricalDateString(rawLabel?: string | null): HistoricalDate {
  const label = (rawLabel ?? "").trim();
  if (!label || /unknown|undated|unspecified/i.test(label)) {
    return {
      startYear: null,
      endYear: null,
      precision: "unknown",
      certainty: "approximate",
      displayLabel: label || "Date uncertain",
    };
  }

  const isCirca = /\b(?:c\.?|ca\.?|circa|about|approx\.?)\b/i.test(label);
  const bceMatches = Array.from(label.matchAll(/(\d{1,4})\s*B\.?C\.?E?\.?/gi)).map((m) => -Number.parseInt(m[1], 10));
  const ceMatches = Array.from(label.matchAll(/(\d{1,4})\s*C\.?E\.?|(\d{1,4})\s*A\.?D\.?/gi)).map((m) =>
    Number.parseInt(m[1] || m[2], 10)
  );

  // Century parser e.g. "17th century" or "3rd century BCE"
  const centuryMatch = label.match(/(\d{1,2})(?:st|nd|rd|th)?\s+century\s*(BCE|BC|CE|AD)?/i);
  if (centuryMatch && bceMatches.length === 0 && ceMatches.length === 0) {
    const cent = Number.parseInt(centuryMatch[1], 10);
    const isBce = Boolean(centuryMatch[2] && /BC/i.test(centuryMatch[2]));
    const startYear = isBce ? -(cent * 100) : Math.max(1, (cent - 1) * 100);
    const endYear = isBce ? -((cent - 1) * 100 + 1) : cent * 100 - 1;
    return {
      startYear,
      endYear,
      precision: "century",
      certainty: isCirca ? "approximate" : "well_established",
      displayLabel: label,
    };
  }

  const bareYears = Array.from(label.matchAll(/\b(\d{3,4})\b/g)).map((m) => Number.parseInt(m[1], 10));
  let candidates = [...bceMatches, ...ceMatches].filter((y) => y !== 0 && !Number.isNaN(y));
  if (candidates.length === 0 && bareYears.length > 0) {
    const allBce = /B\.?C\.?E?\.?/i.test(label) && !/\bC\.?E\.?\b/i.test(label);
    candidates = bareYears
      .map((y) => (allBce ? -y : y))
      .filter((y) => y !== 0 && !Number.isNaN(y) && Math.abs(y) <= 10000);
  }

  if (candidates.length === 0) {
    return {
      startYear: null,
      endYear: null,
      precision: "unknown",
      certainty: "approximate",
      displayLabel: label,
    };
  }

  const startYear = Math.min(...candidates);
  const endYear = Math.max(...candidates);

  return {
    startYear,
    endYear,
    precision: startYear === endYear ? (isCirca ? "circa" : "year") : isCirca ? "circa" : "range",
    certainty: isCirca ? "approximate" : "well_established",
    displayLabel: label,
  };
}

export function extractAlternateSpellings(
  canonicalName: string,
  extraText = ""
): EntityName[] {
  const aliases: EntityName[] = [];
  const seen = new Set<string>([canonicalName.toLowerCase().trim()]);

  const parenMatches = canonicalName.matchAll(/\(([^()]{2,60})\)/g);
  for (const m of parenMatches) {
    const inner = m[1].trim();
    if (!/^(?:r\.|c\.|circa|reigned|died|born|\d|century|india)/i.test(inner)) {
      const key = inner.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        aliases.push({ name: inner, script: "Latin", languageCode: "en", nameType: "variant" });
      }
    }
  }

  const akaMatches = extraText.matchAll(/\b(?:also known as|anciently|formerly|called)\s+([A-Z][a-zA-Z'’-]{2,32})/g);
  for (const m of akaMatches) {
    const cand = m[1].trim();
    const key = cand.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      aliases.push({ name: cand, script: "Latin", languageCode: "en", nameType: "variant" });
    }
  }

  return aliases;
}

const REGION_KEYWORDS: Array<[SubcontinentRegion, RegExp]> = [
  ["indus_northwest", /\b(?:indus|harappa|mohenjo|taxila|takshashila|gandhara|peshawar|lahore|punjab|sindh|swat|multan|buner|mehrgarh)\b/i],
  ["gangetic_plain", /\b(?:ganga|gangetic|magadha|pataliputra|patna|nalanda|varanasi|benares|sarnath|bodh gaya|mathura|delhi|agra|lucknow|awadh|kanauj|allahabad|prayagraj|bihar|kalinga)\b/i],
  ["deccan", /\b(?:deccan|satavahana|chalukya|rashtrakuta|ajanta|ellora|badami|vijayanagara|hampi|golconda|bijapur|bidar|hyderabad|aurangabad|pune|maratha|raigad|telangana|kakatiya|warangal|paithan|karla)\b/i],
  ["southern_peninsula", /\b(?:tamil|tamilakam|chola|pallava|pandya|sangam|thanjavur|tanjore|madurai|kanchipuram|mamallapuram|kerala|malabar|muziris|pattanam|travancore|cochin|mysore|karnataka|shravanabelagola|arikamedu)\b/i],
  ["eastern_bengal_odisha", /\b(?:bengal|calcutta|kolkata|gauda|pala|sena|dhaka|sonargaon|mahasthangarh|paharpur|odisha|orissa|konark|bhubaneswar|puri|kalinga|udayagiri|hathigumpha|tamralipti)\b/i],
  ["northeast_india", /\b(?:assam|ahom|kamarupa|kamakhya|guwahati|charaideo|brahmaputra|manipur|kangla|tripura|sikkim|shillong|jaintia|khasi|naga|mizoram|arunachal)\b/i],
  ["western_gujarat_rajasthan", /\b(?:gujarat|kutch|dholavira|lothal|patan|somnath|ahmedabad|surat|rajasthan|mewar|chittor|udaipur|jaipur|jodhpur|bikaner|kota|bundi|marwar|amber|kishangarh)\b/i],
  ["central_india", /\b(?:madhya pradesh|vindhya|narmada|bhimbetka|sanchi|vidisha|bharhut|khajuraho|ujjain|malwa|mandu|gwalior|gondwana|chhattisgarh|bundelkhand|jhansi)\b/i],
  ["himalayan_kashmir", /\b(?:kashmir|srinagar|martand|anantnag|jammu|ladakh|leh|alchi|spiti|tabo|himachal|kangra|chamba|guler|basohli|pahari|garhw?al|kumaon|nepal|kathmandu|lumbini|licchavi|malla|bhutan|tibet)\b/i],
  ["maritime_islands", /\b(?:andaman|nicobar|lakshadweep|laccadive|maldive|isdhoo|male|indian ocean|maritime|arabian sea|bay of bengal)\b/i],
  ["transregional_afghan_central_asia", /\b(?:afghanistan|kabul|bamiyan|bactria|balkh|kandahar|herat|oxus|central asia|pamir|kushan|indo-greek|persia|iran)\b/i],
  ["sri_lanka_maldives", /\b(?:sri lanka|ceylon|anuradhapura|polonnaruwa|sigiriya|kandy|sinhala|mahavamsa|maldives|maldivian|loamaafaanu)\b/i],
];

export function inferSubcontinentRegions(
  text: string,
  coords?: { lat: number; lon: number } | null
): SubcontinentRegion[] {
  const matched = new Set<SubcontinentRegion>();
  for (const [region, pattern] of REGION_KEYWORDS) {
    if (pattern.test(text)) matched.add(region);
  }
  if (coords) {
    const { lat, lon } = coords;
    if (lat >= 5.8 && lat <= 9.9 && lon >= 79.4 && lon <= 82.0) matched.add("sri_lanka_maldives");
    if (lat >= -1 && lat <= 12 && lon >= 71.5 && lon <= 74.5) {
      matched.add("sri_lanka_maldives");
      matched.add("maritime_islands");
    }
    if (lat >= 23 && lat <= 28.8 && lon >= 89.5 && lon <= 97.5) matched.add("northeast_india");
    if (lat >= 31.0 && lon >= 74.0 && lon <= 88.5) matched.add("himalayan_kashmir");
    if (lat >= 8.0 && lat <= 14.5 && lon >= 74.5 && lon <= 80.6) matched.add("southern_peninsula");
  }
  return Array.from(matched);
}

export function inferHistoricalEraKeys(date: HistoricalDate): string[] {
  if (date.startYear === null && date.endYear === null) return [];
  const start = date.startYear ?? date.endYear!;
  const end = date.endYear ?? start;
  return HISTORICAL_ERAS.filter((era) => start <= era.endYear && end >= era.startYear).map(
    (era) => era.key
  );
}

export function analyzeImportedEntityMetadata(
  candidate: {
    canonicalName: string;
    summary: string;
    nativeName?: string;
    date: HistoricalDate;
    regions: SubcontinentRegion[];
    textContext: string;
    accessionNumber?: string;
    hasCitation: boolean;
    hasMedia: boolean;
    externalDates?: number[];
  },
  existingCorpus: HistoricalEntity[]
): ConflictOrGapReport {
  const missingFields: string[] = [];
  if (!candidate.nativeName) missingFields.push("Native name / endonym");
  if (!candidate.hasCitation) missingFields.push("Primary or scholarly citation");
  if (!candidate.hasMedia) missingFields.push("Licensed visual media");
  if (candidate.date.startYear === null && candidate.date.endYear === null) {
    missingFields.push("Chronological anchor (start/end year unknown)");
  }
  if (candidate.regions.length === 0) missingFields.push("Subcontinental region assignment");

  const conflictingChronologyNotes: string[] = [];
  if (candidate.date.startYear !== null && candidate.date.endYear !== null && candidate.date.startYear > candidate.date.endYear) {
    conflictingChronologyNotes.push("Normalized startYear exceeds endYear.");
  }
  if (candidate.externalDates && candidate.externalDates.length > 1) {
    const spread = Math.max(...candidate.externalDates) - Math.min(...candidate.externalDates);
    if (spread > 400) {
      conflictingChronologyNotes.push(
        `Source mentions span ${spread} years (${Math.min(...candidate.externalDates)} to ${Math.max(...candidate.externalDates)}), requiring scholarly reconciliation.`
      );
    }
  }

  const normName = candidate.canonicalName.toLowerCase().trim();
  const duplicateMatches: ConflictOrGapReport["duplicateMatches"] = [];
  for (const existing of existingCorpus) {
    if (
      candidate.accessionNumber &&
      existing.objectDetails?.accessionNumber &&
      candidate.accessionNumber.trim().toLowerCase() ===
        existing.objectDetails.accessionNumber.trim().toLowerCase()
    ) {
      duplicateMatches.push({
        existingSlug: existing.slug,
        existingPermanentId: existing.permanentId,
        existingName: existing.canonicalName,
        similarityScore: 100,
        reason: `Identical accession number (${candidate.accessionNumber})`,
      });
      continue;
    }

    const exNorm = existing.canonicalName.toLowerCase().trim();
    const maxLen = Math.max(normName.length, exNorm.length);
    if (maxLen === 0) continue;
    const dist = levenshteinDistance(normName, exNorm);
    const ratio = 1 - dist / maxLen;
    const aliasHit = existing.alternateNames.some((n) => n.name.toLowerCase().trim() === normName);
    if (ratio >= 0.82 || aliasHit) {
      duplicateMatches.push({
        existingSlug: existing.slug,
        existingPermanentId: existing.permanentId,
        existingName: existing.canonicalName,
        similarityScore: Math.round((aliasHit ? Math.max(ratio, 0.92) : ratio) * 100),
        reason: aliasHit ? "Matches existing canonical alias" : "High lexical title similarity",
      });
    }
  }

  const fullText = `${candidate.canonicalName} ${candidate.summary} ${candidate.textContext}`;
  const detectedScripts = detectScriptsInText(`${candidate.nativeName ?? ""} ${fullText}`);
  const suggestedRegions =
    candidate.regions.length > 0 ? candidate.regions : inferSubcontinentRegions(fullText);
  const suggestedEras = inferHistoricalEraKeys(candidate.date);

  const suggestedRelationships: SuggestedRelationCandidate[] = [];
  const lower = fullText.toLowerCase();
  for (const existing of existingCorpus) {
    if (
      ["civilization", "empire", "kingdom", "dynasty", "place", "archaeological_site", "religion"].includes(
        existing.entityType
      )
    ) {
      const needle = existing.canonicalName.toLowerCase().split("(")[0].trim();
      if (needle.length >= 5 && lower.includes(needle)) {
        suggestedRelationships.push({
          targetSlug: existing.slug,
          targetName: existing.canonicalName,
          relationshipType: "associated_with",
          rationale: `Mentioned explicitly in source text ("${needle}").`,
          isAutomatedSuggestion: true,
        });
      }
    }
    if (suggestedRelationships.length >= 6) break;
  }

  return {
    missingFields,
    conflictingChronologyNotes,
    duplicateMatches: duplicateMatches.sort((a, b) => b.similarityScore - a.similarityScore),
    detectedScripts,
    suggestedEras,
    suggestedRegions,
    suggestedRelationships,
    isAutomatedAnalysis: true,
  };
}
