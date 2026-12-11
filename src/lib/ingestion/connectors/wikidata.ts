import {
  fetchWithRateLimitAndRetry,
  type InstitutionalConnector,
  type NormalizedIngestionCandidate,
} from "@/lib/ingestion/engine";
import { inferSubcontinentRegions } from "@/lib/ingestion/processor";

interface WikidataBinding {
  item?: { value?: string };
  itemLabel?: { value?: string };
  itemDescription?: { value?: string };
  coord?: { value?: string };
  inception?: { value?: string };
}

export const wikidataConnector: InstitutionalConnector = {
  config: {
    id: "wikidata",
    institutionName: "Wikidata Historical & Heritage Linked Data",
    description: "Wikidata SPARQL query endpoint returning CC0 structured entities, dates, and WGS-84 coordinates.",
    supportedFormats: ["json", "api"],
    baseUrl: "https://query.wikidata.org/sparql",
    minDelayMs: 600,
    maxRetries: 2,
    licensePolicyNote: "Wikidata structured statements carry CC0 1.0 Public Domain Dedication.",
  },

  async retrieve(options) {
    const limit = Math.min(options.limit ?? 10, 25);
    const termFilter = options.query
      ? `FILTER(CONTAINS(LCASE(?itemLabel), "${options.query.toLowerCase().replaceAll('"', "")}"))`
      : "";
    const sparql = `
      SELECT DISTINCT ?item ?itemLabel ?itemDescription ?coord WHERE {
        ?item wdt:P17 wd:Q668 ;
              wdt:P625 ?coord ;
              rdfs:label ?itemLabel .
        FILTER(LANG(?itemLabel) = "en")
        { ?item wdt:P31/wdt:P279* wd:Q839954 } UNION { ?item wdt:P31/wdt:P279* wd:Q57821 }
        ${termFilter}
        OPTIONAL { ?item schema:description ?itemDescription . FILTER(LANG(?itemDescription) = "en") }
      }
      LIMIT ${limit}
    `;

    const url = `${this.config.baseUrl}?format=json&query=${encodeURIComponent(sparql)}`;
    const res = await fetchWithRateLimitAndRetry(url, {
      minDelayMs: this.config.minDelayMs,
      maxRetries: this.config.maxRetries,
      headers: { Accept: "application/sparql-results+json" },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { results?: { bindings?: WikidataBinding[] } };
    const bindings = data.results?.bindings ?? [];
    const retrievedAt = new Date().toISOString();

    return bindings
      .filter((b) => b.item?.value && b.itemLabel?.value)
      .map((b) => {
        const uri = b.item!.value!.replace("http://", "https://");
        const qid = uri.split("/").pop() || uri;
        return {
          originalIdentifier: qid,
          sourceUrl: uri,
          institutionName: this.config.institutionName,
          retrievedAt,
          license: "CC0 · Wikidata",
          attribution: `Wikidata Contributors (${qid}).`,
          rawPayload: b,
        };
      });
  },

  async normalize(item): Promise<NormalizedIngestionCandidate | null> {
    const b = item.rawPayload as WikidataBinding;
    const label = b.itemLabel?.value?.trim();
    if (!label || /^Q\d+$/.test(label)) return null;

    let coords: { lon: number; lat: number } | undefined;
    const ptMatch = b.coord?.value?.match(/Point\(([-\d.]+)\s+([-\d.]+)\)/);
    if (ptMatch) {
      coords = { lon: Number.parseFloat(ptMatch[1]), lat: Number.parseFloat(ptMatch[2]) };
    }

    const desc = b.itemDescription?.value?.trim() || "Archaeological or heritage location indexed via Wikidata.";
    const textContext = `${label} ${desc}`;

    return {
      originalIdentifier: item.originalIdentifier,
      sourceUrl: item.sourceUrl,
      institutionName: item.institutionName,
      retrievedAt: item.retrievedAt,
      license: item.license,
      attribution: item.attribution,
      entityType: "archaeological_site",
      slug: `wd-${item.originalIdentifier.toLowerCase()}-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 42)}`,
      canonicalName: label,
      summary: desc,
      date: {
        startYear: null,
        endYear: null,
        precision: "unknown",
        certainty: "approximate",
        displayLabel: "Date verification pending",
      },
      regions: inferSubcontinentRegions(textContext, coords),
      topics: ["Archaeology", "Geography"],
      coordinates: coords,
      textContext,
      externalIds: { wikidata: item.originalIdentifier },
      transformationHistory: [`SPARQL retrieved Wikidata QID ${item.originalIdentifier}.`],
    };
  },
};
