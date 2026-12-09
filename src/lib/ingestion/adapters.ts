import { entityIngestRecordSchema } from "@/lib/validation/schemas";
import type { z } from "zod";

export type IngestedEntityDraft = z.infer<typeof entityIngestRecordSchema>;

export interface IngestionResult {
  format: "json" | "csv" | "geojson" | "tei-xml";
  accepted: IngestedEntityDraft[];
  geojsonFeatures?: Array<{
    name: string;
    geometryType: string;
    coordinates: unknown;
    startYear: number | null;
    endYear: number | null;
    certainty: string;
  }>;
  teiDocument?: {
    title: string;
    identifier: string;
    repository: string;
    license: string;
    editionText: string;
    transliteration: string;
    translation: string;
  };
  errors: Array<{ index: number; message: string }>;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseOptionalInt(raw: string | undefined): number | null {
  if (!raw || raw.trim() === "") return null;
  const parsed = Number.parseInt(raw.trim(), 10);
  return Number.isNaN(parsed) ? null : parsed;
}

export function parseJsonIngestion(rawText: string): IngestionResult {
  const errors: Array<{ index: number; message: string }> = [];
  const accepted: IngestedEntityDraft[] = [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    return {
      format: "json",
      accepted: [],
      errors: [{ index: 0, message: `Invalid JSON: ${(err as Error).message}` }],
    };
  }

  const items = Array.isArray(parsed) ? parsed : [parsed];
  items.forEach((item, index) => {
    const res = entityIngestRecordSchema.safeParse(item);
    if (res.success) {
      accepted.push(res.data);
    } else {
      errors.push({
        index,
        message: res.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "),
      });
    }
  });

  return { format: "json", accepted, errors };
}

function splitCsvRow(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

export function parseCsvIngestion(rawText: string): IngestionResult {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length < 2) {
    return {
      format: "csv",
      accepted: [],
      errors: [{ index: 0, message: "CSV must include a header row and at least one record row." }],
    };
  }

  const headers = splitCsvRow(lines[0]).map((h) => h.toLowerCase());
  const accepted: IngestedEntityDraft[] = [];
  const errors: Array<{ index: number; message: string }> = [];

  for (let rowIdx = 1; rowIdx < lines.length; rowIdx += 1) {
    const cells = splitCsvRow(lines[rowIdx]);
    const row: Record<string, string> = {};
    headers.forEach((header, i) => {
      row[header] = cells[i] ?? "";
    });

    const candidate = {
      permanentId: row.permanent_id || row.permanentid || undefined,
      entityType: row.entity_type || row.entitytype || "place",
      slug: row.slug || slugify(row.canonical_name || row.name || `record-${rowIdx}`),
      canonicalName: row.canonical_name || row.name || "",
      nativeName: row.native_name || undefined,
      summary: row.summary || "",
      startYear: parseOptionalInt(row.start_year || row.startyear),
      endYear: parseOptionalInt(row.end_year || row.endyear),
      displayDate: row.display_date || row.displaydate || "Date uncertain",
      certainty: (row.certainty as IngestedEntityDraft["certainty"]) || "approximate",
      regions: (row.regions || "gangetic_plain")
        .split(";")
        .map((r) => r.trim())
        .filter(Boolean),
      sourceCitation: row.source_citation || row.source || "",
      license: row.license || "CC BY-SA 4.0",
    };

    const res = entityIngestRecordSchema.safeParse(candidate);
    if (res.success) {
      accepted.push(res.data);
    } else {
      errors.push({
        index: rowIdx,
        message: res.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "),
      });
    }
  }

  return { format: "csv", accepted, errors };
}

export function parseGeoJsonIngestion(rawText: string): IngestionResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    return {
      format: "geojson",
      accepted: [],
      errors: [{ index: 0, message: `Invalid GeoJSON: ${(err as Error).message}` }],
    };
  }

  const fc = parsed as {
    type?: string;
    features?: Array<{
      type?: string;
      geometry?: { type?: string; coordinates?: unknown };
      properties?: Record<string, unknown>;
    }>;
  };

  if (fc.type !== "FeatureCollection" || !Array.isArray(fc.features)) {
    return {
      format: "geojson",
      accepted: [],
      errors: [{ index: 0, message: "GeoJSON root must be a FeatureCollection with a features array." }],
    };
  }

  const accepted: IngestedEntityDraft[] = [];
  const geojsonFeatures: NonNullable<IngestionResult["geojsonFeatures"]> = [];
  const errors: Array<{ index: number; message: string }> = [];

  fc.features.forEach((feature, index) => {
    const props = feature.properties ?? {};
    const name = String(props.name ?? props.canonicalName ?? "").trim();
    const certainty = String(props.certainty ?? "approximate");
    const startYear =
      typeof props.startYear === "number" ? props.startYear : parseOptionalInt(String(props.start_year ?? ""));
    const endYear =
      typeof props.endYear === "number" ? props.endYear : parseOptionalInt(String(props.end_year ?? ""));

    if (!name || !feature.geometry?.type) {
      errors.push({ index, message: "Feature missing properties.name or geometry.type." });
      return;
    }

    if (startYear === 0 || endYear === 0) {
      errors.push({ index, message: "GeoJSON temporal property cannot use year 0." });
      return;
    }

    geojsonFeatures.push({
      name,
      geometryType: feature.geometry.type,
      coordinates: feature.geometry.coordinates,
      startYear,
      endYear,
      certainty,
    });

    const draft = entityIngestRecordSchema.safeParse({
      entityType: String(props.entityType ?? "place"),
      slug: slugify(String(props.slug ?? name)),
      canonicalName: name,
      summary: String(props.summary ?? `Historical geographic record for ${name}.`),
      startYear,
      endYear,
      displayDate: String(props.displayDate ?? "Historical span"),
      certainty: certainty as IngestedEntityDraft["certainty"],
      regions: Array.isArray(props.regions) ? (props.regions as string[]) : ["gangetic_plain"],
      sourceCitation: String(props.sourceCitation ?? "Imported GeoJSON gazetteer record"),
      license: String(props.license ?? "CC BY-SA 4.0"),
    });

    if (draft.success) {
      accepted.push(draft.data);
    } else {
      errors.push({
        index,
        message: draft.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "),
      });
    }
  });

  return { format: "geojson", accepted, geojsonFeatures, errors };
}

