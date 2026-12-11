import {
  fetchWithRateLimitAndRetry,
  type InstitutionalConnector,
  type NormalizedIngestionCandidate,
} from "@/lib/ingestion/engine";
import {
  extractAlternateSpellings,
  inferSubcontinentRegions,
  normalizeHistoricalDateString,
} from "@/lib/ingestion/processor";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 52);
}

interface IaDoc {
  identifier: string;
  title?: string;
  creator?: string | string[];
  year?: string | number;
  date?: string;
  language?: string | string[];
  description?: string | string[];
  licenseurl?: string;
  rights?: string;
  subject?: string | string[];
  collection?: string | string[];
}

export const internetArchiveConnector: InstitutionalConnector = {
  config: {
    id: "internet-archive",
    institutionName: "Internet Archive (Digitized South Asian Texts & Epigraphy)",
    description:
      "Public-domain digitized historical volumes (Epigraphia Indica, Corpus Inscriptionum Indicarum, Imperial Gazetteer of India).",
    supportedFormats: ["json", "api"],
    baseUrl: "https://archive.org/advancedsearch.php",
    minDelayMs: 450,
    maxRetries: 2,
    licensePolicyNote:
      "Filters explicitly for verified publicdomain / copyright-expired volumes via licenseurl or PD date heuristic (<= 1925).",
  },

  async retrieve(options) {
    const topicQuery = options.query || '"Epigraphia Indica" OR "Corpus Inscriptionum Indicarum" OR "Imperial Gazetteer of India"';
    const limit = Math.min(options.limit ?? 10, 30);
    const fullQuery = `(${topicQuery}) AND mediatype:texts AND (licenseurl:*publicdomain* OR date:[1800 TO 1924])`;
    const fields = [
      "identifier",
      "title",
      "creator",
      "year",
      "date",
      "language",
      "description",
      "licenseurl",
      "rights",
      "subject",
      "collection",
    ]
      .map((f) => `fl[]=${encodeURIComponent(f)}`)
      .join("&");

    const url = `${this.config.baseUrl}?q=${encodeURIComponent(fullQuery)}&${fields}&rows=${limit}&page=1&output=json`;
    const res = await fetchWithRateLimitAndRetry(url, {
      minDelayMs: this.config.minDelayMs,
      maxRetries: this.config.maxRetries,
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { response?: { docs?: IaDoc[] } };
    const docs = data.response?.docs ?? [];
    const retrievedAt = new Date().toISOString();

    return docs
      .filter((doc) => doc.identifier && doc.title)
      .map((doc) => {
        const pubYear = Number.parseInt(String(doc.year || doc.date || "").slice(0, 4), 10);
        const isExplicitPd =
          /publicdomain|zero\/1\.0|mark\/1\.0/i.test(doc.licenseurl || "") ||
          (!Number.isNaN(pubYear) && pubYear > 0 && pubYear <= 1924);
        const creator = Array.isArray(doc.creator) ? doc.creator.join("; ") : doc.creator || "Archive Contributor";

        return {
          originalIdentifier: doc.identifier,
          sourceUrl: `https://archive.org/details/${encodeURIComponent(doc.identifier)}`,
          institutionName: this.config.institutionName,
          retrievedAt,
          license: isExplicitPd ? "Public Domain (Digitized Volume)" : "Rights Verification Required",
          attribution: `${creator}. Digitized via Internet Archive (${doc.identifier}).`,
          rawPayload: doc,
        };
      });
  },

  async normalize(item): Promise<NormalizedIngestionCandidate | null> {
    const doc = item.rawPayload as IaDoc;
    const title = String(doc.title || "").trim();
    if (!title) return null;

    const desc = Array.isArray(doc.description)
      ? doc.description.join(" ")
      : doc.description || "";
    const subjectStr = Array.isArray(doc.subject) ? doc.subject.join(", ") : doc.subject || "";
    const isoDate = String(doc.date || doc.year || "");
    const yearMatch = isoDate.match(/\b(\d{4})\b/);
    const pubLabel = yearMatch ? `${yearMatch[1]} CE` : "Publication date uncertain";
    const parsedDate = normalizeHistoricalDateString(pubLabel);
    const textContext = `${title} ${desc} ${subjectStr}`.slice(0, 1200);

    return {
      originalIdentifier: item.originalIdentifier,
      sourceUrl: item.sourceUrl,
      institutionName: item.institutionName,
      retrievedAt: item.retrievedAt,
      license: item.license,
      attribution: item.attribution,
      entityType: "document",
      slug: `ia-${slugify(doc.identifier)}`,
      canonicalName: title.slice(0, 180),
      summary: desc
        ? desc.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 340)
        : `Digitized public-domain source volume preserved on Internet Archive (${doc.identifier}).`,
      date: parsedDate,
      regions: inferSubcontinentRegions(textContext),
      topics: ["Historiography", "Languages and scripts"],
      mediaCandidateUrl: `https://archive.org/services/img/${encodeURIComponent(doc.identifier)}`,
      textContext,
      transformationHistory: [
        `Retrieved via Internet Archive Advanced Search JSON (${doc.identifier}) and normalized as digitized book/document.`,
        ...extractAlternateSpellings(title).map((a) => `Extracted variant alias: ${a.name}`),
      ],
    };
  },
};
