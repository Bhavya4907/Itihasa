import {
  fetchWithRateLimitAndRetry,
  type InstitutionalConnector,
  type NormalizedIngestionCandidate,
  type RawRetrievedItem,
} from "@/lib/ingestion/engine";
import { inferSubcontinentRegions } from "@/lib/ingestion/processor";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

interface MetObjectPayload {
  objectID: number;
  isPublicDomain?: boolean;
  accessionNumber?: string;
  title?: string;
  culture?: string;
  country?: string;
  region?: string;
  objectDate?: string;
  objectBeginDate?: number;
  objectEndDate?: number;
  medium?: string;
  dimensions?: string;
  creditLine?: string;
  objectURL?: string;
  primaryImageSmall?: string;
}

export const metConnector: InstitutionalConnector = {
  config: {
    id: "met",
    institutionName: "The Metropolitan Museum of Art",
    description: "Met Open Access Collection API (Department 6 Asian Art, strict isPublicDomain filter).",
    supportedFormats: ["json", "api"],
    baseUrl: "https://collectionapi.metmuseum.org/public/collection/v1",
    minDelayMs: 250,
    maxRetries: 2,
    licensePolicyNote: "Strict filter: only items with isPublicDomain === true (CC0) are retrieved.",
  },

  async retrieve(options) {
    const query = options.query || "India";
    const limit = Math.min(options.limit ?? 8, 25);
    const searchUrl = `${this.config.baseUrl}/search?departmentId=6&isPublicDomain=true&hasImages=true&q=${encodeURIComponent(
      query
    )}`;
    const searchRes = await fetchWithRateLimitAndRetry(searchUrl, {
      minDelayMs: this.config.minDelayMs,
      maxRetries: this.config.maxRetries,
    });
    if (!searchRes.ok) return [];
    const searchJson = (await searchRes.json()) as { objectIDs?: number[] };
    const ids = (searchJson.objectIDs ?? []).slice(0, limit * 2);

    const results: RawRetrievedItem[] = [];
    const retrievedAt = new Date().toISOString();

    for (const id of ids) {
      if (results.length >= limit) break;
      const objRes = await fetchWithRateLimitAndRetry(`${this.config.baseUrl}/objects/${id}`, {
        minDelayMs: this.config.minDelayMs,
        maxRetries: this.config.maxRetries,
      });
      if (!objRes.ok) continue;
      const obj = (await objRes.json()) as MetObjectPayload;
      if (!obj.isPublicDomain || !obj.title) continue;

      results.push({
        originalIdentifier: String(obj.objectID),
        sourceUrl: obj.objectURL || `https://www.metmuseum.org/art/collection/search/${obj.objectID}`,
        institutionName: this.config.institutionName,
        retrievedAt,
        license: "CC0 · Met Open Access",
        attribution: `${this.config.institutionName}. ${obj.creditLine || "Open Access CC0"}.`,
        rawPayload: obj,
      });
    }

    return results;
  },

  async normalize(item): Promise<NormalizedIngestionCandidate | null> {
    const obj = item.rawPayload as MetObjectPayload;
    if (!obj.title) return null;
    const rawBegin = typeof obj.objectBeginDate === "number" && obj.objectBeginDate !== 0 ? obj.objectBeginDate : null;
    const rawEnd = typeof obj.objectEndDate === "number" && obj.objectEndDate !== 0 ? obj.objectEndDate : rawBegin;
    const textContext = `${obj.title} ${obj.culture || ""} ${obj.country || ""} ${obj.region || ""} ${obj.medium || ""}`;

    return {
      originalIdentifier: item.originalIdentifier,
      sourceUrl: item.sourceUrl,
      institutionName: item.institutionName,
      retrievedAt: item.retrievedAt,
      license: item.license,
      attribution: item.attribution,
      entityType: "object",
      slug: `met-${obj.objectID}-${slugify(obj.title) || "object"}`,
      canonicalName: obj.title,
      summary: `Public-domain holding at The Metropolitan Museum of Art (${
        obj.culture || obj.country || "South Asia"
      }, ${obj.objectDate || "undated"}), medium: ${obj.medium || "unspecified"}.`,
      date: {
        startYear: rawBegin !== null && rawEnd !== null ? Math.min(rawBegin, rawEnd) : rawBegin,
        endYear: rawBegin !== null && rawEnd !== null ? Math.max(rawBegin, rawEnd) : rawEnd,
        precision: "circa",
        certainty: "approximate",
        displayLabel: obj.objectDate || "Date uncertain",
      },
      regions: inferSubcontinentRegions(textContext),
      topics: ["Art and sculpture"],
      accessionNumber: obj.accessionNumber,
      mediaCandidateUrl: obj.primaryImageSmall || undefined,
      textContext,
      transformationHistory: [`Retrieved from Met Open Access API object/${obj.objectID}.`],
    };
  },
};
