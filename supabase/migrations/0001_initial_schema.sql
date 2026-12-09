-- =============================================================================
-- ITIHASA — Digital Encyclopedia of Indian Civilization
-- Migration 0001: Core Relational Schema, PostGIS Geometry & Epistemic Metadata
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- -----------------------------------------------------------------------------
-- Domain / Enum Types
-- -----------------------------------------------------------------------------

CREATE TYPE entity_kind AS ENUM (
  'civilization',
  'empire',
  'kingdom',
  'polity',
  'dynasty',
  'person',
  'place',
  'settlement',
  'archaeological_site',
  'event',
  'battle_treaty',
  'period',
  'religion',
  'philosophical_school',
  'language',
  'literary_work',
  'scientific_discovery',
  'technology',
  'cultural_tradition',
  'community',
  'institution',
  'object',
  'document',
  'inscription',
  'manuscript',
  'cultural_topic'
);

CREATE TYPE date_precision AS ENUM (
  'exact',
  'year',
  'decade',
  'century',
  'millennium',
  'circa',
  'range',
  'unknown'
);

CREATE TYPE epistemic_certainty AS ENUM (
  'well_established',
  'approximate',
  'reconstructed',
  'disputed',
  'traditional'
);

CREATE TYPE verification_stage AS ENUM (
  'draft',
  'source_verification',
  'editorial_review',
  'published',
  'archived'
);

CREATE TYPE user_role AS ENUM (
  'reader',
  'contributor',
  'reviewer',
  'editor',
  'admin'
);

-- -----------------------------------------------------------------------------
-- 1. Core Entity Registry
-- -----------------------------------------------------------------------------

CREATE TABLE entities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permanent_id TEXT NOT NULL UNIQUE,
  entity_type entity_kind NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  canonical_name TEXT NOT NULL,
  native_name TEXT,
  native_script TEXT,
  summary TEXT NOT NULL,
  overview_markdown TEXT,
  historical_background_markdown TEXT,
  uncertainty_notes TEXT,
  -- Dedicated historical date representation:
  -- Negative integers = BCE; positive integers = CE. Year zero is prohibited.
  start_year INTEGER CHECK (start_year IS NULL OR start_year <> 0),
  end_year INTEGER CHECK (end_year IS NULL OR end_year <> 0),
  date_precision date_precision NOT NULL DEFAULT 'circa',
  date_certainty epistemic_certainty NOT NULL DEFAULT 'well_established',
  display_date TEXT NOT NULL,
  region_tags TEXT[] NOT NULL DEFAULT '{}',
  era_tags TEXT[] NOT NULL DEFAULT '{}',
  topic_tags TEXT[] NOT NULL DEFAULT '{}',
  verification_status verification_stage NOT NULL DEFAULT 'draft',
  completeness_score SMALLINT NOT NULL DEFAULT 50 CHECK (completeness_score BETWEEN 0 AND 100),
  featured_rank INTEGER,
  external_ids JSONB NOT NULL DEFAULT '{}'::jsonb, -- Wikidata, Pleiades, CIDOC-CRM mappings
  created_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT valid_chronology_order CHECK (
    start_year IS NULL OR end_year IS NULL OR start_year <= end_year
  )
);

CREATE TABLE entity_names (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  transliteration TEXT,
  script TEXT NOT NULL DEFAULT 'Latin',
  language_code TEXT NOT NULL DEFAULT 'en',
  name_type TEXT NOT NULL CHECK (
    name_type IN ('primary', 'ancient', 'colonial', 'endonym', 'exonym', 'variant', 'epithet')
  ),
  valid_from_year INTEGER CHECK (valid_from_year IS NULL OR valid_from_year <> 0),
  valid_to_year INTEGER CHECK (valid_to_year IS NULL OR valid_to_year <> 0),
  notes TEXT
);

CREATE TABLE entity_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  locale TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  body_markdown TEXT,
  translator_note TEXT,
  status verification_stage NOT NULL DEFAULT 'draft',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (entity_id, locale)
);

-- -----------------------------------------------------------------------------
-- 2. Specialized Entity Tables
-- -----------------------------------------------------------------------------

CREATE TABLE languages (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  iso_639_code TEXT,
  language_family TEXT NOT NULL,
  scripts_used TEXT[] NOT NULL DEFAULT '{}',
  is_rtl BOOLEAN NOT NULL DEFAULT FALSE,
  status_classification TEXT NOT NULL
);

