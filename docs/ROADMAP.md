# ITIHASA — Implementation Roadmap & Feature Inventory

> Persistent tracking file per project governance. Updated after verification of Phases 0–8.

---

## Current Status Summary

- **Platform Status:** Phases 0–8 Core Architecture & Functional Modules Implemented and Verified
- **Workspace Root:** `z:\itihasa`
- **Persistence Modes:** Dual (`Supabase PostgreSQL + PostGIS` when env credentials are provided; `Local Verified Corpus + .local-data/` in default local development mode)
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
- [x] Dual-mode repository (`src/lib/data/repository.ts`) + `.env.example`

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
- [x] Dynamic `/sitemap.xml` and `/robots.txt`
- [x] Vitest unit & integration test suites (`tests/unit/*.test.ts`) + Playwright end-to-end suite (`tests/e2e/itihasa.spec.ts`)

---

## Remaining / Future Expansion Items

- [ ] Provision live hosted Supabase PostgreSQL + PostGIS instance and run `0001_initial_schema.sql` / `0002_rls_and_indexes.sql` when deploying publicly
- [ ] Configure institutional API ingestion sync jobs (DHARMA epigraphic corpus, ASI open monuments, Wikimedia Commons CC0/CC-BY plates)
- [ ] Populate full localized article translations (`entity_translations`) beyond English primary prose and native script excerpts
- [ ] Enable `NEXT_PUBLIC_ENABLE_AI_ASSISTANT=true` once connected to a deterministic citation-grounded RAG vector store
- [ ] Upload glTF 2.0 3D artifact scans into `objects.model_3d_url` slots
