import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { analyzeImportedEntityMetadata, type ConflictOrGapReport } from "@/lib/ingestion/processor";
import { historicalDateSchema } from "@/lib/validation/schemas";
import type {
  EntityKind,
  HistoricalDate,
  HistoricalEntity,
  SubcontinentRegion,
  VerificationStage,
} from "@/types/historical";

export const APPROVED_OPEN_LICENSE_REGEX =
  /^(?:cc0|public\s*domain|pd[-_\s]?|no\s*copyright|cc[\s-]*by(?:-sa)?\s*[1-4]\.\d|open\s*government\s*license|ogl)/i;

export interface ConnectorConfig {
  id: string;
  institutionName: string;
  description: string;
  supportedFormats: Array<"json" | "csv" | "xml" | "tei-xml" | "geojson" | "iiif" | "api">;
  baseUrl: string;
  minDelayMs: number;
  maxRetries: number;
  licensePolicyNote: string;
}

export interface ConnectorRetrieveOptions {
  query?: string;
  limit?: number;
  maxPages?: number;
  since?: string;
  dryRun?: boolean;
}

export interface RawRetrievedItem {
  originalIdentifier: string;
  sourceUrl: string;
  institutionName: string;
  retrievedAt: string;
  license: string;
  attribution: string;
  rawPayload: unknown;
}

export interface NormalizedIngestionCandidate {
  originalIdentifier: string;
  sourceUrl: string;
  institutionName: string;
  retrievedAt: string;
  license: string;
  attribution: string;
  entityType: EntityKind;
  slug: string;
  canonicalName: string;
  nativeName?: string;
  nativeScript?: string;
  summary: string;
  date: HistoricalDate;
  regions: SubcontinentRegion[];
  topics: string[];
  coordinates?: { lat: number; lon: number };
  accessionNumber?: string;
  mediaCandidateUrl?: string;
  textContext: string;
  externalIds?: HistoricalEntity["externalIds"];
  transformationHistory: string[];
}

export interface StagedIngestionRecord {
  connectorId: string;
  originalIdentifier: string;
  sourceUrl: string;
  institutionName: string;
  retrievedAt: string;
  license: string;
  attribution: string;
  rawMetadata: unknown;
  normalizedMetadata: NormalizedIngestionCandidate;
  transformationHistory: string[];
  analysis: ConflictOrGapReport;
  verificationStatus: Extract<VerificationStage, "imported">;
}

export interface InstitutionalConnector {
  config: ConnectorConfig;
  retrieve(options: ConnectorRetrieveOptions): Promise<RawRetrievedItem[]>;
  normalize(item: RawRetrievedItem): Promise<NormalizedIngestionCandidate | null>;
}

export interface IngestionRunReport {
  connectorId: string;
  institutionName: string;
  dryRun: boolean;
  retrievedCount: number;
  normalizedCount: number;
  rejectedLicenseCount: number;
  duplicateFlaggedCount: number;
  validationErrorCount: number;
  stagedCount: number;
  outputDirectory: string | null;
  errors: Array<{ identifier: string; reason: string }>;
  sampleRecords: Array<{
    slug: string;
    canonicalName: string;
    displayDate: string;
    license: string;
    status: VerificationStage;
    duplicateHits: number;
    missingFields: string[];
  }>;
}

export function isOpenLicenseApproved(license: string): boolean {
  const cleaned = license.trim();
  if (!cleaned) return false;
  return APPROVED_OPEN_LICENSE_REGEX.test(cleaned);
}

let lastRequestAt = 0;

export async function fetchWithRateLimitAndRetry(
  url: string,
  options: {
    minDelayMs?: number;
    maxRetries?: number;
    headers?: Record<string, string>;
    timeoutMs?: number;
  } = {}
): Promise<Response> {
  const minDelayMs = options.minDelayMs ?? 350;
  const maxRetries = options.maxRetries ?? 2;
  const timeoutMs = options.timeoutMs ?? 20000;

  let attempt = 0;
  let lastError: Error | null = null;

  while (attempt <= maxRetries) {
    const elapsed = Date.now() - lastRequestAt;
    if (elapsed < minDelayMs) {
      await new Promise((r) => setTimeout(r, minDelayMs - elapsed));
    }
    lastRequestAt = Date.now();

    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "ITIHASA/0.5 (digital-encyclopedia-open-ingestion; https://itihasa-iota.vercel.app)",
          ...(options.headers ?? {}),
        },
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (res.status === 429 || res.status >= 500) {
        lastError = new Error(`HTTP ${res.status} from ${url}`);
        attempt += 1;
        await new Promise((r) => setTimeout(r, Math.min(4000, 600 * attempt)));
        continue;
      }

      return res;
    } catch (err) {
      lastError = err as Error;
      attempt += 1;
      if (attempt <= maxRetries) {
        await new Promise((r) => setTimeout(r, 500 * attempt));
      }
    }
  }

  throw lastError ?? new Error(`Failed to fetch ${url}`);
}