CREATE TABLE periods (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  era_key TEXT NOT NULL UNIQUE,
  chronology_system TEXT NOT NULL DEFAULT 'subcontinental',
  parent_period_id UUID REFERENCES periods(entity_id) ON DELETE SET NULL,
  color_token TEXT NOT NULL DEFAULT 'sandstone'
);

CREATE TABLE places (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  place_type TEXT NOT NULL CHECK (
    place_type IN (
      'city', 'settlement', 'archaeological_site', 'fort', 'temple',
      'mosque', 'monastery', 'palace', 'port', 'region', 'mountain_pass', 'island'
    )
  ),
  historical_names TEXT[] NOT NULL DEFAULT '{}',
  modern_country TEXT NOT NULL,
  modern_admin_area TEXT,
  coordinates GEOMETRY(Point, 4326),
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  elevation_m INTEGER,
  founding_history TEXT,
  architecture_notes TEXT,
  archaeological_findings TEXT,
  conservation_status TEXT,
  unesco_status TEXT
);

CREATE TABLE civilizations (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  core_regions TEXT[] NOT NULL DEFAULT '{}',
  archaeological_horizons TEXT[] NOT NULL DEFAULT '{}',
  subsistence_economy TEXT,
  urban_characteristics TEXT,
  script_systems TEXT[] NOT NULL DEFAULT '{}'
);

CREATE TABLE dynasties (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  origin_region TEXT NOT NULL,
  founder_entity_id UUID REFERENCES entities(id) ON DELETE SET NULL,
  capital_history TEXT,
  succession_pattern TEXT
);

CREATE TABLE polities (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  polity_type TEXT NOT NULL CHECK (
    polity_type IN (
      'empire', 'kingdom', 'gana_sangha', 'confederacy',
      'sultanate', 'princely_state', 'colonial_administration', 'republic'
    )
  ),
  dynasty_id UUID REFERENCES dynasties(entity_id) ON DELETE SET NULL,
  capital_place_id UUID REFERENCES places(entity_id) ON DELETE SET NULL,
  governance_system TEXT
);

CREATE TABLE people (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  roles TEXT[] NOT NULL DEFAULT '{}',
  gender TEXT,
  dynasty_id UUID REFERENCES dynasties(entity_id) ON DELETE SET NULL,
  birth_place_id UUID REFERENCES places(entity_id) ON DELETE SET NULL,
  death_place_id UUID REFERENCES places(entity_id) ON DELETE SET NULL,
  predecessor_id UUID REFERENCES people(entity_id) ON DELETE SET NULL,
  successor_id UUID REFERENCES people(entity_id) ON DELETE SET NULL,
  major_works TEXT[] NOT NULL DEFAULT '{}',
  contributions_summary TEXT
);

CREATE TABLE events (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (
    event_type IN (
      'battle', 'treaty', 'council', 'migration', 'discovery',
      'foundation', 'cultural_milestone', 'inscription_event', 'reform', 'partition'
    )
  ),
  timeline_track TEXT NOT NULL,
  location_place_id UUID REFERENCES places(entity_id) ON DELETE SET NULL,
  outcome TEXT,
  participants_summary TEXT
);

CREATE TABLE cultural_topics (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  topic_domain TEXT NOT NULL,
  regional_variations TEXT,
  key_texts_summary TEXT
);

-- -----------------------------------------------------------------------------
-- 3. Digital Museum & Primary Source Archive Tables
-- -----------------------------------------------------------------------------

