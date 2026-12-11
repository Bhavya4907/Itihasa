# ITIHASA — Implementation Roadmap & Feature Inventory

> Persistent tracking file per project governance. Updated after verification of Phases 0–8.

---

## Current Status Summary

- Public builds serve the curated reading collection. The following inventory also includes features of the opt-in single-user prototype.
- **Workspace Root:** `z:\itihasa`
- Public builds read versioned published records. Local editorial experiments persist in .local-data/. Hosted editorial persistence and authentication are pending.
- **AI Research Assistant Flag:** `NEXT_PUBLIC_ENABLE_AI_ASSISTANT=false` (intentionally disabled until connected to a deterministic citation-verified RAG index)

---

## Completed Feature Inventory

### Phase 0 — Planning & Governance Documentation
- [x] Inspected existing `Z:\` workspace and isolated platform cleanly in `z:\itihasa`
- [x] Product Requirements Document ([`docs/PRD.md`](PRD.md))
- [x] System Architecture Document ([`docs/ARCHITECTURE.md`](ARCHITECTURE.md))
- [x] Database Schema Specification ([`docs/DATABASE_SCHEMA.md`](DATABASE_SCHEMA.md))
- [x] Design System Specification ([`docs/DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md))
- [x] Historical Editorial & Data Ingestion Policy ([`docs/EDITORIAL_POLICY.md`](EDITORIAL_POLICY.md))
- [x] Setup, Migrations, Backup & Deployment Guide ([`docs/SETUP_AND_DEPLOYMENT.md`](SETUP_AND_DEPLOYMENT.md))

### Phase 1 — Foundation
- [x] Next.js 16 App Router + TypeScript strict mode (`tsc --noEmit` passing) + Tailwind CSS v4
- [x] Configurable branding layer (`src/config/site.ts` + env overrides)
- [x] Museum-editorial design system (Parchment/Ivory/Ink/Sandstone/Terracotta/Forest tokens, `Cormorant Garamond`, `Inter`, `Noto` multi-script fonts, Light/Dark reading mode via `useSyncExternalStore`)
- [x] Primary & Secondary navigation, mobile drawer, breadcrumbs, footer, skip links
- [x] Historical chronology engine (`src/lib/chronology.ts`) enforcing signed BCE/CE integers with Year Zero prohibition (`year <> 0`) + Zod schemas (`src/lib/validation/schemas.ts`)
- [x] Normalized PostgreSQL + PostGIS migrations & RLS (`supabase/migrations/0001_initial_schema.sql`, `0002_rls_and_indexes.sql`) + SQL export script (`scripts/export-seed-sql.ts`)
- [x] Versioned public corpus and opt-in local editorial store

### Phase 2 — Core Discovery
- [x] Verified historical corpus spanning prehistoric to contemporary eras across subcontinental regions (`src/data/seed/`)
- [x] 17-section Homepage (`src/app/page.tsx`)
- [x] Universal Search (`/search`, `/api/search`) with Levenshtein typo tolerance, ancient/colonial aliases, multi-filters, and grouped results
- [x] Historical Encyclopedia (`/encyclopedia`, `/encyclopedia/[slug]`) + Permanent ID URI resolver (`/id/[permanentId]`) + JSON-LD & Dublin Core metadata
- [x] Entity directories: `/explore`, `/civilizations`, `/dynasties`, `/people`, `/places`, `/events`

### Phase 3 — Historical Exploration
- [x] Interactive Historical Atlas (`/atlas`, `/api/atlas/geojson`) using MapLibre GL JS + local physiographic GeoJSON + BCE/CE time slider + certainty boundary styles + period comparison mode + accessible gazetteer table
- [x] Master Historical Timeline (`/timeline`) using D3.js across 12 parallel tracks + region/era/track filtering + synchronized India-vs-World comparison

### Phase 4 — Museum & Archives
- [x] Digital Museum (`/museum`, `/museum/[slug]`) across 15 category filters with OpenSeadragon deep-zoom plate viewer (`DeepZoomPlateViewer.tsx`), IIIF Presentation v3 manifest endpoint (`/api/iiif/[slug]/manifest.json`), and explicit empty-state messaging where collections await import
- [x] Primary Source Archive (`/archive`, `/archive/[slug]`) with side-by-side original script (including RTL support for Arabic/Urdu), transliteration, translation, commentary, and TEI-XML export (`/api/archive/[slug]/tei`)
- [x] Curated Collections & Personal Workspace (`/collections`, `/collections/[slug]`, `/api/workspace/bookmarks`)

