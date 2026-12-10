import cma107873 from "../../../data/intake/cma/107873/catalogue.json";
import cma113027 from "../../../data/intake/cma/113027/catalogue.json";
import cma117657 from "../../../data/intake/cma/117657/catalogue.json";
import cma144882 from "../../../data/intake/cma/144882/catalogue.json";
import cma146000 from "../../../data/intake/cma/146000/catalogue.json";
import cma147531 from "../../../data/intake/cma/147531/catalogue.json";
import cma150993 from "../../../data/intake/cma/150993/catalogue.json";
import cma152233 from "../../../data/intake/cma/152233/catalogue.json";
import cma160964 from "../../../data/intake/cma/160964/catalogue.json";
import cma163646 from "../../../data/intake/cma/163646/catalogue.json";
import cma680648 from "../../../data/intake/cma/680648/catalogue.json";
import type { HistoricalEntity, ObjectDetails, SourceRecord, SubcontinentRegion } from "@/types/historical";

type CmaCatalogueSnapshot = typeof cma146000;

interface CmaSelection {
  catalogue: CmaCatalogueSnapshot;
  slug: string;
  era: string;
  regions: SubcontinentRegion[];
  kind: ObjectDetails["objectType"];
  topic: string;
  alt: string;
  reading: string;
}

// Curated public-domain (CC0) acquisitions from The Cleveland Museum of Art Open Access API.
const selections: CmaSelection[] = [
  {
    catalogue: cma147531,
    slug: "cma-shunga-gold-bead",
    era: "maurya-post-maurya",
    regions: ["gangetic_plain", "central_india"],
    kind: "jewelry",
    topic: "Craft and goldsmithing",
    alt: "Repoussé and granulated gold fish-shaped bead attributed to the Shunga period.",
    reading:
      "Shaped using gold repoussé and fine granulation techniques during the Shunga period (185–72 BCE), this ornament illustrates early historic metalworking across northern and central India.",
  },
  {
    catalogue: cma150993,
    slug: "cma-bharhut-railing-crossbar",
    era: "maurya-post-maurya",
    regions: ["central_india"],
    kind: "architectural_fragment",
    topic: "Architecture",
    alt: "Plum-colored sandstone railing crossbar attributed to Bharhut in Madhya Pradesh.",
    reading:
      "Carved in plum-colored sandstone from Bharhut in central India around c. 150 BCE, rail crossbars (suchi) fitted into stone stupa enclosures financed through collective lay donations.",
  },
  {
    catalogue: cma160964,
    slug: "cma-kushan-gold-coin",
    era: "maurya-post-maurya",
    regions: ["gangetic_plain", "indus_northwest"],
    kind: "coin",
    topic: "Trade and commerce",
    alt: "Gold Kushan dinara coin attributed to Mathura in the Kushan period.",
    reading:
      "Catalogued under Mathura in the Kushan period (c. 106–149 CE), high-purity gold coinage anchored transregional trade connecting Gangetic workshops with Central Asian silk routes.",
  },
  {
    catalogue: cma146000,
    slug: "cma-kashmir-padmapani-lokeshvara",
    era: "classical-early-medieval",
    regions: ["himalayan_kashmir"],
    kind: "sculpture",
    topic: "Art and sculpture",
    alt: "Eighth-century Kashmiri bronze statue of Padmapani Lokeshvara seated on a stylized rock with silver inlay.",
    reading:
      "Cast in eighth-century Kashmir using bronze with silver overlay, this compact devotional bronze exemplifies Himalayan metallurgical traditions linked to northern monastic workshops.",
  },
  {
    catalogue: cma144882,
    slug: "cma-pala-kurkihar-akshobhya",
    era: "classical-early-medieval",
    regions: ["eastern_bengal_odisha", "gangetic_plain"],
    kind: "sculpture",
    topic: "Art and sculpture",
    alt: "Late ninth-century Pala bronze of Akshobhya with silver and copper inlay from Kurkihar, Bihar.",
    reading:
      "Excavated or sourced within the Kurkihar tradition of Pala-period Bihar (late ninth century), this bronze uses silver and copper inlays to highlight eyes, garment hems, and throne detail.",
  },
  {
    catalogue: cma117657,
    slug: "cma-vikramashila-prajnaparamita-manuscript",
    era: "classical-early-medieval",
    regions: ["gangetic_plain", "himalayan_kashmir"],
    kind: "manuscript",
    topic: "Education and manuscripts",
    alt: "Palm-leaf Buddhist manuscript of the Ashtasahasrika Prajnaparamita dated September 14, 1119.",
    reading:
      "Its colophon records completion on Sunday, September 14, 1119 (Newar Samvat 239) uniting eastern Indian monastic scholarship from Vikramashila with Kathmandu Valley painted wooden covers.",
  },
  {
    catalogue: cma113027,
    slug: "cma-gujarat-kalpasutra-manuscript",
    era: "sultanate-regional-empires",
    regions: ["western_gujarat_rajasthan"],
    kind: "manuscript",
    topic: "Literature and poetry",
    alt: "Illuminated Jain Kalpa-sutra folio painted in gum tempera, ink, and gold on paper from Gujarat.",
    reading:
      "Created in late fifteenth-century Gujarat using paper, ultramarine, and gold leaf, illustrated Kalpa-sutra codices became central fixtures of Jain bhandara manuscript libraries.",
  },
  {
    catalogue: cma163646,
    slug: "cma-allahabad-mirat-al-quds",
    era: "early-modern-mughal-maratha",
    regions: ["gangetic_plain", "transregional_afghan_central_asia"],
    kind: "manuscript",
    topic: "Intercultural dialogue",
    alt: "Illuminated folio from the Mirror of Holiness (Mir'at al-quds) prepared in Allahabad, 1602–1604.",
    reading:
      "Prepared at Allahabad for Prince Salim (later Emperor Jahangir) between 1602 and 1604, Father Jerome Xavier's Persian work reflects Mughal courtly interest in cross-cultural manuscript synthesis.",
  },
  {
    catalogue: cma152233,
    slug: "cma-mughal-katar-dagger",
    era: "early-modern-mughal-maratha",
    regions: ["gangetic_plain", "deccan"],
    kind: "weapon",
    topic: "Metallurgy and arms",
    alt: "Eighteenth-century steel and gold-inlaid Mughal push dagger (katar) with velvet sheath.",
    reading:
      "Featuring a twin-bar H-shaped grip with gold koftgari inlay and reinforced steel tip, the eighteenth-century katar represents courtly South Asian arms craftsmanship.",
  },
  {
    catalogue: cma107873,
    slug: "cma-kashmir-shawl-border",
    era: "colonial-independence-contemporary",
    regions: ["himalayan_kashmir"],
    kind: "textile",
    topic: "Clothing and textiles",
    alt: "Early nineteenth-century Kashmiri tapestry twill wool shawl border fragment.",
    reading:
      "Woven around 1825–1830 in Kashmir in kani tapestry-twill wool, delicate paisley-and-vine borders sustained long-distance Himalayan textile guilds.",
  },
  {
    catalogue: cma680648,
    slug: "cma-trichinopoly-rock-photograph-1878",
    era: "colonial-independence-contemporary",
    regions: ["southern_peninsula"],
    kind: "photograph",
    topic: "Architecture",
    alt: "1878 albumen photograph looking across Tiruchirappalli town from the Rockfort summit.",
    reading:
      "This 1878 albumen print preserves an elevated panoramic survey across nineteenth-century Tiruchirappalli's streets, water tanks, and surrounding Kaveri plains.",
  },
];

