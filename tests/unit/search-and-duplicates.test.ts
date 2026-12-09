import { describe, expect, it } from "vitest";
import { SEED_ENTITIES } from "@/data/seed";
import { auditRecordCompleteness, detectDuplicateEntities } from "@/lib/admin/duplicates";
import { groupSearchHits, levenshteinDistance, searchEntities } from "@/lib/search";

describe("Universal Search, Typo Tolerance & Duplicate Audit", () => {
  it("computes Levenshtein distance accurately", () => {
    expect(levenshteinDistance("Ashoka", "Asoka")).toBe(1);
    expect(levenshteinDistance("Pataliputra", "Pataliputra")).toBe(0);
  });

  it("matches historical aliases, colonial variants, and fuzzy misspellings", () => {
    const aliasHits = searchEntities(SEED_ENTITIES, { q: "Palibothra" });
    expect(aliasHits.some((h) => h.entity.slug === "pataliputra")).toBe(true);

    const fuzzyHits = searchEntities(SEED_ENTITIES, { q: "Dholavria" });
    expect(fuzzyHits.some((h) => h.entity.slug === "dholavira")).toBe(true);
  });

  it("filters accurately by BCE year and entity type", () => {
    const yearHits = searchEntities(SEED_ENTITIES, {
      year: -256,
      entityType: "empire",
    });
    expect(yearHits.some((h) => h.entity.slug === "mauryan-empire")).toBe(true);
    expect(yearHits.some((h) => h.entity.slug === "mughal-empire")).toBe(false);
  });

  it("groups search hits cleanly by entity type", () => {
    const hits = searchEntities(SEED_ENTITIES, { q: "Chola" });
    const grouped = groupSearchHits(hits);
    expect(Object.keys(grouped).length).toBeGreaterThan(0);
  });

  it("detects duplicate candidates and computes completeness scores", () => {
    const augmented = [
      ...SEED_ENTITIES,
      {
        ...SEED_ENTITIES[0],
        permanentId: "ITH-DUP-TEST",
        slug: "bhimbetka-dup",
        canonicalName: "Bhimbetka Rock Shelter",
      },
    ];
    const dups = detectDuplicateEntities(augmented);
    expect(dups.some((d) => d.entityB.slug === "bhimbetka-dup")).toBe(true);

    const audit = auditRecordCompleteness(SEED_ENTITIES);
    expect(audit.length).toBe(SEED_ENTITIES.length);
    expect(audit[0].score).toBeGreaterThanOrEqual(0);
    expect(audit[0].score).toBeLessThanOrEqual(100);
  });
});