### Phase 5 — Editorial Platform
- [x] Long-form Stories & Visual Exhibitions (`/stories`, `/stories/[slug]`, `/exhibitions`, `/exhibitions/[slug]`)
- [x] Culture & Civilization across 24 thematic domains (`/culture`, `/culture/[slug]`)
- [x] India & the World across 12 transregional corridors (`/world`, `/world/[slug]`)
- [x] Historical Debates & Historiography (`/debates`, `/debates/[slug]`) with proportional scholarly consensus and evidence-gap registers

### Phase 6 — Research Infrastructure
- [x] Cited Knowledge Graph (`/research#graph`) built with Cytoscape.js
- [x] Ingestion adapters for JSON, CSV, GeoJSON, and TEI-XML (`src/lib/ingestion/adapters.ts`, `/api/admin/ingest`)
- [x] Contributor moderation queue (`/contribute`, `/api/contributions`, `/api/admin/review`)
- [x] Administration Dashboard (`/admin`, `/api/admin/entities`, `/api/admin/fetch-external`, `/api/export`) with full entity creation/editing/deletion, live Wikidata & Wikipedia open-data import, immutable revision logging, duplicate detection, completeness audit, and dataset export
- [x] Scholarly Discussions & Source Seminars (`/discussions`, `/discussions/[id]`, `/api/discussions`) plus entity-embedded discussion threads on encyclopedia, museum, archive, and debate pages with nested replies, epistemic stances, citation verification, and upvoting
- [x] Upgraded Interactive Atlas (`/atlas`) with multi-basin physiography, mountain arc, 6 river systems, HTML marker labels, hover popups, regional camera presets, and automatic SVG fallback without external glyph dependencies

### Phase 7 & Phase 8 — Education, Multilingual, Verification & Production Readiness
- [x] Educational Platform (`/education`) with interactive quizzes, primary-source analysis exercises, flashcards, glossaries, and downloadable study guides
- [x] 16-language / multi-script typography and RTL support initialized (`siteConfig.supportedLocales`)
- [x] Epistemic AI Assistant gated behind `NEXT_PUBLIC_ENABLE_AI_ASSISTANT=false`
- [x] Dynamic `/sitemap.xml`, `/robots.txt`, and route-level canonical + Open Graph / Twitter social metadata across core indexes and dynamic entities
- [x] Repeatable institutional CC0 ingestion pipeline (`scripts/import-met.mjs` + `scripts/import-cleveland.mjs`) and corpus integrity verifier (`scripts/verify-corpus.ts`) with 16 open-access Met & Cleveland Museum of Art holdings
- [x] Verified historical geography authorities (`coordinateSource` links to Pleiades Historical Gazetteer, UNESCO World Heritage Centre, and Wikidata) across Atlas sites + `?place=<slug>` deep-linking
- [x] Expanded regional & chronological coverage (Mahajanapadas, Indo-Greeks, Pallavas, Badami Chalukyas, Rashtrakutas, Palas, Pandyas, Bahmani/Deccan Sultanates, Mewar Rajputs, Muziris port, Birsa Munda Ulgulan, 1951–56 democratic transition)
- [x] Public `/changelog` & `/roadmap` pages and distinct review-tier indicators (`Draft` vs `Source-checked` vs `Independently reviewed`)
- [x] Vitest unit & integration test suites (`tests/unit/*.test.ts`) + Playwright end-to-end suites (`tests/e2e/itihasa.spec.ts`, `tests/e2e/public-release.spec.ts`)

### Edition 0.4 — Historical Depth & Discovery
- [x] Systematic historical coverage matrix diagnostic (`scripts/coverage-matrix.ts`, `npm run coverage:matrix`) confirming all 26 `EntityKind` categories represented
- [x] Repeatable open-access pipelines for Cleveland Museum of Art CC0 (`scripts/import-cma-batch.mjs`), Wikimedia Commons CC/PD plates (`scripts/import-wikimedia.mjs`), and Pleiades Gazetteer (`scripts/import-pleiades.mjs`) scaling corpus to **335 verified entities**, **268 sources**, and **275 illustrated entries** (269 photographs)
- [x] Added intellectual history, language, philosophy, medicine, prehistory, and regional records across Attirampakkam, Rakhigarhi, Inamgaon, Arikamedu, Sanchi, Sarnath, Bodh Gaya, Kanchipuram, Khajuraho, Kamarupa, Kamakhya, Tabo Monastery, Martand Sun Temple, Konark, Elephanta, Shravanabelagola, Anuradhapura, Polonnaruwa, *Isdhoo Loamaafaanu* (1194 CE Maldives), *Sushruta Samhita*, Prayag Prashasti, Aihole Prashasti, Hathigumpha, 1857 Uprising, Pandita Ramabai, Rabindranath Tagore, and Green Revolution
- [x] Expanded verified Knowledge Graph to **204 cited relationships** (`src/data/seed/relationships-expanded.ts`) + cross-linked `<RelatedRecordsSection />` recommendations (`src/lib/relations.ts`) across `/encyclopedia/[slug]`, `/museum/[slug]`, and `/archive/[slug]`
- [x] Simplified public copy across Atlas, Debates, Research, Explore, Places, and Knowledge Graph; added live header autocomplete dropdown, media/verification-tier search filters, and Surprise Historical Record discovery
- [x] Completed PostgreSQL + PostGIS readiness: public RLS policies and spatial RPCs (`supabase/migrations/0004_public_read_and_postgis_rpcs.sql`), optional runtime Supabase adapter (`src/lib/supabase/client.ts`, `src/lib/data/postgres-repository.ts`, `ITIHASA_DATA_MODE=supabase`), proximity endpoint (`/api/atlas/nearby`), and full transactional SQL export (`scripts/export-seed-sql.ts`)
- [x] Automated corpus & link integrity test suite (`tests/unit/integrity-audit.test.ts`) checking zero broken slugs, zero missing citations/images/attributions, zero invalid dates, and valid PostGIS ring closures

