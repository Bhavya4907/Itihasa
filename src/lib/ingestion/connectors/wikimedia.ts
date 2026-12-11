import {
  fetchWithRateLimitAndRetry,
  type InstitutionalConnector,
  type NormalizedIngestionCandidate,
} from "@/lib/ingestion/engine";
import { inferSubcontinentRegions } from "@/lib/ingestion/processor";

function stripHtml(input = ""): string {
  return String(input)
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

interface CommonsPage {
  title?: string;
  imageinfo?: Array<{
    url?: string;
    thumburl?: string;
    descriptionurl?: string;
    extmetadata?: Record<string, { value?: string }>;
  }>;
}

export const wikimediaConnector: InstitutionalConnector = {
  config: {
    id: "wikimedia",
    institutionName: "Wikimedia Commons (Open Historical Photography & Maps)",
    description: "Queries Commons File namespace imageinfo & extmetadata checking open license tags.",
    supportedFormats: ["json", "api"],
    baseUrl: "https://commons.wikimedia.org/w/api.php",
    minDelayMs: 600,
    maxRetries: 2,
    licensePolicyNote: "Strict filter: permits only CC0, Public domain, PD-*, CC BY, and CC BY-SA 1.0–4.0.",
  },

  async retrieve(options) {
    const query = options.query || "Indian inscriptions OR Brihadisvara OR Hampi";
    const limit = Math.min(options.limit ?? 8, 20);
    const searchUrl = `${this.config.baseUrl}?action=query&generator=search&gsrsearch=${encodeURIComponent(
      query
    )}&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=960&format=json`;

    const res = await fetchWithRateLimitAndRetry(searchUrl, {
      minDelayMs: this.config.minDelayMs,
      maxRetries: this.config.maxRetries,
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { query?: { pages?: Record<string, CommonsPage> } };
    const pages = Object.values(data.query?.pages ?? {});
    const retrievedAt = new Date().toISOString();

    return pages
      .filter((p) => p.title && p.imageinfo?.[0]?.url)
      .map((p) => {
        const info = p.imageinfo![0];
        const ext = info.extmetadata ?? {};
        const license = stripHtml(ext.LicenseShortName?.value || ext.License?.value || "Unspecified");
        const artist = stripHtml(ext.Artist?.value || ext.Credit?.value || "Wikimedia Commons contributor");

        return {
          originalIdentifier: p.title!,
          sourceUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title!)}`,
          institutionName: this.config.institutionName,
          retrievedAt,
          license,
          attribution: `${artist.slice(0, 120)} via Wikimedia Commons (${p.title}).`,
          rawPayload: { title: p.title, info, ext },
        };
      });
  },

  async normalize(item): Promise<NormalizedIngestionCandidate | null> {
    const raw = item.rawPayload as {
      title: string;
      info: { thumburl?: string; url?: string };
      ext: Record<string, { value?: string }>;
    };
    const desc = stripHtml(raw.ext.ImageDescription?.value || raw.ext.ObjectName?.value || raw.title);
    const cleanTitle = raw.title.replace(/^File:/i, "").replace(/\.[a-z0-9]+$/i, "").replaceAll("_", " ");
    const textContext = `${cleanTitle} ${desc}`;

    return {
      originalIdentifier: item.originalIdentifier,
      sourceUrl: item.sourceUrl,
      institutionName: item.institutionName,
      retrievedAt: item.retrievedAt,
      license: item.license,
      attribution: item.attribution,
      entityType: "object",
      slug: `wm-${cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 48)}`,
      canonicalName: cleanTitle.slice(0, 160),
      summary: desc.slice(0, 320) || `Archival photograph catalogued on Wikimedia Commons (${raw.title}).`,
      date: {
        startYear: null,
        endYear: null,
        precision: "unknown",
        certainty: "approximate",
        displayLabel: "Date verification pending",
      },
      regions: inferSubcontinentRegions(textContext),
      topics: ["Architecture", "Archaeology"],
      mediaCandidateUrl: raw.info.thumburl || raw.info.url,
      textContext,
      transformationHistory: [`Normalized Wikimedia Commons extmetadata for ${raw.title}.`],
    };
  },
};
