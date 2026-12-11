import {
  fetchWithRateLimitAndRetry,
  type InstitutionalConnector,
  type NormalizedIngestionCandidate,
  type RawRetrievedItem,
} from "@/lib/ingestion/engine";
import { inferSubcontinentRegions, normalizeHistoricalDateString } from "@/lib/ingestion/processor";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

interface CmaApiItem {
  id: number;
  accession_number: string;
  title: string;
  share_license_status?: string;
  creation_date?: string;
  creation_date_earliest?: number;
  creation_date_latest?: number;
  culture?: string[] | string;
  type?: string;
  technique?: string;
  measurements?: string;
  creditline?: string;
  wall_description?: string;
  fun_fact?: string;
  url?: string;
  images?: { web?: { url?: string } };
}

export const cmaConnector: InstitutionalConnector = {
  config: {
    id: "cma",
    institutionName: "The Cleveland Museum of Art",
    description: "Cleveland Museum of Art Open Access API v1 (strict CC0 items with web images).",
    supportedFormats: ["json", "api"],
    baseUrl: "https://openaccess-api.clevelandart.org/api/artworks/",
    minDelayMs: 300,
    maxRetries: 2,
    licensePolicyNote: "Strict filter: only items with share_license_status === 'CC0' are retrieved.",
  },

  async retrieve(options) {
    const query = options.query || "India";
    const limit = Math.min(options.limit ?? 10, 50);
    const maxPages = Math.min(options.maxPages ?? 2, 5);
    const results: RawRetrievedItem[] = [];
    const retrievedAt = new Date().toISOString();

    for (let page = 0; page < maxPages && results.length < limit; page += 1) {
      const batchLimit = Math.min(limit - results.length, 25);
      const skip = page * 25;
      const url = `${this.config.baseUrl}?cc0=1&has_image=1&limit=${batchLimit}&skip=${skip}&q=${encodeURIComponent(
        query
      )}`;
      const res = await fetchWithRateLimitAndRetry(url, {
        minDelayMs: this.config.minDelayMs,
        maxRetries: this.config.maxRetries,
      });
      if (!res.ok) break;
      const json = (await res.json()) as { data?: CmaApiItem[] };
      const items = json.data ?? [];
      if (items.length === 0) break;

      for (const art of items) {
        if (art.share_license_status !== "CC0" || !art.accession_number || !art.title) continue;
        results.push({
          originalIdentifier: String(art.id),
          sourceUrl: art.url || `https://www.clevelandart.org/art/${art.accession_number}`,
          institutionName: this.config.institutionName,
          retrievedAt,
          license: "CC0 · Cleveland Museum of Art Open Access",
          attribution: `${this.config.institutionName}. ${art.creditline || "Open Access CC0"}.`,
          rawPayload: art,
        });
      }
    }

    return results;
  },

  async normalize(item): Promise<NormalizedIngestionCandidate | null> {
    const art = item.rawPayload as CmaApiItem;
    const culture = Array.isArray(art.culture) ? art.culture.join("; ") : String(art.culture || "");
    const rawStart =
      typeof art.creation_date_earliest === "number" && art.creation_date_earliest !== 0
        ? art.creation_date_earliest
        : null;
    const rawEnd =
      typeof art.creation_date_latest === "number" && art.creation_date_latest !== 0
        ? art.creation_date_latest
        : rawStart;
    const parsedDate =
      rawStart !== null
        ? {
            startYear: rawEnd !== null ? Math.min(rawStart, rawEnd) : rawStart,
            endYear: rawEnd !== null ? Math.max(rawStart, rawEnd) : rawStart,
            precision: "circa" as const,
            certainty: "approximate" as const,
            displayLabel: art.creation_date || "Date uncertain",
          }
        : normalizeHistoricalDateString(art.creation_date);

    const textContext = `${art.title} ${culture} ${art.technique || ""} ${art.wall_description || ""}`;
    return {
      originalIdentifier: item.originalIdentifier,
      sourceUrl: item.sourceUrl,
      institutionName: item.institutionName,
      retrievedAt: item.retrievedAt,
      license: item.license,
      attribution: item.attribution,
      entityType: "object",
      slug: `cma-${art.id}-${slugify(art.title) || "object"}`,
      canonicalName: art.title,
      summary:
        (art.wall_description || art.fun_fact || "").trim() ||
        `Catalogued at ${item.institutionName} (${culture || "South Asia"}, ${parsedDate.displayLabel}).`,
      date: parsedDate,
      regions: inferSubcontinentRegions(textContext),
      topics: ["Art and sculpture"],
      accessionNumber: art.accession_number,
      mediaCandidateUrl: art.images?.web?.url,
      textContext,
      transformationHistory: [
        `Retrieved from CMA Open Access API (${item.originalIdentifier}) and normalized via cmaConnector.`,
      ],
    };
  },
};
