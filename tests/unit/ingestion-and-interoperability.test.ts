import { describe, expect, it } from "vitest";
import { SEED_ENTITIES } from "@/data/seed";
import {
  parseCsvIngestion,
  parseGeoJsonIngestion,
  parseJsonIngestion,
  parseTeiXmlIngestion,
} from "@/lib/ingestion/adapters";
import {
  toEntityJsonLd,
  toIiifPresentationManifest,
  toTeiXmlDocument,
} from "@/lib/interoperability";

describe("Data Ingestion Adapters & Linked Open Data Interoperability", () => {
  it("parses JSON ingestion and rejects invalid year zero", () => {
    const valid = parseJsonIngestion(
      JSON.stringify([
        {
          entityType: "place",
          slug: "keeladi-site",
          canonicalName: "Keeladi Site",
          summary: "Sangam-era Tamil-Brahmi urban settlement near Madurai.",
          startYear: -500,
          endYear: 200,
          displayDate: "c. 500 BCE – 200 CE",
          certainty: "well_established",
          regions: ["southern_peninsula"],
          sourceCitation: "TNSDA Excavation Report (2019)",
        },
      ])
    );
    expect(valid.accepted).toHaveLength(1);
    expect(valid.errors).toHaveLength(0);

    const invalidZero = parseJsonIngestion(
      JSON.stringify([
        {
          entityType: "place",
          slug: "bad-year-zero",
          canonicalName: "Invalid Year Zero",
          summary: "Contains prohibited year zero.",
          startYear: 0,
          endYear: 100,
          displayDate: "0 – 100 CE",
          sourceCitation: "Test",
        },
      ])
    );
    expect(invalidZero.accepted).toHaveLength(0);
    expect(invalidZero.errors).toHaveLength(1);
  });

  it("parses CSV with quoted fields cleanly", () => {
    const csv = `entity_type,slug,canonical_name,start_year,end_year,display_date,certainty,regions,source_citation,summary
place,lothal,Lothal Dockyard,-2400,-1900,c. 2400–1900 BCE,well_established,western_gujarat_rajasthan,"Rao, S. R. (1973)","Harappan tidal dock and bead-making settlement in Gujarat."`;
    const parsed = parseCsvIngestion(csv);
    expect(parsed.accepted).toHaveLength(1);
    expect(parsed.accepted[0].canonicalName).toBe("Lothal Dockyard");
  });

  it("parses GeoJSON FeatureCollections cleanly", () => {
    const geojson = JSON.stringify({
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: { type: "Point", coordinates: [78.19, 9.84] },
          properties: {
            name: "Keeladi Sector",
            startYear: -500,
            endYear: 200,
            certainty: "well_established",
            sourceCitation: "TNSDA Gazetteer",
          },
        },
      ],
    });
    const parsed = parseGeoJsonIngestion(geojson);
    expect(parsed.accepted).toHaveLength(1);
    expect(parsed.geojsonFeatures).toHaveLength(1);
  });

  it("parses and round-trips TEI-XML primary documents", () => {
    const ashokaDoc = SEED_ENTITIES.find((e) => e.slug === "ashoka-major-rock-edict-xiii")!;
    const teiXml = toTeiXmlDocument(ashokaDoc);
    expect(teiXml).toContain("<TEI xmlns=\"http://www.tei-c.org/ns/1.0\">");

    const parsedBack = parseTeiXmlIngestion(teiXml);
    expect(parsedBack.errors).toHaveLength(0);
    expect(parsedBack.teiDocument?.identifier).toBe(ashokaDoc.permanentId);
  });

  it("generates JSON-LD and IIIF Presentation v3 manifests", () => {
    const seal = SEED_ENTITIES.find((e) => e.slug === "harappan-steatite-unicorn-seal")!;
    const jsonLd = toEntityJsonLd(seal, "https://itihasa.example.org");
    expect(jsonLd.identifier).toBe("ITH-OBJ-0001");
    expect(jsonLd["@type"]).toContain("crm:E22_Human-Made_Object");

    const iiif = toIiifPresentationManifest(seal, "https://itihasa.example.org");
    expect(iiif.type).toBe("Manifest");
    expect(iiif.items[0].items[0].items[0].body.type).toBe("Image");
  });
});
