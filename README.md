# ITIHASA — The Digital Encyclopedia of Indian Civilization

An interconnected, evidence-based digital encyclopedia, interactive historical atlas, digital museum, primary source archive, and research infrastructure documenting the history and cultural heritage of the Indian subcontinent from prehistory to the contemporary era.

**Edition 0.5 — Historical Atlas, Data Infrastructure & Discovery** expands the curated public corpus to **350 published entries** backed by **271 verified primary and academic sources**, **289 illustrated entries** (**283** with open-license documentary photography), **223 cited knowledge-graph relationships**, **52 mapped gazetteer places**, full **26-category** entity coverage across **12 subcontinental & borderland regions**, Atlas 2.0 comparison/playback, `/cities` urban dossiers, BibTeX/CSL-JSON exports, a Centralized Media Registry (`/api/media`), and a 7-connector institutional ingestion engine.

---

## Core Modules

- **Encyclopedia & Permanent Identifiers:** `/encyclopedia`, `/encyclopedia/[slug]`, `/id/[permanentId]` with JSON-LD, Dublin Core, claim-level citations, scholarly consensus levels, uncertainty notes, and connected records.
- **Interactive Historical Atlas (`/atlas`):** MapLibre GL JS BCE–CE explorer (with Year Zero prohibited), certainty-coded polity boundaries with reconstruction methodology & evidence, time-travel playback (`1x`–`4x`), point clustering, synchronized side-by-side & wipe period comparisons, trade routes, river basins, verified coordinate authorities, and proximity lookup (`/api/atlas/nearby`).
- **Historical City Explorer (`/cities`, `/cities/[slug]`):** Stratigraphic dossiers tracking urban name shifts, founding traditions, archaeological finds, overlapping regional dynasties across centuries, nearby monuments, and discovered artifacts.
- **12-Track Master Timeline (`/timeline`):** D3.js parallel chronological tracks comparing subcontinental and global historical events.
- **Digital Museum (`/museum`) & Primary Source Archive (`/archive`):** OpenSeadragon deep-zoom image inspection, IIIF Presentation v3 manifests (`/api/iiif/[slug]/manifest.json`), Centralized Media Registry (`/api/media`), multi-script transcriptions paired with transliteration and translation, and TEI-XML / BibTeX / CSL-JSON exports.
- **Stories, Exhibitions, Culture, World & Historiography:** `/stories`, `/exhibitions`, `/culture`, `/world`, and `/debates` pairing long-form historical storytelling with transparent evidence-gap reporting.
- **Knowledge Graph & Research (`/research`):** Interactive Cytoscape relationship map connecting rulers, dynasties, sites, inscriptions, manuscripts, and museum holdings with cited provenance.
- **Universal Search (`/search`, `/api/search`):** Header quick-suggestions dropdown, typo-tolerant fuzzy lookup, ancient/colonial alias matching, era/region/year/script/photo filters, verification-tier filters, and discovery links.
- **Learning & Governance:** `/education`, `/changelog`, `/roadmap`, and `/about`, plus an opt-in single-user development prototype (`/admin`, `/contribute`, `/discussions`) enabled only when `NEXT_PUBLIC_ENABLE_LOCAL_EDITORIAL=true`.

---

## Quick Start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Default builds serve the versioned read-only curated catalog in `src/data/seed/` without requiring external database credentials.

### Verification & Data Integrity Scripts

```bash
npm run verify:corpus     # Check unique permanent IDs/slugs, zero Year 0, valid sources, and local image files
npm run coverage:matrix   # Inspect corpus breakdown across 8 eras, 12 regions, and 26 entity types
npm run lint              # ESLint check
npm run typecheck         # TypeScript strict check (tsc --noEmit)
npm test                  # Vitest suite (chronology, search, ingestion, corpus & link integrity audit)
npm run build             # Next.js production build
npm run test:e2e          # Playwright end-to-end suite against the public release
```

---

## Optional PostgreSQL / PostGIS + Supabase Mode

Database schema migrations live under [`supabase/migrations/`](supabase/migrations/):

1. Apply `0001_initial_schema.sql`, `0002_rls_and_indexes.sql`, `0003_discussions_and_dynamic_crud.sql`, and `0004_public_read_and_postgis_rpcs.sql` on PostgreSQL 15+ with `postgis`, `pgcrypto`, and `pg_trgm`.
2. Export deterministic SQL covering entities, media, claims, citations, relationships, and PostGIS geometries:
   ```bash
   npm run seed:export-sql > seed.sql
   ```
3. Configure `ITIHASA_DATA_MODE=supabase`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in your runtime environment (see [Setup & Deployment Guide](docs/SETUP_AND_DEPLOYMENT.md)).

---

## Open Data Pipelines & Attribution

Reusable open-access ingestion pipelines live in [`scripts/`](scripts/):

- `npm run import:met` / `npm run import:cma` / `npm run import:cma-batch` — Public-domain **CC0** metadata and WebP plates from The Metropolitan Museum of Art and The Cleveland Museum of Art Open Access APIs.
- `npm run import:wikimedia` — Open-licensed (`CC0`, `PD`, `CC BY`, `CC BY-SA`) documentary photography from Wikimedia Commons with explicit item-level creator & license metadata.
- `npm run import:pleiades` — Place coordinate authorities from Pleiades Historical Gazetteer.

---

## Documentation

- [Product Requirements Document](docs/PRD.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Database Schema Specification](docs/DATABASE_SCHEMA.md)
- [Design System Specification](docs/DESIGN_SYSTEM.md)
- [Historical Editorial & Ingestion Policy](docs/EDITORIAL_POLICY.md)
- [Setup & Deployment Guide](docs/SETUP_AND_DEPLOYMENT.md)
- [Implementation Roadmap](docs/ROADMAP.md)