export async function runIngestionPipeline(
  connector: InstitutionalConnector,
  existingCorpus: HistoricalEntity[],
  options: ConnectorRetrieveOptions = {}
): Promise<IngestionRunReport> {
  const dryRun = options.dryRun ?? false;
  const rawItems = await connector.retrieve(options);

  const report: IngestionRunReport = {
    connectorId: connector.config.id,
    institutionName: connector.config.institutionName,
    dryRun,
    retrievedCount: rawItems.length,
    normalizedCount: 0,
    rejectedLicenseCount: 0,
    duplicateFlaggedCount: 0,
    validationErrorCount: 0,
    stagedCount: 0,
    outputDirectory: null,
    errors: [],
    sampleRecords: [],
  };

  const outBaseDir = path.resolve("data/intake/staged", connector.config.id);
  if (!dryRun) {
    await mkdir(outBaseDir, { recursive: true });
    report.outputDirectory = outBaseDir;
  }

  for (const rawItem of rawItems) {
    if (!isOpenLicenseApproved(rawItem.license)) {
      report.rejectedLicenseCount += 1;
      report.errors.push({
        identifier: rawItem.originalIdentifier,
        reason: `Unapproved or restricted reuse license: "${rawItem.license}"`,
      });
      continue;
    }

    let normalized: NormalizedIngestionCandidate | null = null;
    try {
      normalized = await connector.normalize(rawItem);
    } catch (err) {
      report.validationErrorCount += 1;
      report.errors.push({
        identifier: rawItem.originalIdentifier,
        reason: `Normalization failure: ${(err as Error).message}`,
      });
      continue;
    }

    if (!normalized) {
      report.validationErrorCount += 1;
      report.errors.push({
        identifier: rawItem.originalIdentifier,
        reason: "Record omitted by connector filter or missing required core title.",
      });
      continue;
    }

    const dateCheck = historicalDateSchema.safeParse(normalized.date);
    if (!dateCheck.success) {
      report.validationErrorCount += 1;
      report.errors.push({
        identifier: rawItem.originalIdentifier,
        reason: `Chronology validation failed: ${dateCheck.error.issues.map((i) => i.message).join("; ")}`,
      });
      continue;
    }

    report.normalizedCount += 1;

    const analysis = analyzeImportedEntityMetadata(
      {
        canonicalName: normalized.canonicalName,
        summary: normalized.summary,
        nativeName: normalized.nativeName,
        date: normalized.date,
        regions: normalized.regions,
        textContext: normalized.textContext,
        accessionNumber: normalized.accessionNumber,
        hasCitation: Boolean(normalized.sourceUrl),
        hasMedia: Boolean(normalized.mediaCandidateUrl),
      },
      existingCorpus
    );

    if (analysis.duplicateMatches.length > 0) {
      report.duplicateFlaggedCount += 1;
    }

    const stagedRecord: StagedIngestionRecord = {
      connectorId: connector.config.id,
      originalIdentifier: normalized.originalIdentifier,
      sourceUrl: normalized.sourceUrl,
      institutionName: normalized.institutionName,
      retrievedAt: normalized.retrievedAt,
      license: normalized.license,
      attribution: normalized.attribution,
      rawMetadata: rawItem.rawPayload,
      normalizedMetadata: normalized,
      transformationHistory: [
        ...normalized.transformationHistory,
        `Processed via ITIHASA Historical Data Processor at ${new Date().toISOString()}`,
      ],
      analysis,
      // Imported data must never be auto-labeled as independently reviewed or published.
      verificationStatus: "imported",
    };

    if (!dryRun) {
      const safeId = rawItem.originalIdentifier.replace(/[^a-zA-Z0-9._-]+/g, "_");
      await writeFile(
        path.join(outBaseDir, `${safeId}.json`),
        JSON.stringify(stagedRecord, null, 2) + "\n",
        "utf8"
      );
    }

    report.stagedCount += 1;
    if (report.sampleRecords.length < 15) {
      report.sampleRecords.push({
        slug: normalized.slug,
        canonicalName: normalized.canonicalName,
        displayDate: normalized.date.displayLabel,
        license: normalized.license,
        status: stagedRecord.verificationStatus,
        duplicateHits: analysis.duplicateMatches.length,
        missingFields: analysis.missingFields,
      });
    }
  }

  return report;
}