CREATE TABLE media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  asset_url TEXT NOT NULL,
  thumbnail_url TEXT,
  iiif_service_url TEXT,
  width INTEGER,
  height INTEGER,
  media_kind TEXT NOT NULL DEFAULT 'archival_plate',
  creator TEXT,
  capture_year INTEGER,
  rights_holder TEXT NOT NULL,
  license TEXT NOT NULL,
  attribution_text TEXT NOT NULL,
  source_url TEXT,
  alt_text TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE objects (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  object_type TEXT NOT NULL CHECK (
    object_type IN (
      'coin', 'sculpture', 'painting', 'manuscript', 'inscription', 'pottery',
      'seal', 'jewelry', 'textile', 'weapon', 'religious_object',
      'architectural_fragment', 'historical_map', 'photograph', 'everyday_object'
    )
  ),
  materials TEXT[] NOT NULL DEFAULT '{}',
  dimensions TEXT,
  origin_place_id UUID REFERENCES places(entity_id) ON DELETE SET NULL,
  discovery_place_id UUID REFERENCES places(entity_id) ON DELETE SET NULL,
  current_repository TEXT NOT NULL,
  accession_number TEXT,
  primary_media_id UUID REFERENCES media_assets(id) ON DELETE SET NULL,
  iiif_manifest_url TEXT,
  model_3d_url TEXT,
  provenance_notes TEXT,
  is_object_of_the_day BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE documents (
  entity_id UUID PRIMARY KEY REFERENCES entities(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL CHECK (
    document_type IN (
      'stone_inscription', 'copper_plate', 'manuscript', 'royal_decree',
      'letter', 'government_record', 'traveler_account', 'newspaper',
      'treaty', 'census', 'gazetteer', 'archaeological_report',
      'photograph', 'oral_history', 'digitized_book'
    )
  ),
  repository_name TEXT NOT NULL,
  collection_ref TEXT,
  license TEXT NOT NULL,
  tei_xml_url TEXT,
  facsimile_media_id UUID REFERENCES media_assets(id) ON DELETE SET NULL,
  original_text TEXT,
  transliteration TEXT,
  translation TEXT,
  historical_commentary TEXT
);

CREATE TABLE inscriptions (
  document_id UUID PRIMARY KEY REFERENCES documents(entity_id) ON DELETE CASCADE,
  support_material TEXT NOT NULL,
  script_name TEXT NOT NULL,
  language_entity_id UUID REFERENCES languages(entity_id) ON DELETE SET NULL,
  findspot_place_id UUID REFERENCES places(entity_id) ON DELETE SET NULL,
  issuer_person_id UUID REFERENCES people(entity_id) ON DELETE SET NULL,
  line_count INTEGER
);

CREATE TABLE manuscripts (
  document_id UUID PRIMARY KEY REFERENCES documents(entity_id) ON DELETE CASCADE,
  material TEXT NOT NULL,
  folios_count INTEGER,
  script_name TEXT NOT NULL,
  language_entity_id UUID REFERENCES languages(entity_id) ON DELETE SET NULL,
  colophon TEXT
);

-- -----------------------------------------------------------------------------
-- 4. Sources, Authors, Claims, Citations & Knowledge Graph
-- -----------------------------------------------------------------------------

CREATE TABLE authors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  affiliation TEXT,
  orcid TEXT,
  biography TEXT
);

CREATE TABLE sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_kind TEXT NOT NULL CHECK (
    source_kind IN ('primary', 'secondary', 'archaeological_report', 'archival_record', 'digital_corpus')
  ),
  title TEXT NOT NULL,
  publication_year INTEGER CHECK (publication_year IS NULL OR publication_year <> 0),
  repository TEXT,
  uri TEXT,
  license TEXT,
  citation_formatted TEXT NOT NULL
);

CREATE TABLE publications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id UUID NOT NULL REFERENCES sources(id) ON DELETE CASCADE,
  author_ids UUID[] NOT NULL DEFAULT '{}',
  publisher TEXT,
  isbn_issn TEXT,
  doi TEXT,
  volume_issue TEXT,
  page_range TEXT
);

CREATE TABLE historical_claims (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  claim_text TEXT NOT NULL,
  claim_category TEXT NOT NULL CHECK (
    claim_category IN ('chronology', 'attribution', 'geography', 'interpretation', 'debate', 'provenance')
  ),
  certainty epistemic_certainty NOT NULL DEFAULT 'well_established',
  consensus_level TEXT NOT NULL CHECK (
    consensus_level IN ('consensus', 'majority', 'contested', 'minority', 'traditional')
  ),
  counter_interpretation TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE citations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id UUID NOT NULL REFERENCES sources(id) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK (target_type IN ('entity', 'claim', 'relationship', 'article', 'object', 'document')),
  target_id UUID NOT NULL,
  page_reference TEXT,
  quote_excerpt TEXT,
  url TEXT
);

CREATE TABLE relationships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  target_entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  relationship_type TEXT NOT NULL CHECK (
    relationship_type IN (
      'ruled', 'succeeded_by', 'preceded_by', 'contemporaneous_with',
      'located_in', 'authored', 'patronized', 'participated_in',
      'traded_with', 'influenced', 'commemorates', 'discovered_at',
      'belongs_to_dynasty', 'allied_with', 'opposed'
    )
  ),
  start_year INTEGER CHECK (start_year IS NULL OR start_year <> 0),
  end_year INTEGER CHECK (end_year IS NULL OR end_year <> 0),
  certainty epistemic_certainty NOT NULL DEFAULT 'well_established',
  citation_ids UUID[] NOT NULL DEFAULT '{}',
  notes TEXT
);