### Edition 0.5 — Historical Atlas, Data Infrastructure & Discovery
- [x] Expanded balanced regional & subcontinental coverage to **350 verified entities**, **271 sources**, **223 knowledge-graph edges**, and **52 geo-located places** (Amaravati, Warangal, Patan Rani ki Vav, Kathmandu Licchavi–Malla, Kochi Port, Mandla Gondwana, Naneghat, Dhauli, Banbhore/Debal, Lahore, Mahasthangarh, Sonargaon, Kavaratti/Lakshadweep, Kandy, Kangla Fort/Manipur)
- [x] Modular institutional ingestion engine & CLI (`scripts/ingest.ts`, `src/lib/ingestion/engine.ts`, `processor.ts`) with 7 adapters (`cma`, `met`, `wikimedia`, `internet-archive`, `pleiades`, `wikidata`, `vam`), strict open-license gating, atomic staging batches under `data/intake/staged/`, non-zero date parser, multi-script detector, and candidate conflict/duplicate auditing
- [x] Expanded `VerificationStage` workflow (11 stages) and PostgreSQL staging/audit migration (`supabase/migrations/0005_edition05_statuses_and_staging.sql`)
- [x] Explicit boundary provenance (`boundaryKind`, `reconstructionMethodology`, `supportingEvidence`) across all 14 mapped historical territories + `/api/atlas/geojson` metadata
- [x] **Interactive Historical Atlas 2.0** (`src/components/explorers/HistoricalAtlasClient.tsx`, `AtlasComparisonPanel.tsx`, `AtlasInspectorCard.tsx`, `src/lib/geo/distance.ts`): time-travel playback (`1x / 2x / 4x`, prev/next era steppers), fine-grained historical/epigraphic layer toggles, MapLibre point clustering, synchronized side-by-side/wipe comparison with period deltas, nearby historical sites, and city explorer links
- [x] **Historical City Explorer** (`/cities`, `/cities/[slug]`) tracking urban historical names, archaeology, conservation status, overlapping polities across centuries, nearby monuments, and discovered artifacts/inscriptions
- [x] **Global Trade 2.0** (`/world/[slug]` + `src/data/seed/world-connections.ts`), **Knowledge Graph 2.0** (1-hop/2-hop depth & type/relation filters), and **Dynastic & Genealogical Explorer 2.0** (6 dynasties separating biological/marital alliances from political & disputed succession)
- [x] **Universal Search 2.0** (`parseNaturalHistoricalQuery` deterministic constraint parser, polity & source filters, categorized groups, story/source cross-matches), **BibTeX & CSL-JSON** citation exports (`/api/archive/[slug]/citation`, `/api/export`), **Centralized Media Registry** (`/api/media`, `src/lib/media/registry.ts`), transparent **Coverage Matrix Dashboard** (`CoverageMatrixPanel.tsx` on `/research` & `/admin`), and staged import review queue in `/admin`

---

## Remaining / Future Expansion Items

- [ ] Provision hosted PostgreSQL + PostGIS project with migrations `0001`–`0005`, execute transactional SQL import (`npm run seed:export-sql`), and rehearse fresh backup/restore in staging
- [ ] Scale from 350 toward 500+ verified records via curated editorial review of staged DHARMA / Epigraphia Indica / Internet Archive batches
- [ ] Engage external subject-matter peer reviewers to populate verified `independentReview` reports
- [ ] Populate full localized article translations (`entity_translations`) beyond English primary prose and native script excerpts
- [ ] Enable `NEXT_PUBLIC_ENABLE_AI_ASSISTANT=true` once connected to a deterministic citation-grounded RAG vector store
- [ ] Upload glTF 2.0 3D artifact scans into `objects.model_3d_url` slots
