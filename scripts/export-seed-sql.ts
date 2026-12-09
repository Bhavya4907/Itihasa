import { SEED_ENTITIES } from "../src/data/seed";
import { VERIFIED_SOURCES } from "../src/data/seed/sources";

function sqlStr(val: string | undefined | null): string {
  if (val === undefined || val === null) return "NULL";
  return `'${val.replaceAll("'", "''")}'`;
}

function sqlArr(arr: string[]): string {
  if (arr.length === 0) return "'{}'";
  return `ARRAY[${arr.map((a) => sqlStr(a)).join(", ")}]`;
}

console.log("-- ITIHASA Deterministic Seed SQL Export");
console.log("-- Run after applying supabase/migrations/0001_initial_schema.sql and 0002_rls_and_indexes.sql\n");

for (const src of VERIFIED_SOURCES) {
  console.log(
    `INSERT INTO sources (source_kind, title, publication_year, repository, license, citation_formatted) VALUES (${sqlStr(
      src.sourceKind
    )}, ${sqlStr(src.title)}, ${src.publicationYear ?? "NULL"}, ${sqlStr(
      src.repository
    )}, ${sqlStr(src.license)}, ${sqlStr(src.citationFormatted)}) ON CONFLICT DO NOTHING;`
  );
}

console.log("");

for (const e of SEED_ENTITIES) {
  console.log(
    `INSERT INTO entities (permanent_id, entity_type, slug, canonical_name, native_name, native_script, summary, start_year, end_year, date_precision, date_certainty, display_date, region_tags, era_tags, topic_tags, verification_status, completeness_score) VALUES (${sqlStr(
      e.permanentId
    )}, ${sqlStr(e.entityType)}::entity_kind, ${sqlStr(e.slug)}, ${sqlStr(
      e.canonicalName
    )}, ${sqlStr(e.nativeName)}, ${sqlStr(e.nativeScript)}, ${sqlStr(
      e.summary
    )}, ${e.date.startYear ?? "NULL"}, ${e.date.endYear ?? "NULL"}, ${sqlStr(
      e.date.precision
    )}::date_precision, ${sqlStr(e.date.certainty)}::epistemic_certainty, ${sqlStr(
      e.date.displayLabel
    )}, ${sqlArr(e.regions)}, ${sqlArr([e.eraKey])}, ${sqlArr(e.topics)}, ${sqlStr(
      e.verificationStatus
    )}::verification_stage, ${e.completenessScore}) ON CONFLICT (slug) DO NOTHING;`
  );
}