-- -----------------------------------------------------------------------------
-- 5. Geospatial Layers, Editorial Stories, Exhibitions & Collections
-- -----------------------------------------------------------------------------

CREATE TABLE territories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  polity_entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  start_year INTEGER NOT NULL CHECK (start_year <> 0),
  end_year INTEGER NOT NULL CHECK (end_year <> 0),
  certainty epistemic_certainty NOT NULL,
  geom GEOMETRY(Geometry, 4326),
  geojson JSONB,
  source_id UUID REFERENCES sources(id) ON DELETE SET NULL,
  note TEXT
);

CREATE TABLE geographic_features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id UUID REFERENCES entities(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  feature_type TEXT NOT NULL CHECK (
    feature_type IN ('river', 'trade_route', 'maritime_network', 'migration_route', 'mountain_range')
  ),
  start_year INTEGER CHECK (start_year IS NULL OR start_year <> 0),
  end_year INTEGER CHECK (end_year IS NULL OR end_year <> 0),
  certainty epistemic_certainty NOT NULL DEFAULT 'well_established',
  geom GEOMETRY(Geometry, 4326),
  geojson JSONB,
  description TEXT
);

CREATE TABLE collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  collection_type TEXT NOT NULL CHECK (
    collection_type IN ('museum', 'archive', 'educational', 'user_curated')
  ),
  curator_user_id UUID,
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
  entity_ids UUID[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  article_type TEXT NOT NULL CHECK (
    article_type IN ('story', 'essay', 'debate', 'culture_guide', 'world_connection', 'learning_path')
  ),
  title TEXT NOT NULL,
  subtitle TEXT,
  standfirst TEXT NOT NULL,
  sections_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  linked_entity_ids UUID[] NOT NULL DEFAULT '{}',
  author_ids UUID[] NOT NULL DEFAULT '{}',
  hero_media_id UUID REFERENCES media_assets(id) ON DELETE SET NULL,
  status verification_stage NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE exhibitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  curator_note TEXT NOT NULL,
  chapters_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  featured_object_ids UUID[] NOT NULL DEFAULT '{}',
  hero_media_id UUID REFERENCES media_assets(id) ON DELETE SET NULL,
  status verification_stage NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ
);

-- -----------------------------------------------------------------------------
-- 6. Users, Revisions, Bookmarks, Contributions & Editorial Reviews
-- -----------------------------------------------------------------------------

CREATE TABLE users (
  id UUID PRIMARY KEY, -- matches auth.users(id) when connected to Supabase Auth
  email TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'reader',
  reputation_score INTEGER NOT NULL DEFAULT 0,
  bio TEXT,
  affiliation TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE revisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  target_type TEXT NOT NULL CHECK (target_type IN ('entity', 'article', 'exhibition', 'territory')),
  target_id UUID NOT NULL,
  revision_number INTEGER NOT NULL,
  diff_summary TEXT NOT NULL,
  snapshot_json JSONB NOT NULL,
  author_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK (target_type IN ('entity', 'object', 'document', 'article', 'collection')),
  target_id UUID NOT NULL,
  folder_name TEXT NOT NULL DEFAULT 'Saved Reading',
  reading_note TEXT,
  last_viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, target_type, target_id)
);

CREATE TABLE contributions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  contributor_name TEXT NOT NULL,
  contribution_type TEXT NOT NULL CHECK (
    contribution_type IN ('new_entity', 'correction', 'citation_addition', 'translation', 'geodata')
  ),
  target_entity_id UUID REFERENCES entities(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  payload_json JSONB NOT NULL,
  source_justification TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'source_verification' CHECK (
    status IN ('draft', 'source_verification', 'editorial_review', 'approved', 'rejected')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE editorial_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contribution_id UUID NOT NULL REFERENCES contributions(id) ON DELETE CASCADE,
  reviewer_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  decision TEXT NOT NULL CHECK (decision IN ('request_changes', 'advance_to_review', 'approve', 'reject')),
  comment TEXT NOT NULL,
  checklist_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  reviewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
