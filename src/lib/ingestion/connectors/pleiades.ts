import {
  fetchWithRateLimitAndRetry,
  type InstitutionalConnector,
  type NormalizedIngestionCandidate,
  type RawRetrievedItem,
} from "@/lib/ingestion/engine";
import { inferSubcontinentRegions } from "@/lib/ingestion/processor";

const DEFAULT_PLEIADES_IDS = [
  "50146", // Mathura
  "50221", // Arikamedu / Podouke
  "60083", // Takshashila
  "59978", // Pataliputra / Palibothra
  "154636892", // Mehrgarh
  "308085066", // Mohenjo-daro
  "902113570", // Muziris / Muciri
  "304475334", // Barygaza / Bharuch
];

interface PleiadesPlaceJson {
  id: string;
  uri?: string;
  title?: string;
  description?: string;
  reprPoint?: [number, number] | null;
  names?: Array<{ attested?: string; romanized?: string; nameType?: string }>;
  features?: Array<{ properties?: { start?: number; end?: number } }>;
}

export const pleiadesConnector: InstitutionalConnector = {
  config: {
    id: "pleiades",
    institutionName: "Pleiades Historical Gazetteer",
    description: "Pleiades JSON API for ancient South Asian & Indian Ocean historical places (CC BY 3.0).",
    supportedFormats: ["json", "geojson", "api"],
    baseUrl: "https://pleiades.stoa.org/places",
    minDelayMs: 400,
    maxRetries: 2,
    licensePolicyNote: "All Pleiades gazetteer records carry explicit CC BY 3.0 reuse terms.",
  },

  async retrieve(options) {
    const ids = options.query
      ? options.query.split(",").map((s) => s.trim()).filter(Boolean)
      : DEFAULT_PLEIADES_IDS.slice(0, options.limit ?? 8);
    const retrievedAt = new Date().toISOString();
    const results: RawRetrievedItem[] = [];

    for (const id of ids) {
      const url = `${this.config.baseUrl}/${encodeURIComponent(id)}/json`;
      const res = await fetchWithRateLimitAndRetry(url, {
        minDelayMs: this.config.minDelayMs,
        maxRetries: this.config.maxRetries,
      });
      if (!res.ok) continue;
      const json = (await res.json()) as PleiadesPlaceJson;
      if (!json.title) continue;

      results.push({
        originalIdentifier: String(json.id || id),
        sourceUrl: json.uri || `${this.config.baseUrl}/${id}`,
        institutionName: this.config.institutionName,
        retrievedAt,
        license: "CC BY 3.0 · Pleiades Gazetteer",
        attribution: `Pleiades Historical Gazetteer Contributors (Place ${id}).`,
        rawPayload: json,
      });
    }

    return results;
  },

  async normalize(item): Promise<NormalizedIngestionCandidate | null> {
    const place = item.rawPayload as PleiadesPlaceJson;
    if (!place.title) return null;
    const coords =
      Array.isArray(place.reprPoint) && place.reprPoint.length === 2
        ? { lon: place.reprPoint[0], lat: place.reprPoint[1] }
        : undefined;
    const names = (place.names ?? [])
      .map((n) => n.romanized || n.attested || "")
      .filter(Boolean);
    const textContext = `${place.title} ${place.description || ""} ${names.join(" ")}`;

    return {
      originalIdentifier: item.originalIdentifier,
      sourceUrl: item.sourceUrl,
      institutionName: item.institutionName,
      retrievedAt: item.retrievedAt,
      license: item.license,
      attribution: item.attribution,
      entityType: "place",
      slug: `pleiades-${item.originalIdentifier}-${place.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      canonicalName: place.title,
      summary:
        place.description?.trim() ||
        `Ancient place documented in Pleiades Historical Gazetteer (${names.slice(0, 3).join(", ")}).`,
      date: {
        startYear: null,
        endYear: null,
        precision: "unknown",
        certainty: "approximate",
        displayLabel: "Ancient / Classical Gazetteer Horizon",
      },
      regions: inferSubcontinentRegions(textContext, coords),
      topics: ["Urbanization", "Geography"],
      coordinates: coords,
      textContext,
      externalIds: { pleiades: item.originalIdentifier },
      transformationHistory: [`Normalized Pleiades place ${item.originalIdentifier} JSON.`],
    };
  },
};
