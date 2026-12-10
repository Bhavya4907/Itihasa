# Database Schema Specification — ITIHASA

The database is designed for **PostgreSQL 15+ with PostGIS** (deployed via Supabase or self-hosted PostgreSQL) and supports hundreds of thousands of interconnected historical records via a polymorphic **Common Historical Entity Model (`entities`)** paired with specialized entity tables and provenance/citation graphs.

> Concrete executable SQL migrations reside in [`supabase/migrations/`](../supabase/migrations/) (`0001_initial_schema.sql`, `0002_rls_and_indexes.sql`, `0003_discussions_and_dynamic_crud.sql`, and `0004_public_read_and_postgis_rpcs.sql`).

## 0. PostGIS Spatial RPCs & Deterministic Export

- `atlas_snapshot_geojson(target_year INTEGER)` returns time-filtered historical territory polygons via `ST_AsGeoJSON(geom)` while enforcing non-zero year validation.
- `nearby_historical_places(lat DOUBLE PRECISION, lon DOUBLE PRECISION, radius_km DOUBLE PRECISION)` queries `places.coordinates` (`GEOMETRY(Point, 4326)`) via `ST_DWithin` / `ST_Distance` and powers `/api/atlas/nearby` when `ITIHASA_DATA_MODE=supabase`.
- `npm run seed:export-sql` generates deterministic transactional SQL (`BEGIN; ... COMMIT;`) covering `sources`, `entities`, `entity_names`, `media_assets`, `places`, `people`, `objects`, `documents`, `historical_claims`, `citations`, `relationships`, `territories`, `geographic_features`, `collections`, `articles`, and `exhibitions`.

---

## 1. Chronological & Spatial Conventions

1. **Year Representation (`INTEGER`):**
   - `start_year`, `end_year` store signed integers (`year < 0` for BCE, `year > 0` for CE).
   - **Constraint:** `CHECK (start_year IS NULL OR start_year <> 0)` and `CHECK (end_year IS NULL OR end_year <> 0)` enforce the absence of a historical Year Zero.
2. **Spatial Representation (`PostGIS`):**
   - `SRID 4326` (WGS 84) for points (`GEOMETRY(Point, 4326)`) and multi-polygons/lines (`GEOMETRY(Geometry, 4326)`).
   - Spatial certainty stored explicitly (`'well_established' | 'approximate' | 'reconstructed' | 'disputed'`).

---

## 2. Core Entity & Localization Tables

| Table | Role | Key Fields |
|---|---|---|
| `entities` | Master registry of every historical record | `id`, `permanent_id` (e.g. `ITH-CIV-0001`), `entity_type`, `slug`, `canonical_name`, `summary`, `start_year`, `end_year`, `date_precision`, `date_certainty`, `display_date`, `verification_status`, `completeness_score`, `created_at`, `updated_at` |
| `entity_names` | Alternative, ancient, colonial, and vernacular spellings | `id`, `entity_id`, `name`, `script`, `language_code`, `name_type` (`primary`, `ancient`, `colonial`, `endonym`, `exonym`, `variant`), `valid_from_year`, `valid_to_year` |
| `entity_translations` | Multilingual titles, summaries, and body blocks | `id`, `entity_id`, `locale`, `title`, `summary`, `body_markdown`, `translator_note`, `status` |

---

## 3. Specialized Historical Domain Tables

| Table | Extends / References | Domain-Specific Attributes |
|---|---|---|
| `civilizations` | `entities(id)` | `core_regions`, `archaeological_horizons`, `subsistence_economy`, `urban_characteristics`, `script_systems` |
| `polities` | `entities(id)` | `polity_type` (`empire`, `kingdom`, `republic_gana`, `confederacy`, `sultanate`, `princely_state`, `colonial_administration`), `capital_entity_id`, `governance_system` |
| `dynasties` | `entities(id)` | `origin_region`, `founder_entity_id`, `capital_history`, `succession_pattern` |
| `people` | `entities(id)` | `roles` (`ruler`, `scholar`, `poet`, `scientist`, `merchant`, `traveler`, `reformer`, `artist`, `artisan`, `administrator`), `gender`, `dynasty_id`, `birth_place_id`, `death_place_id`, `major_works` |
| `places` | `entities(id)` | `place_type` (`city`, `settlement`, `archaeological_site`, `fort`, `temple`, `mosque`, `monastery`, `palace`, `port`, `region`), `modern_country`, `modern_admin_area`, `coordinates` (`GEOMETRY(Point, 4326)`), `elevation_m`, `conservation_status`, `founding_context` |
| `events` | `entities(id)` | `event_type` (`battle`, `treaty`, `council`, `migration`, `discovery`, `famine`, `inscription_event`, `foundation`, `cultural_milestone`), `location_id`, `outcome`, `participants_summary` |
| `periods` | `entities(id)` | `era_key`, `chronology_system`, `parent_period_id`, `color_token` |
| `objects` | `entities(id)` | `object_type` (`coin`, `sculpture`, `painting`, `manuscript`, `inscription`, `pottery`, `seal`, `jewelry`, `textile`, `weapon`, `religious_object`, `architectural_fragment`, `historical_map`, `photograph`, `everyday_object`), `materials`, `dimensions`, `origin_place_id`, `discovery_place_id`, `repository_name`, `accession_number`, `iiif_manifest_url`, `model_3d_url` |
| `documents` | `entities(id)` | `document_type`, `repository_name`, `collection_ref`, `license`, `tei_xml_url`, `facsimile_asset_id` |
| `inscriptions` | `documents(id)` | `support_material` (`stone`, `copper_plate`, `pillar`, `rock_edict`, `seal`, `terracotta`), `script_name`, `language_id`, `original_text`, `transliteration`, `translation`, `editorial_commentary`, `findspot_place_id` |
| `manuscripts` | `documents(id)` | `material` (`palm_leaf`, `birch_bark`, `paper`, `vellum`, `cloth`), `folios_count`, `script_name`, `language_id`, `colophon`, `original_text`, `transliteration`, `translation` |
| `cultural_topics` | `entities(id)` | `topic_domain` (24 thematic areas), `regional_variations`, `key_texts_summary` |
| `languages` | `entities(id)` | `iso_639_code`, `language_family`, `scripts_used`, `rtl_direction`, `extinction_or_living_status` |

