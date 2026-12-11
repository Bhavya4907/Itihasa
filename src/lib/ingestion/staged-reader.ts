import { promises as fs } from "node:fs";
import path from "node:path";

export interface StagedConnectorBatchSummary {
  connectorId: string;
  fileCount: number;
  items: Array<{
    fileName: string;
    canonicalName: string;
    permanentId: string;
    sourceUrl: string;
    license: string;
    verificationStatus: string;
    qualityFlags: string[];
    duplicateMatches: number;
  }>;
}

const STAGED_ROOT = path.join(process.cwd(), "data", "intake", "staged");

export async function readStagedIngestionBatches(): Promise<StagedConnectorBatchSummary[]> {
  try {
    const dirEntries = await fs.readdir(STAGED_ROOT, { withFileTypes: true });
    const batches: StagedConnectorBatchSummary[] = [];

    for (const dirent of dirEntries) {
      if (!dirent.isDirectory()) continue;
      const connectorPath = path.join(STAGED_ROOT, dirent.name);
      const files = (await fs.readdir(connectorPath)).filter((f) => f.endsWith(".json"));
      const items: StagedConnectorBatchSummary["items"] = [];

      for (const file of files.slice(0, 20)) {
        try {
          const raw = await fs.readFile(path.join(connectorPath, file), "utf8");
          const parsed = JSON.parse(raw) as {
            originalIdentifier?: string;
            sourceUrl?: string;
            license?: string;
            verificationStatus?: string;
            normalizedMetadata?: {
              canonicalName?: string;
              originalIdentifier?: string;
              sourceUrl?: string;
              license?: string;
            };
            analysis?: {
              missingFields?: string[];
              duplicateMatches?: Array<unknown>;
            };
          };
          items.push({
            fileName: file,
            canonicalName: parsed.normalizedMetadata?.canonicalName ?? file.replace(/\.json$/, ""),
            permanentId: parsed.originalIdentifier ?? parsed.normalizedMetadata?.originalIdentifier ?? "STAGED",
            sourceUrl: parsed.sourceUrl ?? parsed.normalizedMetadata?.sourceUrl ?? "",
            license: parsed.license ?? parsed.normalizedMetadata?.license ?? "Unspecified",
            verificationStatus: parsed.verificationStatus ?? "imported",
            qualityFlags: parsed.analysis?.missingFields ?? [],
            duplicateMatches: parsed.analysis?.duplicateMatches?.length ?? 0,
          });
        } catch {
          // Ignore malformed individual intake files safely
        }
      }

      if (files.length > 0) {
        batches.push({
          connectorId: dirent.name,
          fileCount: files.length,
          items,
        });
      }
    }

    return batches.sort((a, b) => a.connectorId.localeCompare(b.connectorId));
  } catch {
    return [];
  }
}
