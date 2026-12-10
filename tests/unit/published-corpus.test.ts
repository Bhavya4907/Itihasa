import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { HISTORICAL_TERRITORIES, SEED_ENTITIES, VERIFIED_SOURCES } from "@/data/seed";
import { getAllEntities } from "@/lib/data/repository";

describe("curated release", () => {
  it("serves only published records, including when a caller asks for drafts", async () => {
    const expected = SEED_ENTITIES.filter((entry) => entry.verificationStatus === "published");
    expect(await getAllEntities({ includeDrafts: true })).toEqual(expected);
  });

  it("gives every published entry a unique permanent ID, resolvable sources, and valid dates", () => {
    const entries = SEED_ENTITIES.filter((entry) => entry.verificationStatus === "published");
    const sources = new Set(VERIFIED_SOURCES.map((source) => source.id));
    expect(new Set(entries.map((entry) => entry.permanentId.toLowerCase())).size).toBe(entries.length);
    expect(new Set(entries.map((entry) => entry.slug)).size).toBe(entries.length);

    for (const entry of entries) {
      expect(entry.date.startYear).not.toBe(0);
      expect(entry.date.endYear).not.toBe(0);
      expect(entry.citations.length, entry.slug).toBeGreaterThan(0);

      for (const citation of [...entry.citations, ...entry.claims.flatMap((claim) => claim.citations)]) {
        expect(sources.has(citation.sourceId), entry.slug + " / " + citation.sourceId).toBe(true);
      }

      if (entry.sourceCheck) {
        expect(sources.has(entry.sourceCheck.sourceId), entry.slug + " sourceCheck").toBe(true);
      }

      if (entry.independentReview) {
        expect(entry.independentReview.reportUrl.length).toBeGreaterThan(0);
      }

      for (const med of entry.media) {
        if (med.assetUrl.startsWith("/")) {
          const diskPath = path.resolve("public", med.assetUrl.replace(/^\/+/, ""));
          expect(fs.existsSync(diskPath), `${entry.slug} missing media asset ${med.assetUrl}`).toBe(true);
        }
      }

      if (entry.placeDetails) {
        expect(entry.placeDetails.latitude).toBeGreaterThanOrEqual(-90);
        expect(entry.placeDetails.latitude).toBeLessThanOrEqual(90);
        expect(entry.placeDetails.longitude).toBeGreaterThanOrEqual(-180);
        expect(entry.placeDetails.longitude).toBeLessThanOrEqual(180);
      }
    }

    for (const territory of HISTORICAL_TERRITORIES) {
      expect(sources.has(territory.sourceId), territory.id).toBe(true);
      expect(territory.startYear).not.toBe(0);
      expect(territory.endYear).not.toBe(0);
    }
  });
});
