-- =============================================================================
-- ITIHASA — Digital Encyclopedia of Indian Civilization
-- Migration 0002: Performance Indexes, Full-Text / Trigram Search & Row Level Security
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Indexing Strategy for 100k+ Historical Records
-- -----------------------------------------------------------------------------

CREATE INDEX idx_entities_type_status_dates
  ON entities (entity_type, verification_status, start_year, end_year);

CREATE INDEX idx_entities_canonical_trgm
  ON entities USING GIN (canonical_name gin_trgm_ops);

CREATE INDEX idx_entities_summary_fts
  ON entities USING GIN (to_tsvector('english', canonical_name || ' ' || summary));

CREATE INDEX idx_entity_names_trgm
  ON entity_names USING GIN (name gin_trgm_ops);

CREATE INDEX idx_places_geom
  ON places USING GIST (coordinates);

CREATE INDEX idx_territories_geom_dates
  ON territories USING GIST (geom);

CREATE INDEX idx_territories_years
  ON territories (start_year, end_year);

CREATE INDEX idx_geo_features_geom
  ON geographic_features USING GIST (geom);

CREATE INDEX idx_relationships_source
  ON relationships (source_entity_id, relationship_type);

CREATE INDEX idx_relationships_target
  ON relationships (target_entity_id, relationship_type);

CREATE INDEX idx_claims_entity
  ON historical_claims (entity_id, certainty);

CREATE INDEX idx_citations_target
  ON citations (target_type, target_id);

CREATE INDEX idx_revisions_target
  ON revisions (target_type, target_id, revision_number DESC);

-- -----------------------------------------------------------------------------
-- 2. Helper Functions for Role-Based Access Control
-- -----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION current_itihasa_role()
RETURNS user_role
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT COALESCE(
    (SELECT role FROM users WHERE id = auth.uid()),
    'reader'::user_role
  );
$$;

CREATE OR REPLACE FUNCTION is_editorial_staff()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT current_itihasa_role() IN ('reviewer', 'editor', 'admin');
$$;

-- -----------------------------------------------------------------------------
-- 3. Enable Row Level Security (RLS)
-- -----------------------------------------------------------------------------

ALTER TABLE entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE entity_names ENABLE ROW LEVEL SECURITY;
ALTER TABLE entity_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE people ENABLE ROW LEVEL SECURITY;
ALTER TABLE places ENABLE ROW LEVEL SECURITY;
ALTER TABLE civilizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE polities ENABLE ROW LEVEL SECURITY;
ALTER TABLE dynasties ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE periods ENABLE ROW LEVEL SECURITY;
ALTER TABLE objects ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE inscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE manuscripts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cultural_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE authors ENABLE ROW LEVEL SECURITY;
ALTER TABLE publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE historical_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE citations ENABLE ROW LEVEL SECURITY;
ALTER TABLE relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE territories ENABLE ROW LEVEL SECURITY;
ALTER TABLE geographic_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE exhibitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE revisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE contributions ENABLE ROW LEVEL SECURITY;
ALTER TABLE editorial_reviews ENABLE ROW LEVEL SECURITY;

-- Public read policies for published records
CREATE POLICY "Public reads published entities" ON entities
  FOR SELECT USING (verification_status = 'published' OR is_editorial_staff());

CREATE POLICY "Editors write entities" ON entities
  FOR ALL USING (current_itihasa_role() IN ('editor', 'admin'))
  WITH CHECK (current_itihasa_role() IN ('editor', 'admin'));

CREATE POLICY "Public reads published articles" ON articles
  FOR SELECT USING (status = 'published' OR is_editorial_staff());

CREATE POLICY "Public reads published exhibitions" ON exhibitions
  FOR SELECT USING (status = 'published' OR is_editorial_staff());

CREATE POLICY "Public reads public collections" ON collections
  FOR SELECT USING (visibility = 'public' OR curator_user_id = auth.uid() OR is_editorial_staff());

CREATE POLICY "Users manage own collections" ON collections
  FOR ALL USING (curator_user_id = auth.uid() OR is_editorial_staff())
  WITH CHECK (curator_user_id = auth.uid() OR is_editorial_staff());

-- User-scoped bookmarks
CREATE POLICY "Users manage own bookmarks" ON bookmarks
  FOR ALL USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Contributions & Editorial Reviews
CREATE POLICY "Contributors read own submissions; staff reads all" ON contributions
  FOR SELECT USING (user_id = auth.uid() OR is_editorial_staff());

CREATE POLICY "Authenticated users submit contributions" ON contributions
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Editorial staff reviews contributions" ON contributions
  FOR UPDATE USING (is_editorial_staff())
  WITH CHECK (is_editorial_staff());

CREATE POLICY "Staff manages editorial reviews" ON editorial_reviews
  FOR ALL USING (is_editorial_staff())
  WITH CHECK (is_editorial_staff());

-- User profiles
CREATE POLICY "Users read own profile or staff reads" ON users
  FOR SELECT USING (id = auth.uid() OR is_editorial_staff());

CREATE POLICY "Users update own display metadata" ON users
  FOR UPDATE USING (id = auth.uid())
  WITH CHECK (id = auth.uid() AND role = (SELECT role FROM users WHERE id = auth.uid()));
