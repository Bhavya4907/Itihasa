import {
  fetchWithRateLimitAndRetry,
  type InstitutionalConnector,
  type NormalizedIngestionCandidate,
} from "@/lib/ingestion/engine";
import { inferSubcontinentRegions, normalizeHistoricalDateString } from "@/lib/ingestion/processor";

interface VamRecord {
  systemNumber: string;
  objectType?: string;
  _primaryTitle?: string;
  _primaryMaker?: { name?: string };
  _primaryPlace?: string;
  _primaryDate?: string;
  _images?: { _iiif_image_base_url?: string };
  copyrightHolder?: string;
  _currentLocation?: { displayName?: string };
}

export const vamConnector: InstitutionalConnector = {
  config: {
    id: "vam",
    institutionName: "Victoria and Albert Museum (South Asian Collection)",
    description:
      "V&A Collections Search API v2 retrieving South Asian holdings with explicit copyright verification.",
    supportedFormats: ["json", "iiif", "api"],
    baseUrl: "https://api.vam.ac.uk/v2/objects/search",
    minDelayMs: 400,
    maxRetries: 2,
    licensePolicyNote:
      "V&A metadata text is CC0 / CC BY; images carry strict non-commercial or copyright terms unless explicitly marked public domain / pre-19th c. without estate restriction.",
  },

  async retrieve(options) {
    const query = options.query || "India";
    const limit = Math.min(options.limit ?? 10, 25);
    const url = `${this.config.baseUrl}?q=${encodeURIComponent(query)}&images_exist=1&page_size=${limit}`;
    const res = await fetchWithRateLimitAndRetry(url, {
      minDelayMs: this.config.minDelayMs,
      maxRetries: this.config.maxRetries,
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { records?: VamRecord[] };
    const records = data.records ?? [];
    const retrievedAt = new Date().toISOString();

    return records
      .filter((rec) => rec.systemNumber && (rec._primaryTitle || rec.objectType))
      .map((rec) => ({
        originalIdentifier: rec.systemNumber,
        sourceUrl: `https://collections.vam.ac.uk/item/${rec.systemNumber}`,
        institutionName: this.config.institutionName,
        retrievedAt,
        // V&A search metadata explicitly requires item-level image-rights verification; flag as metadata-only CC0 or reject non-open image rights unless verified
        license: rec.copyrightHolder && /public domain|zero|no known/i.test(rec.copyrightHolder)
          ? "CC0 / Public Domain (V&A Metadata)"
          : "V&A Non-Commercial License (Manual Rights Check Required)",
        attribution: `Victoria and Albert Museum, London (${rec.systemNumber}).`,
        rawPayload: rec,
      }));
  },

  async normalize(item): Promise<NormalizedIngestionCandidate | null> {
    const rec = item.rawPayload as VamRecord;
    const title = (rec._primaryTitle || rec.objectType || "").trim();
    if (!title) return null;
    const date = normalizeHistoricalDateString(rec._primaryDate);
    const textContext = `${title} ${rec.objectType || ""} ${rec._primaryPlace || ""} ${rec._primaryMaker?.name || ""}`;

    return {
      originalIdentifier: item.originalIdentifier,
      sourceUrl: item.sourceUrl,
      institutionName: item.institutionName,
      retrievedAt: item.retrievedAt,
      license: item.license,
      attribution: item.attribution,
      entityType: "object",
      slug: `vam-${rec.systemNumber.toLowerCase()}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 42)}`,
      canonicalName: title,
      summary: `South Asian object (${rec.objectType || "artifact"}) catalogued at V&A London from ${
        rec._primaryPlace || "South Asia"
      } (${date.displayLabel}).`,
      date,
      regions: inferSubcontinentRegions(textContext),
      topics: ["Art and sculpture"],
      accessionNumber: rec.systemNumber,
      textContext,
      transformationHistory: [`Retrieved from V&A v2 search API (${rec.systemNumber}).`],
    };
  },
};
