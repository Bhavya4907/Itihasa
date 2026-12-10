import met39328 from "../../../data/intake/met/39328/catalogue.json";
import met38820 from "../../../data/intake/met/38820/catalogue.json";
import met451270 from "../../../data/intake/met/451270/catalogue.json";
import met446266 from "../../../data/intake/met/446266/catalogue.json";
import met857030 from "../../../data/intake/met/857030/catalogue.json";
import type { HistoricalEntity, SourceRecord, SubcontinentRegion } from "@/types/historical";

type Selection = { catalogue: typeof met39328; slug: string; era: string; regions: SubcontinentRegion[]; kind: "painting" | "sculpture"; alt: string; reading: string };

// Only explicitly selected accessions are included in the public corpus.
const selections: Selection[] = [
  { catalogue: met39328, slug: "met-nataraja", era: "classical-early-medieval", regions: ["southern_peninsula"], kind: "sculpture", alt: "Shiva dances within a ring of flames, one foot raised above a small figure.", reading: "What can a hand gesture tell us? In this Tamil sculpture, one hand holds a drum while another carries fire. The Met dates the copper-alloy figure to the late eleventh century." },
  { catalogue: met38820, slug: "met-standing-buddha", era: "maurya-post-maurya", regions: ["indus_northwest"], kind: "sculpture", alt: "Standing Buddha in layered robes above a small carved scene.", reading: "Below the standing figure, a smaller scene shows devotees before Maitreya. The museum identifies the stone as schist and places the sculpture in the ancient region of Gandhara." },
  { catalogue: met451270, slug: "met-shah-jahan-album", era: "early-modern-mughal-maratha", regions: [], kind: "painting", alt: "An album folio showing Shah Jahan standing on a terrace holding a pendant.", reading: "The two sides of this album leaf have different dates. The painted portrait dates to 1627–28, while the reverse dates to about 1530–50. A single year would hide that history." },
  { catalogue: met446266, slug: "met-jahangir-elephant-fight", era: "early-modern-mughal-maratha", regions: [], kind: "painting", alt: "A painted scene of Jahangir watching elephants fight, enclosed by decorated margins.", reading: "The Met attributes the painting to Farrukh Chela. Its decorated margins were added when the page entered a later album, giving the sheet a history beyond the scene it depicts." },
  { catalogue: met857030, slug: "met-kalighat-narasimha", era: "colonial-independence-contemporary", regions: ["eastern_bengal_odisha"], kind: "painting", alt: "A Kalighat painting of the lion-headed Narasimha.", reading: "Painters worked near the Kali temple in nineteenth-century Calcutta for visitors to the shrine. In this sheet, watercolor and graphite share the paper with colloidal tin." },
];

export const MET_SOURCES: SourceRecord[] = selections.map(({ catalogue: c }) => ({
  id: "met-" + c.objectID, sourceKind: "archival_record", authors: ["The Metropolitan Museum of Art"],
  title: c.title, repository: c.institution, uri: c.source,
  citationFormatted: c.title + ". The Metropolitan Museum of Art, accession " + c.accession + ".",
}));

export const MET_OBJECTS: HistoricalEntity[] = selections.map(({ catalogue: c, slug, era, regions, kind, alt, reading }) => {
  const citations = [{ sourceId: "met-" + c.objectID, pageReference: "Object " + c.accession, url: c.source }];
  return {
    permanentId: "ITH-MET-" + c.objectID, slug, canonicalName: c.title, entityType: "object",
    summary: reading, overview: [], historicalBackground: [],
    date: { startYear: c.begin, endYear: c.end, displayLabel: c.date, precision: "circa", certainty: "approximate" },
    eraKey: era, regions, timelineTrack: "art_culture", topics: [kind === "painting" ? "Painting" : "Art and sculpture"],
    alternateNames: [], infobox: { Material: c.material, Attribution: c.culture || c.geography, Accession: c.accession },
    claims: [{ id: slug + "-material", claimText: "The collection catalogue records the medium as " + c.material + ".", category: "attribution", certainty: "well_established", consensusLevel: "consensus", citations }],
    uncertaintyNotes: [], citations, media: [{ id: slug + "-photo", title: c.title, assetUrl: "/collection/met-" + c.objectID + ".webp", width: c.width, height: c.height,
      mediaKind: "museum_record", rightsHolder: "The Metropolitan Museum of Art", license: "CC0 · Met Open Access", attributionText: c.institution + ". " + c.credit + ".", sourceUrl: c.source, altText: alt }],
    objectDetails: { objectType: kind, materials: [c.material], dimensions: c.dimensions, currentRepository: c.institution, accessionNumber: c.accession, provenanceNotes: c.credit },
    verificationStatus: "published", sourceCheck: { date: "2026-12-11", scope: "Title, medium, date, accession and photograph checked against the museum catalogue.", sourceId: "met-" + c.objectID },
    completenessScore: 50, recentlyUpdatedAt: "2026-12-11", revisions: [],
  };
});