export const CMA_SOURCES: SourceRecord[] = selections.map(({ catalogue: c }) => ({
  id: `cma-${c.artworkID}`,
  sourceKind: "archival_record",
  authors: ["The Cleveland Museum of Art"],
  title: c.title,
  repository: c.institution,
  uri: c.source,
  license: c.license,
  citationFormatted: `${c.title}. ${c.institution}, accession ${c.accession}.`,
}));

export const CMA_OBJECTS: HistoricalEntity[] = selections.map(
  ({ catalogue: c, slug, era, regions, kind, topic, alt, reading }) => {
    const sourceId = `cma-${c.artworkID}`;
    const citations = [{ sourceId, pageReference: `Object ${c.accession}`, url: c.source }];
    const startYear = c.begin ?? null;
    const endYear = c.end ?? startYear;

    return {
      permanentId: `ITH-CMA-${c.artworkID}`,
      slug,
      canonicalName: c.title === "Coin" ? "Kushan Gold Coin (Mathura, c. 106–149 CE)" : c.title,
      entityType: "object",
      summary: reading,
      overview: [reading],
      historicalBackground: [
        c.provenance
          ? `Recorded provenance trail: ${c.provenance}.`
          : `Catalogued in the permanent collection of ${c.institution}.`,
      ],
      date: {
        startYear,
        endYear,
        displayLabel: c.date,
        precision: startYear !== null && startYear === endYear ? "year" : "circa",
        certainty: startYear !== null && startYear === endYear ? "well_established" : "approximate",
      },
      eraKey: era,
      regions,
      timelineTrack: "art_culture",
      topics: [topic],
      alternateNames: [],
      infobox: {
        Material: c.material,
        Culture: c.culture || "South Asia",
        ...(c.dimensions ? { Dimensions: c.dimensions } : {}),
        Accession: c.accession,
        Repository: c.institution,
      },
      claims: [
        {
          id: `${slug}-catalogue-medium`,
          claimText: `Museum collection records describe this object as ${c.material}${
            c.dimensions ? ` (${c.dimensions})` : ""
          } and associate it with ${c.culture || "South Asian craft traditions"}.`,
          category: "provenance",
          certainty: "well_established",
          consensusLevel: "consensus",
          citations,
        },
      ],
      uncertaintyNotes: [
        "Findspot and workshop attribution reflect published institutional catalogue records rather than modern stratigraphic excavation unless stated.",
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
          altText: alt,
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
        scope: "Title, medium, date range, accession, dimensions, and CC0 image verified against Cleveland Open Access API.",
        sourceId,
      },
      completenessScore: 68,
      recentlyUpdatedAt: "2026-12-11",
      revisions: [
        {
          revisionNumber: 1,
          date: "2026-12-11",
          author: "Institutional Ingestion Pipeline",
          summary: `Imported verified CC0 record from ${c.institution} (${c.accession}).`,
          stage: "published",
        },
      ],
    };
  }
);