---

## 4. Provenance, Evidence & Knowledge Graph Tables

| Table | Purpose | Key Columns |
|---|---|---|
| `authors` | Historians, epigraphists, translators, archaeologists | `id`, `full_name`, `affiliation`, `orcid`, `biography` |
| `sources` | Primary & secondary source catalog | `id`, `source_kind` (`primary`, `secondary`, `archaeological_report`, `archival_record`), `title`, `publication_year`, `repository`, `uri`, `license`, `citation_formatted` |
| `publications` | Books, journal volumes, epigraphia series | `id`, `source_id`, `author_ids`, `publisher`, `isbn_issn`, `doi`, `volume_issue`, `page_range` |
| `historical_claims` | Atomic evidence-backed assertions separated from prose | `id`, `entity_id`, `claim_text`, `claim_category` (`chronology`, `attribution`, `geography`, `interpretation`, `debate`), `certainty`, `consensus_level` (`consensus`, `majority`, `contested`, `minority`, `traditional`), `created_at` |
| `citations` | Links claims/entities/relationships to specific sources & pages | `id`, `source_id`, `target_type`, `target_id`, `page_reference`, `quote_excerpt`, `url` |
| `relationships` | Typed knowledge graph edges with certainty & citations | `id`, `source_entity_id`, `target_entity_id`, `relationship_type` (`ruled`, `succeeded_by`, `contemporaneous_with`, `located_in`, `authored`, `patronized`, `participated_in`, `traded_with`, `influenced`, `commemorates`, `discovered_at`), `start_year`, `end_year`, `certainty`, `citation_ids`, `notes` |

---

## 5. Geospatial, Media & Editorial Tables

| Table | Purpose | Key Columns |
|---|---|---|
| `territories` | Time-bounded historical territorial extents | `id`, `polity_entity_id`, `start_year`, `end_year`, `certainty`, `geom` (`GEOMETRY(Geometry, 4326)`), `source_id`, `note` |
| `geographic_features` | Rivers, mountain passes, trade routes, maritime lanes, migration corridors | `id`, `entity_id`, `feature_type` (`river`, `trade_route`, `maritime_network`, `migration_route`, `mountain_range`), `start_year`, `end_year`, `certainty`, `geom` (`GEOMETRY(Geometry, 4326)`) |
| `media_assets` | Licensed archival images, plates, IIIF links | `id`, `title`, `asset_url`, `iiif_service_url`, `width`, `height`, `creator`, `rights_holder`, `license`, `attribution_text`, `source_url` |
| `collections` | Curated museum, archive, educational, and user collections | `id`, `slug`, `title`, `collection_type` (`museum`, `archive`, `educational`, `user_curated`), `curator_user_id`, `visibility`, `entity_ids` |
| `articles` | Long-form stories, essays, thematic analyses, debate dossiers | `id`, `slug`, `article_type` (`story`, `essay`, `debate`, `culture_guide`, `world_connection`), `title`, `subtitle`, `standfirst`, `sections_json`, `linked_entity_ids`, `author_ids`, `status`, `published_at` |
| `exhibitions` | Curated visual exhibitions with objects, maps, and scroll chapters | `id`, `slug`, `title`, `curator_note`, `chapters_json`, `featured_object_ids`, `status` |
| `revisions` | Immutable edit history per entity/article | `id`, `target_type`, `target_id`, `revision_number`, `diff_summary`, `snapshot_json`, `author_user_id`, `created_at` |

---

## 6. Users, Community & Moderation Tables

| Table | Purpose | Key Columns |
|---|---|---|
| `users` | Profiles tied to Supabase Auth (`auth.users`) | `id`, `email`, `display_name`, `role` (`reader`, `contributor`, `reviewer`, `editor`, `admin`), `reputation_score`, `bio`, `affiliation` |
| `bookmarks` | Saved entities, objects, documents, and reading history | `id`, `user_id`, `target_type`, `target_id`, `folder_name`, `reading_note`, `last_viewed_at` |
| `contributions` | Public submissions & factual corrections | `id`, `user_id`, `contribution_type` (`new_entity`, `correction`, `citation_addition`, `translation`, `geodata`), `target_entity_id`, `payload_json`, `source_justification`, `status` (`draft`, `source_verification`, `editorial_review`, `approved`, `rejected`) |
| `editorial_reviews` | Decisions, reviewer notes, and verification audit trail | `id`, `contribution_id`, `reviewer_user_id`, `decision`, `comment`, `checklist_json`, `reviewed_at` |

---

## 7. Indexing & Scaling Strategy (100k+ Records)

- Composite B-tree indexes on `(entity_type, verification_status, start_year, end_year)`.
- PostgreSQL `pg_trgm` GIN indexes on `entities.canonical_name` and `entity_names.name` for typo-tolerant multilingual alias search.
- Spatial `GIST` indexes on `places.coordinates`, `territories.geom`, and `geographic_features.geom`.
- Cursor/keyset pagination on `/api/entities`, `/api/museum`, `/api/archive`, and `/api/search` to avoid `OFFSET` degradation at scale.
