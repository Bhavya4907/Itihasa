-- =============================================================================
-- ITIHASA — Migration 0003: Scholarly Discussions, Annotations & Moderation
-- =============================================================================

CREATE TYPE discussion_category AS ENUM (
  'evidence_check',
  'chronology',
  'historiography',
  'translation',
  'identification',
  'general_seminar'
);

CREATE TYPE discussion_status AS ENUM (
  'open',
  'under_review',
  'resolved',
  'archived'
);

CREATE TYPE reply_stance AS ENUM (
  'evidence',
  'interpretation',
  'question',
  'correction',
  'consensus_note'
);

CREATE TABLE discussion_threads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  target_type TEXT NOT NULL CHECK (target_type IN ('entity', 'debate', 'story', 'general')),
  target_slug TEXT,
  category discussion_category NOT NULL DEFAULT 'general_seminar',
  author_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL DEFAULT 'contributor',
  body TEXT NOT NULL,
  citation_ref TEXT,
  status discussion_status NOT NULL DEFAULT 'open',
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  upvotes INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE discussion_replies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id UUID NOT NULL REFERENCES discussion_threads(id) ON DELETE CASCADE,
  parent_reply_id UUID REFERENCES discussion_replies(id) ON DELETE CASCADE,
  author_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL DEFAULT 'contributor',
  stance reply_stance NOT NULL DEFAULT 'interpretation',
  body TEXT NOT NULL,
  citation_ref TEXT,
  is_verified_citation BOOLEAN NOT NULL DEFAULT FALSE,
  upvotes INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_discussion_threads_target ON discussion_threads (target_type, target_slug, status);
CREATE INDEX idx_discussion_replies_thread ON discussion_replies (thread_id, created_at);

ALTER TABLE discussion_threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE discussion_replies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public reads non-archived discussions" ON discussion_threads
  FOR SELECT USING (status <> 'archived' OR is_editorial_staff());

CREATE POLICY "Authenticated users start threads" ON discussion_threads
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Editorial staff moderates threads" ON discussion_threads
  FOR UPDATE USING (is_editorial_staff())
  WITH CHECK (is_editorial_staff());

CREATE POLICY "Public reads discussion replies" ON discussion_replies
  FOR SELECT USING (TRUE);

CREATE POLICY "Authenticated users post replies" ON discussion_replies
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Editorial staff verifies citations or moderates replies" ON discussion_replies
  FOR UPDATE USING (is_editorial_staff())
  WITH CHECK (is_editorial_staff());
