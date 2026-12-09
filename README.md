# ITIHASA — The Digital Encyclopedia of Indian Civilization

An interconnected, evidence-based digital encyclopedia, interactive historical atlas, digital museum, primary source archive, scholarly discussion platform, and research infrastructure documenting the history and cultural heritage of the Indian subcontinent.

## Key Modules

- **Encyclopedia & Permanent Identifiers:** `/encyclopedia`, `/encyclopedia/[slug]`, `/id/[permanentId]` (with JSON-LD, CIDOC-CRM, and Dublin Core metadata)
- **Interactive Historical Atlas (`/atlas`):** MapLibre GL JS vector/GeoJSON explorer with BCE/CE time slider (no Year Zero), certainty-coded polity boundaries, period comparison mode, and accessible gazetteer
- **12-Track Master Timeline (`/timeline`):** D3.js chronological workspace with synchronized India-vs-World comparison
- **Digital Museum (`/museum`) & Primary Source Archive (`/archive`):** OpenSeadragon deep-zoom plate inspection, IIIF Presentation v3 manifests, multi-script source comparison (including RTL Arabic/Urdu), and TEI-XML export
- **Stories, Exhibitions, Culture, World & Historiography:** `/stories`, `/exhibitions`, `/culture`, `/world`, `/debates`
- **Knowledge Graph & Research Infrastructure (`/research`):** Cytoscape.js cited relationship graph and bibliography
- **Scholarly Discussions & Seminars (`/discussions`):** Persistent community and entity-embedded threads with nested replies, epistemic stances, endorsements, and citation verification
- **Education (`/education`), Contribute (`/contribute`) & Editorial Desk (`/admin`):** Learning paths, quizzes, moderation workflow, full dynamic entity CRUD, live Wikidata/Wikipedia open-data import, JSON/CSV/GeoJSON/TEI-XML ingestion, duplicate detection, and dataset export

## Local Development Quick Start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Runs out of the box in documented Local Development Mode (`.local-data/` persistence + verified seed corpus), or connects to **Supabase / PostgreSQL + PostGIS** via migrations in `supabase/migrations/`.

## Documentation

- [Product Requirements Document](docs/PRD.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Historical Editorial & Ingestion Policy](docs/EDITORIAL_POLICY.md)
- [Setup & Deployment Guide](docs/SETUP_AND_DEPLOYMENT.md)
- [Implementation Roadmap](docs/ROADMAP.md)