function extractXmlTagContent(xml: string, tagPattern: string): string {
  const regex = new RegExp(`<${tagPattern}[^>]*>([\\s\\S]*?)<\\/${tagPattern.split("\\s")[0]}>`, "i");
  const match = xml.match(regex);
  if (!match) return "";
  return match[1]
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTeiDiv(xml: string, divType: string): string {
  const regex = new RegExp(
    `<div[^>]*type=["']${divType}["'][^>]*>([\\s\\S]*?)<\\/div>`,
    "i"
  );
  const match = xml.match(regex);
  if (!match) return "";
  return match[1]
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseTeiXmlIngestion(rawText: string): IngestionResult {
  if (!rawText.includes("<TEI") && !rawText.includes("<teiHeader")) {
    return {
      format: "tei-xml",
      accepted: [],
      errors: [{ index: 0, message: "Document does not appear to be a valid TEI-XML (<TEI>) document." }],
    };
  }

  const title = extractXmlTagContent(rawText, "title") || "Untitled TEI Manuscript";
  const identifier = extractXmlTagContent(rawText, "idno") || "TEI-UNASSIGNED";
  const repository = extractXmlTagContent(rawText, "repository") || "Unknown repository";
  const license = extractXmlTagContent(rawText, "licence") || "Unspecified license";
  const editionText = extractTeiDiv(rawText, "edition") || extractXmlTagContent(rawText, "body");
  const transliteration = extractTeiDiv(rawText, "transliteration");
  const translation = extractTeiDiv(rawText, "translation");

  const draftRes = entityIngestRecordSchema.safeParse({
    permanentId: identifier,
    entityType: "manuscript",
    slug: slugify(title),
    canonicalName: title,
    summary: `TEI-XML primary source imported from ${repository}. ${translation ? translation.slice(0, 140) : ""}`.trim(),
    startYear: null,
    endYear: null,
    displayDate: "See TEI header provenance",
    certainty: "approximate",
    regions: ["gangetic_plain"],
    sourceCitation: `${repository} (${identifier})`,
    license,
  });

  if (!draftRes.success) {
    return {
      format: "tei-xml",
      accepted: [],
      errors: [{ index: 0, message: draftRes.error.issues.map((i) => i.message).join("; ") }],
    };
  }

  return {
    format: "tei-xml",
    accepted: [draftRes.data],
    teiDocument: {
      title,
      identifier,
      repository,
      license,
      editionText,
      transliteration,
      translation,
    },
    errors: [],
  };
}
