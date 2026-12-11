import { describe, expect, it } from "vitest";
import { SEED_ENTITIES, VERIFIED_SOURCES } from "@/data/seed";
import { HISTORICAL_TERRITORIES } from "@/data/seed/geospatial";
import { toBibtexCitation, toCslJsonCitation } from "@/lib/citations/export";
import { computeCoverageMatrix } from "@/lib/coverage";
import {
  computePeriodDelta,
  haversineKm,
  stepAtlasYearSkippingZero,
} from "@/lib/geo/distance";
import { isOpenLicenseApproved } from "@/lib/ingestion/engine";
import {
  analyzeImportedEntityMetadata,
  detectScriptsInText,
  inferSubcontinentRegions,
  normalizeHistoricalDateString,
} from "@/lib/ingestion/processor";
import { buildMediaRegistry } from "@/lib/media/registry";
import { parseNaturalHistoricalQuery, searchEntities } from "@/lib/search";

describe("ITIHASA Edition 0.5 — Ingestion, Search 2.0, Citations & Spatial Verification", () => {
  it("normalizes historical dates without inventing Year Zero and detects scripts cleanly", () => {
    const centuryBce = normalizeHistoricalDateString("3rd century BCE");
    expect(centuryBce.startYear).toBe(-300);
    expect(centuryBce.endYear).toBe(-201);
    expect(centuryBce.startYear).not.toBe(0);

    const unknown = normalizeHistoricalDateString("Date unknown");
    expect(unknown.startYear).toBeNull();
    expect(unknown.endYear).toBeNull();
    expect(unknown.precision).toBe("unknown");

    const scripts = detectScriptsInText("అమరావతి தமிழ்ப் પાટલિપુત્ર");
    expect(scripts).toContain("Telugu");
    expect(scripts).toContain("Tamil");
    expect(scripts).toContain("Gujarati");
    expect(detectScriptsInText("Plain ASCII Latin text")).toEqual([]);
  });

  it("infers subcontinent regions accurately including Northeast & Maritime Islands", () => {
    expect(inferSubcontinentRegions("Excavations at Kangla Fort in Imphal, Manipur")).toContain(
      "northeast_india"
    );
    expect(inferSubcontinentRegions("Kavaratti lagoon in the Lakshadweep Archipelago")).toContain(
      "maritime_islands"
    );
  });

  it("rejects non-open licenses strictly while approving CC0, PD, and CC-BY(-SA)", () => {
    expect(isOpenLicenseApproved("CC0 1.0 Universal")).toBe(true);
    expect(isOpenLicenseApproved("Public domain")).toBe(true);
    expect(isOpenLicenseApproved("CC BY-SA 4.0")).toBe(true);
    expect(isOpenLicenseApproved("All rights reserved")).toBe(false);
    expect(isOpenLicenseApproved("FAL")).toBe(false);
    expect(isOpenLicenseApproved("")).toBe(false);
  });

  it("analyzes imported records for missing metadata, conflicting date spans, and accession duplicates", () => {
    const existingObj = SEED_ENTITIES.find((e) => e.objectDetails?.accessionNumber);
    const analysis = analyzeImportedEntityMetadata(
      {
        canonicalName: "Duplicate Test Gold Coin",
        summary: "Summary under test.",
        date: {
          startYear: 100,
          endYear: 200,
          precision: "century",
          certainty: "approximate",
          displayLabel: "2nd century CE",
        },
        regions: [],
        textContext: "Mauryan Pataliputra excavation assemblage.",
        accessionNumber: existingObj?.objectDetails?.accessionNumber,
        hasCitation: false,
        hasMedia: false,
        externalDates: [-300, 1200],
      },
      SEED_ENTITIES
    );

    expect(analysis.isAutomatedAnalysis).toBe(true);
    expect(analysis.missingFields).toContain("Native name / endonym");
    expect(analysis.missingFields).toContain("Primary or scholarly citation");
    expect(analysis.conflictingChronologyNotes.length).toBeGreaterThan(0);
    if (existingObj) {
      expect(analysis.duplicateMatches.some((d) => d.existingSlug === existingObj.slug)).toBe(true);
    }
  });

  it("parses natural historical queries deterministically and returns relevant verified records", () => {
    const parsedCities = parseNaturalHistoricalQuery("cities around 300 BCE");
    expect(parsedCities.inferredYear).toBe(-300);
    expect(parsedCities.inferredEntityType).toBe("place");

    const cityHits = searchEntities(SEED_ENTITIES, { q: "cities around 300 BCE" });
    expect(cityHits.some((h) => h.entity.slug === "pataliputra")).toBe(true);
    expect(cityHits.some((h) => h.entity.slug === "dandi-salt-march-1930")).toBe(false);

    const westPorts = searchEntities(SEED_ENTITIES, { q: "ports on India's western coast" });
    expect(westPorts.some((h) => h.entity.slug === "kochi-indian-ocean-port")).toBe(true);

    const mauryanEdicts = searchEntities(SEED_ENTITIES, {
      q: "inscriptions associated with the Mauryan Empire",
    });
    expect(mauryanEdicts.some((h) => h.entity.slug === "ashoka-major-rock-edict-xiii")).toBe(true);
  });

  it("exports valid BibTeX & CSL-JSON citations, media registry, coverage matrix, and Year-Zero-free geo helpers", () => {
    const sourcesMap = new Map(VERIFIED_SOURCES.map((s) => [s.id, s]));
    const pataliputra = SEED_ENTITIES.find((e) => e.slug === "pataliputra")!;

    const bib = toBibtexCitation(pataliputra, sourcesMap, "https://itihasa-iota.vercel.app");
    expect(bib).toContain("@misc{itihasa_pataliputra");
    expect(bib).toContain(pataliputra.permanentId);

    const csl = toCslJsonCitation(pataliputra, sourcesMap, "https://itihasa-iota.vercel.app");
    expect(csl.id).toBe(pataliputra.permanentId);
    expect(csl.URL).toContain("/encyclopedia/pataliputra");

    const mediaReg = buildMediaRegistry(SEED_ENTITIES, { onlyPhotographs: true });
    expect(mediaReg.photographsCount).toBeGreaterThan(250);

    const coverage = computeCoverageMatrix(SEED_ENTITIES, VERIFIED_SOURCES, HISTORICAL_TERRITORIES, []);
    expect(coverage.totals.entities).toBeGreaterThanOrEqual(350);

    expect(stepAtlasYearSkippingZero(-1, 1)).toBe(1);
    expect(stepAtlasYearSkippingZero(1, -1)).toBe(-1);
    expect(haversineKm(25.6, 85.1, 25.6, 85.1)).toBe(0);

    const delta = computePeriodDelta(-256, 1600, HISTORICAL_TERRITORIES, SEED_ENTITIES.filter((e) => e.placeDetails));
    expect(delta.territoriesGained.some((t) => t.id === "terr-mughal")).toBe(true);
    expect(delta.territoriesEnded.some((t) => t.id === "terr-maurya")).toBe(true);
  });
});
