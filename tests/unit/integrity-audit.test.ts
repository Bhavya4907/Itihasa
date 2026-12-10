import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  COLLECTIONS,
  EDITORIAL_ARTICLES,
  EDUCATION_MODULES,
  EXHIBITIONS,
  GEOGRAPHIC_ROUTES,
  GLOBAL_COMPARISON_EVENTS,
  HISTORICAL_TERRITORIES,
  KNOWLEDGE_GRAPH_RELATIONSHIPS,
  SEED_ENTITIES,
  VERIFIED_SOURCES,
} from "@/data/seed";
import { getRelatedEntities } from "@/lib/relations";
import { searchEntities } from "@/lib/search";
import type { EntityKind } from "@/types/historical";

const ALL_ENTITY_KINDS: EntityKind[] = [
  "civilization",
  "empire",
  "kingdom",
  "polity",
  "dynasty",
  "person",
  "place",
  "settlement",
  "archaeological_site",
  "event",
  "battle_treaty",
  "period",
  "religion",
  "philosophical_school",
  "language",
  "literary_work",
  "scientific_discovery",
  "technology",
  "cultural_tradition",
  "community",
  "institution",
  "object",
  "document",
  "inscription",
  "manuscript",
  "cultural_topic",
];

describe("ITIHASA Edition 0.4 Integrity Audit", () => {
  const entitySlugs = new Set(SEED_ENTITIES.map((e) => e.slug));
  const sourceIds = new Set(VERIFIED_SOURCES.map((s) => s.id));

  it("contains zero duplicate entity permanent IDs, slugs, sources, or graph edge IDs", () => {
    expect(new Set(SEED_ENTITIES.map((e) => e.permanentId.toLowerCase())).size).toBe(
      SEED_ENTITIES.length
    );
    expect(new Set(SEED_ENTITIES.map((e) => e.slug.toLowerCase())).size).toBe(SEED_ENTITIES.length);
    expect(new Set(VERIFIED_SOURCES.map((s) => s.id)).size).toBe(VERIFIED_SOURCES.length);
    expect(new Set(HISTORICAL_TERRITORIES.map((t) => t.id)).size).toBe(
      HISTORICAL_TERRITORIES.length
    );
    expect(new Set(KNOWLEDGE_GRAPH_RELATIONSHIPS.map((r) => r.id)).size).toBe(
      KNOWLEDGE_GRAPH_RELATIONSHIPS.length
    );
  });

  it("covers all 26 core entity types without empty categories", () => {
    const present = new Set(SEED_ENTITIES.map((e) => e.entityType));
    for (const kind of ALL_ENTITY_KINDS) {
      expect(present.has(kind), `Missing entity type: ${kind}`).toBe(true);
    }
  });

  it("resolves every internal cross-reference across knowledge graph, collections, stories, exhibitions, and embedded slugs", () => {
    for (const rel of KNOWLEDGE_GRAPH_RELATIONSHIPS) {
      expect(entitySlugs.has(rel.sourceSlug), `Missing rel sourceSlug: ${rel.sourceSlug}`).toBe(true);
      expect(entitySlugs.has(rel.targetSlug), `Missing rel targetSlug: ${rel.targetSlug}`).toBe(true);
      expect(rel.citations.length, `Rel ${rel.id} missing citation`).toBeGreaterThan(0);
      for (const cit of rel.citations) {
        expect(sourceIds.has(cit.sourceId), `Rel ${rel.id} missing source ${cit.sourceId}`).toBe(true);
      }
    }

    for (const col of COLLECTIONS) {
      for (const slug of col.entitySlugs) {
        expect(entitySlugs.has(slug), `Collection ${col.slug} broken slug ${slug}`).toBe(true);
      }
    }

    for (const mod of EDUCATION_MODULES) {
      for (const slug of mod.entitySlugs) {
        expect(entitySlugs.has(slug), `Module ${mod.slug} broken slug ${slug}`).toBe(true);
      }
      if (mod.sourceExercise.documentSlug) {
        expect(entitySlugs.has(mod.sourceExercise.documentSlug)).toBe(true);
      }
    }

    for (const art of EDITORIAL_ARTICLES) {
      for (const slug of art.linkedEntitySlugs) {
        expect(entitySlugs.has(slug), `Article ${art.slug} broken slug ${slug}`).toBe(true);
      }
      for (const sec of art.sections) {
        for (const s of sec.linkedSlugs ?? []) {
          expect(entitySlugs.has(s), `Article ${art.slug} sec ${sec.id} broken slug ${s}`).toBe(true);
        }
      }
    }

    for (const ex of EXHIBITIONS) {
      for (const slug of ex.objectSlugs) {
        expect(entitySlugs.has(slug), `Exhibition ${ex.slug} broken objectSlug ${slug}`).toBe(true);
      }
      for (const ch of ex.chapters) {
        expect(entitySlugs.has(ch.objectSlug), `Exhibition chapter broken ${ch.objectSlug}`).toBe(true);
        if (ch.placeSlug) {
          expect(entitySlugs.has(ch.placeSlug), `Exhibition chapter place ${ch.placeSlug}`).toBe(true);
        }
      }
    }

    for (const glob of GLOBAL_COMPARISON_EVENTS) {
      if (glob.subcontinentLink) {
        expect(entitySlugs.has(glob.subcontinentLink), `Global comparison ${glob.id}`).toBe(true);
      }
    }

    for (const e of SEED_ENTITIES) {
      const embedded = [
        e.objectDetails?.originPlaceSlug,
        e.objectDetails?.discoveryPlaceSlug,
        e.documentDetails?.findspotPlaceSlug,
        e.personDetails?.dynastySlug,
        e.personDetails?.birthPlaceSlug,
        e.personDetails?.deathPlaceSlug,
        e.personDetails?.predecessorSlug,
        e.personDetails?.successorSlug,
      ].filter((s): s is string => Boolean(s));

      for (const slug of embedded) {
        expect(entitySlugs.has(slug), `Entity ${e.slug} broken embedded slug ${slug}`).toBe(true);
      }
    }
  });

  it("enforces complete image attribution, valid local files, and no placeholder URLs", () => {
    for (const src of VERIFIED_SOURCES) {
      if (src.uri) {
        expect(src.uri.includes("itihasa.local"), src.id).toBe(false);
      }
    }

    for (const e of SEED_ENTITIES) {
      if (e.placeDetails?.coordinateSource) {
        expect(e.placeDetails.coordinateSource.url.includes("itihasa.local"), e.slug).toBe(false);
      }

      for (const med of e.media) {
        expect(med.title.trim().length, `${e.slug} media title`).toBeGreaterThan(0);
        expect(med.rightsHolder.trim().length, `${e.slug} media rightsHolder`).toBeGreaterThan(0);
        expect(med.license.trim().length, `${e.slug} media license`).toBeGreaterThan(0);
        expect(med.attributionText.trim().length, `${e.slug} media attribution`).toBeGreaterThan(0);
        expect(med.altText.trim().length, `${e.slug} media altText`).toBeGreaterThan(0);

        if (med.assetUrl.startsWith("/")) {
          const onDisk = path.resolve("public", med.assetUrl.replace(/^\/+/, ""));
          expect(fs.existsSync(onDisk), `${e.slug} missing asset ${med.assetUrl}`).toBe(true);
        }
      }
    }
  });

  it("validates chronological bounds (no Year 0, start <= end) and PostGIS polygon geometry", () => {
    for (const e of SEED_ENTITIES) {
      expect(e.date.startYear).not.toBe(0);
      expect(e.date.endYear).not.toBe(0);
      if (e.date.startYear !== null && e.date.endYear !== null) {
        expect(e.date.startYear, e.slug).toBeLessThanOrEqual(e.date.endYear);
      }
    }

    for (const t of HISTORICAL_TERRITORIES) {
      expect(entitySlugs.has(t.politySlug), `Territory ${t.id} polity ${t.politySlug}`).toBe(true);
      expect(t.startYear).toBeLessThanOrEqual(t.endYear);
      for (const ring of t.coordinates) {
        expect(ring.length, `Territory ${t.id} ring`).toBeGreaterThanOrEqual(4);
        const first = ring[0];
        const last = ring[ring.length - 1];
        expect(first[0], `${t.id} ring unclosed lon`).toBe(last[0]);
        expect(first[1], `${t.id} ring unclosed lat`).toBe(last[1]);
        for (const [lon, lat] of ring) {
          expect(lon).toBeGreaterThanOrEqual(-180);
          expect(lon).toBeLessThanOrEqual(180);
          expect(lat).toBeGreaterThanOrEqual(-90);
          expect(lat).toBeLessThanOrEqual(90);
        }
      }
    }

    for (const route of GEOGRAPHIC_ROUTES) {
      expect(route.coordinates.length).toBeGreaterThanOrEqual(2);
      expect(route.startYear).not.toBe(0);
      expect(route.endYear).not.toBe(0);
    }
  });

  it("supports media-only search filters and contextual entity recommendations", () => {
    const mediaHits = searchEntities(SEED_ENTITIES, { hasMedia: true });
    expect(mediaHits.length).toBeGreaterThan(200);
    expect(mediaHits.every((h) => h.entity.media.length > 0)).toBe(true);

    const chola = SEED_ENTITIES.find((e) => e.slug === "chola-dynasty");
    expect(chola).toBeDefined();
    const recs = getRelatedEntities(chola!, SEED_ENTITIES, KNOWLEDGE_GRAPH_RELATIONSHIPS, 6);
    expect(recs.length).toBe(6);
    expect(recs.some((r) => r.isDirectEdge)).toBe(true);
  });
});
