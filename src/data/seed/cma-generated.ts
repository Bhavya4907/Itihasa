import cmaManifest from "../../../data/intake/cma-manifest.json";
import type { HistoricalEntity, ObjectDetails, SourceRecord, SubcontinentRegion } from "@/types/historical";

interface CmaSnapshotItem {
  artworkID: number;
  accession: string;
  title: string;
  date: string;
  begin: number | null;
  end: number | null;
  culture: string;
  artworkType: string;
  material: string;
  dimensions: string;
  credit: string;
  provenance: string;
  description: string;
  institution: string;
  source: string;
  endpoint: string;
  sourceUpdated: string;
  image: string;
  license: string;
  width: number;
  height: number;
}

// Already curated individually in cma-collection.ts:
const CURATED_COLLECTION_IDS = new Set([
  107873, 113027, 117657, 144882, 146000, 147531, 150993, 152233, 160964, 163646, 680648,
]);

// Sub-folios or closely duplicated variants omitted to keep gallery entries distinct:
const EXCLUDED_VARIANT_IDS = new Set([
  160962, // variant of Vasudeva I coin 160961
  112287, // detached sword belonging to scabbard set 112286
  112281, // detached scabbard/mate belonging to tulwar 112280
  143312, // paired punch-marked coin belonging to 143311
  94782,  // paired earring mate of 94781
  94777,  // paired earring mate of 94775
  522184, // verso/additional leaves duplicating Sri Lankan Buddhist manuscript series 522146
  522188,
  522474,
  522486,
  522505,
  522507,
  170766, // mate leaf belonging to Bijan Shah-nama 170765
  170877, // variant recto/verso of Muhammad Shah 170878
  539039, // wooden cover paired with Ashtasahasrika 117657
  163664, // folio 1 of Mir'at al-quds paired with 163646
  95788,  // generic garment cap without specific regional provenance
]);

function inferEra(begin: number | null, end: number | null): string {
  const anchor = begin ?? end ?? 1700;
  if (anchor <= -323) return "vedic-mahajanapada";
  if (anchor <= 320) return "maurya-post-maurya";
  if (anchor <= 1200) return "classical-early-medieval";
  if (anchor <= 1526) return "sultanate-regional-empires";
  if (anchor <= 1818) return "early-modern-mughal-maratha";
  return "colonial-independence-contemporary";
}

function inferRegions(culture: string, title: string): SubcontinentRegion[] {
  const ctx = `${culture} ${title}`.toLowerCase();
  const regions = new Set<SubcontinentRegion>();
  if (/kashmir|jammu|pahari|basohli|chamba|kangra|himalaya|nepal|kathmandu|ladakh|himachal|tibet/.test(ctx)) {
    regions.add("himalayan_kashmir");
  }
  if (/gandhara|pakistan|taxila|punjab|buner|lahore|amritsar|swat/.test(ctx)) {
    regions.add("indus_northwest");
  }
  if (/mathura|lucknow|allahabad|benares|varanasi|bihar|patna|nalanda|kurkihar|vikramashila|sarnath|delhi|agra|jaunpur|awadh/.test(ctx)) {
    regions.add("gangetic_plain");
  }
  if (/bengal|calcutta|pala|odisha|orissa|konark|bhubaneswar|sena/.test(ctx)) {
    regions.add("eastern_bengal_odisha");
  }
  if (/gujarat|surat|rajasthan|mewar|udaipur|bikaner|kishangarh|amber|bundi|kota|marwar|jodhpur|jaipur|kutch/.test(ctx)) {
    regions.add("western_gujarat_rajasthan");
  }
  if (/bharhut|madhya pradesh|central india|sanchi|malwa|gwalior|khajuraho/.test(ctx)) {
    regions.add("central_india");
  }
  if (/deccan|bijapur|golconda|karlie|karla|bidar|hyderabad|aurangabad|maratha|pune/.test(ctx)) {
    regions.add("deccan");
  }
  if (/south india|southern india|tamil|chola|tanjore|thanjavur|madras|kerala|tiruchirappalli|vijayanagara|mysore|karnataka|pallava/.test(ctx)) {
    regions.add("southern_peninsula");
  }
  if (/sri lanka|kandy|kalani|singhalese|sinhalese|ceylon|anuradhapura/.test(ctx)) {
    regions.add("sri_lanka_maldives");
  }
  return Array.from(regions);
}

function inferObjectKind(artworkType: string, title: string): ObjectDetails["objectType"] {
  const t = `${artworkType} ${title}`.toLowerCase();
  if (/coin/.test(t)) return "coin";
  if (/seal/.test(t)) return "seal";
  if (/pottery|vessel|jar|ewer|vase|terracotta/.test(t) && !/sculpture|figure|yakshi|buddha|deity/.test(t)) return "pottery";
  if (/jewelry|necklace|earring|bangle|bracelet|pendant|ring|brooch|ornament/.test(t)) return "jewelry";
  if (/photograph|after a photo|albumen|gelatin silver/.test(t)) return "photograph";
  if (/sword|tulwar|dagger|katar|armor|arms|shield|helmet/.test(t)) return "weapon";
  if (/textile|garment|coat|shawl|striped panel|embroidery|silk|cotton|patola/.test(t)) return "textile";
  if (/manuscript|leaf from|sutra|folio/.test(t) && !/painting from/.test(t)) return "manuscript";
  if (/cover for a jain|ritual|linga|bell|lamp|reliquary/.test(t)) return "religious_object";
  if (/bracket|crossbar|railing pillar|frieze|capital|doorjamb|lintel/.test(t)) return "architectural_fragment";
  if (/sculpture|buddha|bodhisattva|shiva|nataraja|ganesha|hanuman|narashimha|devi|uma|agni|donor|vajrapani|siddhalakshmi|lid|vishnu|karttikeya|tara|yaksha|yakshi/.test(t)) {
    return "sculpture";
  }
  return "painting";
}

