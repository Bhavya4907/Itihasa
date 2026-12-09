import type { EpistemicCertainty, HistoricalDate } from "@/types/historical";

/**
 * Validates that a historical year adheres to the non-zero astronomical-free standard:
 * negative integers represent BCE, positive integers represent CE, and year 0 does not exist.
 */
export function assertValidHistoricalYear(year: number | null | undefined): void {
  if (year === null || year === undefined) return;
  if (!Number.isInteger(year)) {
    throw new RangeError(`Historical year must be an integer, received ${year}.`);
  }
  if (year === 0) {
    throw new RangeError(
      "Year 0 is prohibited in historical chronology: 1 BCE is followed directly by 1 CE."
    );
  }
}

export function formatHistoricalYear(year: number): string {
  assertValidHistoricalYear(year);
  if (year < 0) {
    return `${Math.abs(year)} BCE`;
  }
  return `${year} CE`;
}

export function formatHistoricalDate(date: HistoricalDate): string {
  if (date.displayLabel?.trim()) {
    return date.displayLabel;
  }

  const { startYear, endYear, precision } = date;
  if (startYear === null && endYear === null) {
    return "Date uncertain";
  }

  const prefix = precision === "circa" || precision === "unknown" ? "c. " : "";

  if (startYear !== null && endYear === null) {
    return `${prefix}${formatHistoricalYear(startYear)}`;
  }

  if (startYear === null && endYear !== null) {
    return `Before ${formatHistoricalYear(endYear)}`;
  }

  if (startYear !== null && endYear !== null) {
    assertValidHistoricalYear(startYear);
    assertValidHistoricalYear(endYear);

    if (startYear === endYear) {
      return `${prefix}${formatHistoricalYear(startYear)}`;
    }

    if (startYear < 0 && endYear < 0) {
      return `${prefix}${Math.abs(startYear)}–${Math.abs(endYear)} BCE`;
    }

    if (startYear > 0 && endYear > 0) {
      return `${prefix}${startYear}–${endYear} CE`;
    }

    return `${prefix}${formatHistoricalYear(startYear)} – ${formatHistoricalYear(endYear)}`;
  }

  return "Date uncertain";
}

/**
 * Calculates elapsed years between two non-zero historical years.
 * Across the BCE/CE transition, year 0 is omitted (-1 BCE to +1 CE is 1 year).
 */
export function calculateYearSpan(startYear: number, endYear: number): number {
  assertValidHistoricalYear(startYear);
  assertValidHistoricalYear(endYear);

  if (endYear < startYear) {
    throw new RangeError("endYear cannot precede startYear.");
  }

  if (startYear < 0 && endYear > 0) {
    return endYear - startYear - 1;
  }

  return endYear - startYear;
}

export function doesYearFallInRange(
  targetYear: number,
  startYear: number | null,
  endYear: number | null
): boolean {
  assertValidHistoricalYear(targetYear);
  if (startYear === null && endYear === null) return false;
  const effectiveStart = startYear ?? -300000;
  const effectiveEnd = endYear ?? startYear ?? 2026;
  return targetYear >= effectiveStart && targetYear <= effectiveEnd;
}

export function doesRangeOverlap(
  aStart: number | null,
  aEnd: number | null,
  bStart: number,
  bEnd: number
): boolean {
  if (aStart === null && aEnd === null) return false;
  const s1 = aStart ?? -300000;
  const e1 = aEnd ?? s1;
  return s1 <= bEnd && e1 >= bStart;
}

export function formatCertaintyLabel(certainty: EpistemicCertainty): string {
  switch (certainty) {
    case "well_established":
      return "Well-established evidence";
    case "approximate":
      return "Approximate chronology";
    case "reconstructed":
      return "Scholarly reconstruction";
    case "disputed":
      return "Disputed / contested";
    case "traditional":
      return "Traditional / literary date";
  }
}

export interface EraDefinition {
  key: string;
  label: string;
  spanLabel: string;
  startYear: number;
  endYear: number;
  description: string;
}

export const HISTORICAL_ERAS: EraDefinition[] = [
  {
    key: "prehistoric-neolithic",
    label: "Prehistoric, Paleolithic & Neolithic",
    spanLabel: "c. 1,500,000 – 3300 BCE",
    startYear: -1500000,
    endYear: -3300,
    description:
      "Lower Paleolithic Acheulian sites, Bhimbetka rock art, hunter-gatherer traditions, and early agricultural settlements such as Mehrgarh.",
  },
  {
    key: "indus-chalcolithic",
    label: "Indus Valley & Chalcolithic Cultures",
    spanLabel: "c. 3300 – 1300 BCE",
    startYear: -3300,
    endYear: -1300,
    description:
      "Urban grid cities of Harappa, Mohenjo-daro, Dholavira, and Rakhigarhi alongside regional Chalcolithic horizons.",
  },
  {
    key: "vedic-mahajanapada",
    label: "Vedic Corpus & Mahajanapadas",
    spanLabel: "c. 1500 – 322 BCE",
    startYear: -1500,
    endYear: -322,
    description:
      "Indo-Aryan linguistic and ritual texts, iron-age urbanism, republican gana-sanghas, and early Buddhist and Jain intellectual movements.",
  },
  {
    key: "maurya-post-maurya",
    label: "Mauryas, Indo-Greeks, Satavahanas & Kushans",
    spanLabel: "c. 322 BCE – 320 CE",
    startYear: -322,
    endYear: 320,
    description:
      "Subcontinental Mauryan statecraft, Ashokan rock edicts, Sangam Tamil literature, trans-Himalayan Kushan networks, and Indo-Roman maritime trade.",
  },
  {
    key: "classical-early-medieval",
    label: "Guptas, Vakatakas, Pallavas & Early Medieval Polities",
    spanLabel: "c. 320 – 1200 CE",
    startYear: 320,
    endYear: 1200,
    description:
      "Classical Sanskrit drama and mathematics, Chalukya-Pallava-Rashtrakuta temple architecture, Pala monastic centers, and Chola maritime expansion.",
  },
  {
    key: "sultanate-regional-empires",
    label: "Sultanates, Ahom, Vijayanagara & Regional Kingdoms",
    spanLabel: "c. 1200 – 1526 CE",
    startYear: 1200,
    endYear: 1526,
    description:
      "Delhi and Deccan Sultanates, Vijayanagara urbanism, Ahom state formation in the Brahmaputra valley, and Bhakti-Sufi vernacular traditions.",
  },
  {
    key: "early-modern-mughal-maratha",
    label: "Mughals, Marathas, Sikhs & European Factories",
    spanLabel: "c. 1526 – 1818 CE",
    startYear: 1526,
    endYear: 1818,
    description:
      "Mughal agrarian and artistic synthesis, Maratha Confederacy, Sikh Misls and Empire, and intensifying European maritime competition.",
  },
  {
    key: "colonial-independence-contemporary",
    label: "Colonial Rule, Independence, Partition & Republic",
    spanLabel: "1818 – Present",
    startYear: 1818,
    endYear: 2026,
    description:
      "British Crown administration, socio-religious reform, anti-colonial mass mobilization, Partition, constitutional republic, and contemporary history.",
  },
];
