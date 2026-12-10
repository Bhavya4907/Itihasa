import { createHash } from "node:crypto";
import {
  COLLECTIONS,
  EDITORIAL_ARTICLES,
  EXHIBITIONS,
  GEOGRAPHIC_ROUTES,
  HISTORICAL_TERRITORIES,
  KNOWLEDGE_GRAPH_RELATIONSHIPS,
  SEED_ENTITIES,
  VERIFIED_SOURCES,
} from "../src/data/seed";

function deterministicUuid(namespace: string, key: string): string {
  const hash = createHash("sha256").update(`${namespace}:${key}`).digest();
  // Format as RFC-4122 version 4/5-compatible UUID layout
  hash[6] = (hash[6] & 0x0f) | 0x50;
  hash[8] = (hash[8] & 0x3f) | 0x80;
  const hex = hash.toString("hex").slice(0, 32);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

function sqlStr(val: string | undefined | null): string {
  if (val === undefined || val === null) return "NULL";
  return `'${val.replaceAll("'", "''")}'`;
}

function sqlArr(arr: string[]): string {
  if (arr.length === 0) return "'{}'";
  return `ARRAY[${arr.map((a) => sqlStr(a)).join(", ")}]`;
}

function sqlUuidArr(ids: string[]): string {
  if (ids.length === 0) return "'{}'::uuid[]";
  return `ARRAY[${ids.map((id) => `'${id}'::uuid`).join(", ")}]`;
}

const sourceUuidById = new Map(
  VERIFIED_SOURCES.map((s) => [s.id, deterministicUuid("source", s.id)])
);
const entityUuidBySlug = new Map(
  SEED_ENTITIES.map((e) => [e.slug, deterministicUuid("entity", e.slug)])
);

console.log("-- ITIHASA Deterministic Transactional PostgreSQL + PostGIS Seed Export");
console.log("-- Apply after running supabase/migrations/0001..0004\n");
console.log("BEGIN;\n");

// 1. Sources
for (const src of VERIFIED_SOURCES) {
  const srcUuid = sourceUuidById.get(src.id)!;
  console.log(
    `INSERT INTO sources (id, source_kind, title, publication_year, repository, uri, license, citation_formatted) VALUES ('${srcUuid}'::uuid, ${sqlStr(
      src.sourceKind
    )}, ${sqlStr(src.title)}, ${src.publicationYear ?? "NULL"}, ${sqlStr(
      src.repository
    )}, ${sqlStr(src.uri)}, ${sqlStr(src.license)}, ${sqlStr(
      src.citationFormatted
    )}) ON CONFLICT (id) DO NOTHING;`
  );
}

console.log("");

// 2. Core Entities, Names, Media Assets & Specialized Tables
for (const e of SEED_ENTITIES) {
  const entityUuid = entityUuidBySlug.get(e.slug)!;
  const externalJson = JSON.stringify(e.externalIds ?? {});
  const overviewMd = e.overview.length > 0 ? e.overview.join("\n\n") : null;
  const bgMd = e.historicalBackground.length > 0 ? e.historicalBackground.join("\n\n") : null;
  const uncertainty = e.uncertaintyNotes.length > 0 ? e.uncertaintyNotes.join("\n") : null;

  console.log(
    `INSERT INTO entities (id, permanent_id, entity_type, slug, canonical_name, native_name, native_script, summary, overview_markdown, historical_background_markdown, uncertainty_notes, start_year, end_year, date_precision, date_certainty, display_date, region_tags, era_tags, topic_tags, verification_status, completeness_score, external_ids) VALUES ('${entityUuid}'::uuid, ${sqlStr(
      e.permanentId
    )}, ${sqlStr(e.entityType)}::entity_kind, ${sqlStr(e.slug)}, ${sqlStr(
      e.canonicalName
    )}, ${sqlStr(e.nativeName)}, ${sqlStr(e.nativeScript)}, ${sqlStr(
      e.summary
    )}, ${sqlStr(overviewMd)}, ${sqlStr(bgMd)}, ${sqlStr(uncertainty)}, ${
      e.date.startYear ?? "NULL"
    }, ${e.date.endYear ?? "NULL"}, ${sqlStr(e.date.precision)}::date_precision, ${sqlStr(
      e.date.certainty
    )}::epistemic_certainty, ${sqlStr(e.date.displayLabel)}, ${sqlArr(e.regions)}, ${sqlArr([
      e.eraKey,
    ])}, ${sqlArr(e.topics)}, ${sqlStr(e.verificationStatus)}::verification_stage, ${
      e.completenessScore
    }, ${sqlStr(externalJson)}::jsonb) ON CONFLICT (slug) DO NOTHING;`
  );

  for (const alt of e.alternateNames) {
    const nameUuid = deterministicUuid("entity_name", `${e.slug}:${alt.name}:${alt.nameType}`);
    console.log(
      `INSERT INTO entity_names (id, entity_id, name, transliteration, script, language_code, name_type) VALUES ('${nameUuid}'::uuid, '${entityUuid}'::uuid, ${sqlStr(
        alt.name
      )}, ${sqlStr(alt.transliteration)}, ${sqlStr(alt.script)}, ${sqlStr(
        alt.languageCode
      )}, ${sqlStr(alt.nameType)}) ON CONFLICT (id) DO NOTHING;`
    );
  }

  let primaryMediaUuid: string | null = null;
  for (let i = 0; i < e.media.length; i += 1) {
    const med = e.media[i];
    const mediaUuid = deterministicUuid("media", `${e.slug}:${med.id}`);
    if (i === 0) primaryMediaUuid = mediaUuid;
    const captureYr = med.captureYear ? Number.parseInt(med.captureYear, 10) : null;
    console.log(
      `INSERT INTO media_assets (id, title, asset_url, iiif_service_url, width, height, media_kind, creator, capture_year, rights_holder, license, attribution_text, source_url, alt_text) VALUES ('${mediaUuid}'::uuid, ${sqlStr(
        med.title
      )}, ${sqlStr(med.assetUrl)}, ${sqlStr(med.iiifServiceUrl)}, ${med.width ?? "NULL"}, ${
        med.height ?? "NULL"
      }, ${sqlStr(med.mediaKind)}, ${sqlStr(med.creator)}, ${
        captureYr && !Number.isNaN(captureYr) && captureYr !== 0 ? captureYr : "NULL"
      }, ${sqlStr(med.rightsHolder)}, ${sqlStr(med.license)}, ${sqlStr(
        med.attributionText
      )}, ${sqlStr(med.sourceUrl)}, ${sqlStr(med.altText)}) ON CONFLICT (id) DO NOTHING;`
    );
  }

  if (e.placeDetails) {
    const p = e.placeDetails;
    console.log(
      `INSERT INTO places (entity_id, place_type, historical_names, modern_country, modern_admin_area, coordinates, latitude, longitude, elevation_m, founding_history, architecture_notes, archaeological_findings, conservation_status, unesco_status) VALUES ('${entityUuid}'::uuid, ${sqlStr(
        p.placeType
      )}, ${sqlArr(p.historicalNames)}, ${sqlStr(p.modernCountry)}, ${sqlStr(
        p.modernAdminArea
      )}, ST_SetSRID(ST_MakePoint(${p.longitude}, ${p.latitude}), 4326), ${p.latitude}, ${
        p.longitude
      }, NULL, ${sqlStr(p.foundingHistory)}, ${sqlStr(
        p.architectureNotes
      )}, ${sqlStr(p.archaeologicalFindings)}, ${sqlStr(p.conservationStatus)}, ${sqlStr(
        p.unescoStatus
      )}) ON CONFLICT (entity_id) DO NOTHING;`
    );
  }

  if (e.personDetails) {
    const per = e.personDetails;
    const dynId = per.dynastySlug ? entityUuidBySlug.get(per.dynastySlug) ?? null : null;
    console.log(
      `INSERT INTO people (entity_id, roles, gender, dynasty_id, major_works, contributions_summary) VALUES ('${entityUuid}'::uuid, ${sqlArr(
        per.roles
      )}, ${sqlStr(per.gender)}, ${dynId ? `'${dynId}'::uuid` : "NULL"}, ${sqlArr(
        per.majorWorks ?? []
      )}, ${sqlStr(per.contributionsSummary)}) ON CONFLICT (entity_id) DO NOTHING;`
    );
  }

  if (e.objectDetails) {
    const obj = e.objectDetails;
    const originId = obj.originPlaceSlug ? entityUuidBySlug.get(obj.originPlaceSlug) ?? null : null;
    const discId = obj.discoveryPlaceSlug
      ? entityUuidBySlug.get(obj.discoveryPlaceSlug) ?? null
      : null;
    console.log(
      `INSERT INTO objects (entity_id, object_type, materials, dimensions, origin_place_id, discovery_place_id, current_repository, accession_number, primary_media_id, iiif_manifest_url, provenance_notes, is_object_of_the_day) VALUES ('${entityUuid}'::uuid, ${sqlStr(
        obj.objectType
      )}, ${sqlArr(obj.materials)}, ${sqlStr(obj.dimensions)}, ${
        originId ? `'${originId}'::uuid` : "NULL"
      }, ${discId ? `'${discId}'::uuid` : "NULL"}, ${sqlStr(obj.currentRepository)}, ${sqlStr(
        obj.accessionNumber
      )}, ${primaryMediaUuid ? `'${primaryMediaUuid}'::uuid` : "NULL"}, ${sqlStr(
        obj.iiifManifestPath
      )}, ${sqlStr(obj.provenanceNotes)}, ${
        obj.isObjectOfTheDay ? "TRUE" : "FALSE"
      }) ON CONFLICT (entity_id) DO NOTHING;`
    );
  }

  if (e.documentDetails) {
    const doc = e.documentDetails;
    console.log(
      `INSERT INTO documents (entity_id, document_type, repository_name, collection_ref, license, facsimile_media_id, original_text, transliteration, translation, historical_commentary) VALUES ('${entityUuid}'::uuid, ${sqlStr(
        doc.documentType
      )}, ${sqlStr(doc.repositoryName)}, ${sqlStr(doc.collectionRef)}, ${sqlStr(doc.license)}, ${
        primaryMediaUuid ? `'${primaryMediaUuid}'::uuid` : "NULL"
      }, ${sqlStr(doc.originalText)}, ${sqlStr(doc.transliteration)}, ${sqlStr(
        doc.translation
      )}, ${sqlStr(doc.historicalCommentary)}) ON CONFLICT (entity_id) DO NOTHING;`
    );
  }

  for (const claim of e.claims) {
    const claimUuid = deterministicUuid("claim", `${e.slug}:${claim.id}`);
    console.log(
      `INSERT INTO historical_claims (id, entity_id, claim_text, claim_category, certainty, consensus_level, counter_interpretation) VALUES ('${claimUuid}'::uuid, '${entityUuid}'::uuid, ${sqlStr(
        claim.claimText
      )}, ${sqlStr(claim.category)}, ${sqlStr(claim.certainty)}::epistemic_certainty, ${sqlStr(
        claim.consensusLevel
      )}, ${sqlStr(claim.counterInterpretation)}) ON CONFLICT (id) DO NOTHING;`
    );
    for (let idx = 0; idx < claim.citations.length; idx += 1) {
      const cit = claim.citations[idx];
      const srcUuid = sourceUuidById.get(cit.sourceId);
      if (!srcUuid) continue;
      const citUuid = deterministicUuid("citation", `${claimUuid}:${cit.sourceId}:${idx}`);
      console.log(
        `INSERT INTO citations (id, source_id, target_type, target_id, page_reference, quote_excerpt, url) VALUES ('${citUuid}'::uuid, '${srcUuid}'::uuid, 'claim', '${claimUuid}'::uuid, ${sqlStr(
          cit.pageReference
        )}, ${sqlStr(cit.quoteExcerpt)}, ${sqlStr(cit.url)}) ON CONFLICT (id) DO NOTHING;`
      );
    }
  }
}

console.log("");

// 3. Knowledge Graph Relationships
for (const rel of KNOWLEDGE_GRAPH_RELATIONSHIPS) {
  const srcEntityUuid = entityUuidBySlug.get(rel.sourceSlug);
  const dstEntityUuid = entityUuidBySlug.get(rel.targetSlug);
  if (!srcEntityUuid || !dstEntityUuid) continue;
  const relUuid = deterministicUuid("relationship", rel.id);
  const citUuids = rel.citations
    .map((c) => sourceUuidById.get(c.sourceId))
    .filter((id): id is string => Boolean(id));
  console.log(
    `INSERT INTO relationships (id, source_entity_id, target_entity_id, relationship_type, certainty, citation_ids, notes) VALUES ('${relUuid}'::uuid, '${srcEntityUuid}'::uuid, '${dstEntityUuid}'::uuid, ${sqlStr(
      rel.relationshipType
    )}, ${sqlStr(rel.certainty)}::epistemic_certainty, ${sqlUuidArr(citUuids)}, ${sqlStr(
      rel.notes
    )}) ON CONFLICT (id) DO NOTHING;`
  );
}

console.log("");

// 4. PostGIS Territories & Geographic Routes
for (const terr of HISTORICAL_TERRITORIES) {
  const polityUuid = entityUuidBySlug.get(terr.politySlug);
  if (!polityUuid) continue;
  const terrUuid = deterministicUuid("territory", terr.id);
  const srcUuid = sourceUuidById.get(terr.sourceId) ?? null;
  const geoJsonStr = JSON.stringify({ type: "Polygon", coordinates: terr.coordinates });
  console.log(
    `INSERT INTO territories (id, polity_entity_id, label, start_year, end_year, certainty, geom, geojson, source_id, note) VALUES ('${terrUuid}'::uuid, '${polityUuid}'::uuid, ${sqlStr(
      terr.name
    )}, ${terr.startYear}, ${terr.endYear}, ${sqlStr(
      terr.certainty
    )}::epistemic_certainty, ST_SetSRID(ST_GeomFromGeoJSON(${sqlStr(geoJsonStr)}), 4326), ${sqlStr(
      geoJsonStr
    )}::jsonb, ${srcUuid ? `'${srcUuid}'::uuid` : "NULL"}, ${sqlStr(
      terr.note
    )}) ON CONFLICT (id) DO NOTHING;`
  );
}

for (const route of GEOGRAPHIC_ROUTES) {
  const routeUuid = deterministicUuid("geo_feature", route.id);
  const geoJsonStr = JSON.stringify({ type: "LineString", coordinates: route.coordinates });
  console.log(
    `INSERT INTO geographic_features (id, name, feature_type, start_year, end_year, certainty, geom, geojson, description) VALUES ('${routeUuid}'::uuid, ${sqlStr(
      route.name
    )}, ${sqlStr(route.featureType)}, ${route.startYear ?? "NULL"}, ${
      route.endYear ?? "NULL"
    }, ${sqlStr(route.certainty)}::epistemic_certainty, ST_SetSRID(ST_GeomFromGeoJSON(${sqlStr(
      geoJsonStr
    )}), 4326), ${sqlStr(geoJsonStr)}::jsonb, ${sqlStr(
      route.description
    )}) ON CONFLICT (id) DO NOTHING;`
  );
}

console.log("");

// 5. Collections, Articles & Exhibitions
for (const col of COLLECTIONS) {
  const colUuid = deterministicUuid("collection", col.slug);
  const entityIds = col.entitySlugs
    .map((s) => entityUuidBySlug.get(s))
    .filter((id): id is string => Boolean(id));
  console.log(
    `INSERT INTO collections (id, slug, title, description, collection_type, visibility, entity_ids) VALUES ('${colUuid}'::uuid, ${sqlStr(
      col.slug
    )}, ${sqlStr(col.title)}, ${sqlStr(col.description)}, ${sqlStr(
      col.collectionType
    )}, 'public', ${sqlUuidArr(entityIds)}) ON CONFLICT (slug) DO NOTHING;`
  );
}

for (const art of EDITORIAL_ARTICLES) {
  const artUuid = deterministicUuid("article", art.slug);
  const entityIds = art.linkedEntitySlugs
    .map((s) => entityUuidBySlug.get(s))
    .filter((id): id is string => Boolean(id));
  const sectionsStr = JSON.stringify(art.sections);
  console.log(
    `INSERT INTO articles (id, slug, article_type, title, subtitle, standfirst, sections_json, linked_entity_ids, status, published_at) VALUES ('${artUuid}'::uuid, ${sqlStr(
      art.slug
    )}, ${sqlStr(art.articleType)}, ${sqlStr(art.title)}, ${sqlStr(art.subtitle)}, ${sqlStr(
      art.standfirst
    )}, ${sqlStr(sectionsStr)}::jsonb, ${sqlUuidArr(entityIds)}, 'published'::verification_stage, ${sqlStr(
      art.publishedAt
    )}::timestamptz) ON CONFLICT (slug) DO NOTHING;`
  );
}

for (const ex of EXHIBITIONS) {
  const exUuid = deterministicUuid("exhibition", ex.slug);
  const objectIds = ex.objectSlugs
    .map((s) => entityUuidBySlug.get(s))
    .filter((id): id is string => Boolean(id));
  const chaptersStr = JSON.stringify(ex.chapters);
  console.log(
    `INSERT INTO exhibitions (id, slug, title, curator_note, chapters_json, featured_object_ids, status) VALUES ('${exUuid}'::uuid, ${sqlStr(
      ex.slug
    )}, ${sqlStr(ex.title)}, ${sqlStr(ex.curatorNote)}, ${sqlStr(
      chaptersStr
    )}::jsonb, ${sqlUuidArr(objectIds)}, 'published'::verification_stage) ON CONFLICT (slug) DO NOTHING;`
  );
}

console.log("\nCOMMIT;");