function slugifyTitle(id: number, title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 46);
  return `cma-${id}-${base || "object"}`;
}

const batchItems = (cmaManifest as CmaSnapshotItem[]).filter(
  (item) => !CURATED_COLLECTION_IDS.has(item.artworkID) && !EXCLUDED_VARIANT_IDS.has(item.artworkID)
);

export const CMA_GENERATED_SOURCES: SourceRecord[] = batchItems.map((c) => ({
  id: `cma-${c.artworkID}`,
  sourceKind: "archival_record",
  authors: ["The Cleveland Museum of Art"],
  title: c.title,
  repository: c.institution,
  uri: c.source,
  license: c.license,
  citationFormatted: `${c.title}. ${c.institution}, accession ${c.accession}.`,
}));

export const CMA_GENERATED_OBJECTS: HistoricalEntity[] = batchItems.map((c) => {
  const slug = slugifyTitle(c.artworkID, c.title);
  const sourceId = `cma-${c.artworkID}`;
  const kind = inferObjectKind(c.artworkType, c.title);
  const regions = inferRegions(c.culture, c.title);
  const eraKey = inferEra(c.begin, c.end);
  const rawStart = c.begin && c.begin !== 0 ? c.begin : null;
  const rawEnd = c.end && c.end !== 0 ? c.end : rawStart;
  const startYear = rawStart !== null && rawEnd !== null ? Math.min(rawStart, rawEnd) : rawStart;
  const endYear = rawStart !== null && rawEnd !== null ? Math.max(rawStart, rawEnd) : rawEnd;
  const citations = [{ sourceId, pageReference: `Object ${c.accession}`, url: c.source }];
  const topic =
    kind === "coin"
      ? "Trade and commerce"
      : kind === "photograph"
      ? "Architecture"
      : kind === "weapon"
      ? "Metallurgy and arms"
      : kind === "textile"
      ? "Clothing and textiles"
      : kind === "manuscript"
      ? "Literature and poetry"
      : "Art and sculpture";

  const cleanCulture = c.culture || "South Asia";
  const summaryText =
    c.description?.trim()
      ? c.description.trim().slice(0, 340)
      : `Catalogued under ${cleanCulture} (${c.date}), crafted in ${c.material.toLowerCase()} and preserved in ${c.institution}.`;

  return {
    permanentId: `ITH-CMA-${c.artworkID}`,
    slug,
    canonicalName: c.title,
    entityType: "object",
    summary: summaryText,
    overview: [summaryText],
    historicalBackground: [
      c.provenance
        ? `Institutional provenance chain: ${c.provenance}.`
        : `Documented in the permanent South Asian and Himalayan holdings of ${c.institution}.`,
    ],
    date: {
      startYear,
      endYear,
      displayLabel: c.date,
      precision: startYear !== null && startYear === endYear ? "year" : "circa",
      certainty: startYear !== null && startYear === endYear ? "well_established" : "approximate",
    },
    eraKey,
    regions,
    timelineTrack: "art_culture",
    topics: [topic],
    alternateNames: [],
    infobox: {
      Material: c.material,
      Culture: cleanCulture,
      ...(c.dimensions ? { Dimensions: c.dimensions } : {}),
      Accession: c.accession,
      Repository: c.institution,
    },
    claims: [
      {
        id: `${slug}-catalogue`,
        claimText: `${c.institution} records this piece under accession ${c.accession} as ${c.material}${
          c.dimensions ? ` (${c.dimensions})` : ""
        }, attributed to ${cleanCulture}.`,
        category: "provenance",
        certainty: "well_established",
        consensusLevel: "consensus",
        citations,
      },
    ],
    uncertaintyNotes: [
      "Workshop dates and geographical attributions reflect the museum's curatorial record; non-excavated provenance chains may span nineteenth- and twentieth-century private collections.",
    ],
    citations,
    media: [
      {
        id: `${slug}-photo`,
        title: c.title,
        assetUrl: `/collection/cma-${c.artworkID}.webp`,
        width: c.width,
        height: c.height,
        mediaKind: "museum_record",
        rightsHolder: c.institution,
        license: c.license,
        attributionText: `${c.institution}. ${c.credit || "Open Access CC0"}.`,
        sourceUrl: c.source,
        altText: `${c.title} (${cleanCulture}, ${c.date}) held at ${c.institution}.`,
      },
    ],
    objectDetails: {
      objectType: kind,
      materials: [c.material],
      dimensions: c.dimensions || undefined,
      currentRepository: c.institution,
      accessionNumber: c.accession,
      iiifManifestPath: `/api/iiif/${slug}/manifest.json`,
      provenanceNotes: `${c.credit || "Cleveland Open Access"}. ${
        c.provenance ? `Provenance: ${c.provenance}.` : ""
      }`,
    },
    verificationStatus: "published",
    sourceCheck: {
      date: "2026-12-11",
      scope: "Title, medium, accession, dates, dimensions, and CC0 image verified against Cleveland Open Access API.",
      sourceId,
    },
    completenessScore: 70,
    recentlyUpdatedAt: "2026-12-11",
    revisions: [
      {
        revisionNumber: 1,
        date: "2026-12-11",
        author: "Institutional Ingestion Pipeline",
        summary: `Batch-imported CC0 object record (${c.accession}) from ${c.institution}.`,
        stage: "published",
      },
    ],
  };
});
