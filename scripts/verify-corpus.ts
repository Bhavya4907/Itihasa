import fs from "node:fs";
import path from "node:path";
import {
  SEED_ENTITIES,
  VERIFIED_SOURCES,
  HISTORICAL_TERRITORIES,
  KNOWLEDGE_GRAPH_RELATIONSHIPS,
} from "../src/data/seed/index";

const errors: string[] = [];
const sourceIds = new Set(VERIFIED_SOURCES.map((s) => s.id));
const permanentIds = new Set<string>();
const slugs = new Set<string>();

for (const entity of SEED_ENTITIES) {
  if (permanentIds.has(entity.permanentId.toLowerCase())) {
    errors.push(`Duplicate permanentId: ${entity.permanentId}`);
  }
  permanentIds.add(entity.permanentId.toLowerCase());

  if (slugs.has(entity.slug)) {
    errors.push(`Duplicate slug: ${entity.slug}`);
  }
  slugs.add(entity.slug);

  if (entity.date.startYear === 0 || entity.date.endYear === 0) {
    errors.push(`Prohibited Year 0 found on entity: ${entity.slug}`);
  }

  if (entity.verificationStatus === "published" && entity.citations.length === 0) {
    errors.push(`Published entity lacks top-level citation: ${entity.slug}`);
  }

  for (const cit of [...entity.citations, ...entity.claims.flatMap((c) => c.citations)]) {
    if (!sourceIds.has(cit.sourceId)) {
      errors.push(`Missing sourceId '${cit.sourceId}' referenced by '${entity.slug}'`);
    }
  }

  for (const med of entity.media) {
    if (med.assetUrl.startsWith("/")) {
      const diskPath = path.resolve("public", med.assetUrl.replace(/^\/+/, ""));
      if (!fs.existsSync(diskPath)) {
        errors.push(`Missing local media asset '${med.assetUrl}' on entity '${entity.slug}'`);
      }
    }
    if (!med.license || !med.attributionText) {
      errors.push(`Media asset '${med.id}' on '${entity.slug}' is missing license or attributionText`);
    }
  }

  if (entity.placeDetails) {
    const { latitude, longitude } = entity.placeDetails;
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      errors.push(`Invalid coordinates on '${entity.slug}': ${latitude}, ${longitude}`);
    }
  }
}

for (const territory of HISTORICAL_TERRITORIES) {
  if (!sourceIds.has(territory.sourceId)) {
    errors.push(`Territory '${territory.id}' references missing sourceId '${territory.sourceId}'`);
  }
  if (territory.startYear === 0 || territory.endYear === 0) {
    errors.push(`Territory '${territory.id}' uses prohibited Year 0`);
  }
}

for (const edge of KNOWLEDGE_GRAPH_RELATIONSHIPS) {
  if (!slugs.has(edge.sourceSlug)) {
    errors.push(`Relationship '${edge.id}' sourceSlug not found: ${edge.sourceSlug}`);
  }
  if (!slugs.has(edge.targetSlug)) {
    errors.push(`Relationship '${edge.id}' targetSlug not found: ${edge.targetSlug}`);
  }
  for (const cit of edge.citations) {
    if (!sourceIds.has(cit.sourceId)) {
      errors.push(`Relationship '${edge.id}' references missing sourceId '${cit.sourceId}'`);
    }
  }
}

if (errors.length > 0) {
  console.error(`CORPUS VERIFICATION FAILED (${errors.length} issues):`);
  for (const err of errors) console.error(" - " + err);
  process.exit(1);
}

console.log(
  `Corpus verified cleanly: ${SEED_ENTITIES.length} entities, ${VERIFIED_SOURCES.length} sources, ${HISTORICAL_TERRITORIES.length} territories, ${KNOWLEDGE_GRAPH_RELATIONSHIPS.length} knowledge-graph edges.`
);
