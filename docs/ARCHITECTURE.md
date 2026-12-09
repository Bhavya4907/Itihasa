# System Architecture — ITIHASA

## 1. Architectural Overview

ITIHASA is built as a modular, type-safe monolithic Next.js (App Router) application with strict separation between **Domain Models**, **Data Access Repositories**, **Ingestion & Interoperability Adapters**, **API Route Handlers**, and **Museum-Editorial UI Components**.

```
+-----------------------------------------------------------------------+
|                       Next.js App Router (SSR / RSC)                  |
|  Routes: /, /explore, /atlas, /timeline, /encyclopedia, /museum,      |
|  /archive, /stories, /exhibitions, /culture, /world, /debates,        |
|  /education, /collections, /search, /contribute, /research, /admin    |
+-----------------------------------+-----------------------------------+
                                    |
+-----------------------------------v-----------------------------------+
|                   Service & Domain Layer (TypeScript + Zod)           |
|  - HistoricalDate engine (BCE/CE, precision, no year zero)            |
|  - Search & fuzzy/alias matcher                                       |
|  - Ingestion adapters (JSON, CSV, GeoJSON, XML/TEI-XML)               |
|  - Interoperability serializers (CIDOC-CRM, Dublin Core, IIIF, JSON-LD)|
|  - Editorial workflow state machine & duplicate detector              |
+-----------------------------------+-----------------------------------+
                                    |
                    +---------------+---------------+
                    |                               |
+-------------------v----------------+  +-----------v-------------------+
|  SupabaseRepository (Production)   |  | LocalFileRepository (Dev Mode)|
|  PostgreSQL + PostGIS + Auth + RLS |  | Verified seed + .local-data/  |
+------------------------------------+  +-------------------------------+
```

---

## 2. Dual-Mode Data Persistence Strategy

To guarantee zero silent mock substitutions while working seamlessly both with and without cloud credentials:

1. **Production / Connected Mode (`supabase`)**:
   - Activated automatically when `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are present (with `SUPABASE_SERVICE_ROLE_KEY` restricted strictly to server-only Route Handlers).
   - Executes parameterized SQL/PostGIS queries against the normalized relational schema (`supabase/migrations/`).
2. **Local Development Mode (`local`)**:
   - Activated automatically when Supabase credentials are absent, or when `ITIHASA_DATA_MODE=local`.
   - Reads the verified historical corpus (`src/data/seed/`) and persists mutable state (user bookmarks, research annotations, saved searches, reading history, public contributions, editorial reviews, and admin edits) into `.local-data/` JSON files on disk via server Route Handlers.
   - Surfaces a transparent, subtle status indicator in `/about` and `/admin` documenting the active persistence backend.

---

## 3. Historical Chronology Engine (`src/lib/chronology.ts`)

Standard JavaScript `Date` objects cannot represent prehistoric millennia, BCE dates, uncertain spans, or comparative historical chronologies safely.

### Representation Rules
- **Signed Astronomical-Free Year Integer (`year: number`)**:
  - Negative integer = BCE (`-2600` represents `2600 BCE`, `-322` represents `322 BCE`).
  - Positive integer = CE (`320` represents `320 CE`, `1947` represents `1947 CE`).
  - **Year Zero Policy:** There is **no year 0** in the historical proleptic Gregorian/Julian sequence (`1 BCE` is immediately followed by `1 CE`). Both Zod schemas (`src/lib/validation/chronology.ts`) and PostgreSQL `CHECK` constraints (`year <> 0`) enforce this rule. Duration calculations across the BCE/CE boundary subtract 1 year (`ceYear - bceYear - 1`), e.g., `10 BCE` to `10 CE` spans 19 years.
- **Precision & Uncertainty**:
  - `precision`: `'exact' | 'year' | 'decade' | 'century' | 'millennium' | 'circa' | 'range' | 'unknown'`
  - `certainty`: `'well_established' | 'approximate' | 'reconstructed' | 'disputed' | 'traditional'`
  - `uncertaintySpanYears`: optional symmetric/asymmetric margin (`+/-` years).

---

## 4. Visualization & Media Modules

| Module | Library | Data Strategy | Accessibility Fallback |
|---|---|---|---|
| **Interactive Atlas** | `maplibre-gl` | Bundled local GeoJSON physiography (subcontinent coastline, elevation bands, historical rivers) + historical territory/route/site GeoJSON layers; optional OSM/cartographic raster overlay | Keyboard-navigable place & territory table + screen-reader spatial summary |
| **Master Timeline** | `d3` | Client-rendered SVG with dynamic BCE/CE scale, 12 thematic tracks, zoom/brush, and India-vs-World comparison bands | Synchronized tabular chronology view & keyboard track filters |
| **Knowledge Graph** | `cytoscape` | Interactive node-edge graph built from `entities` & `relationships`, edge certainty/citation badges, depth selector | Accessible relationship list with citations and entity links |
| **Archival Plate Viewer** | `openseadragon` | High-resolution zoom/pan supporting both external IIIF Image API `info.json` endpoints and local deep-zoom/archival plates | High-contrast text transcription, transliteration, and alt descriptions |

---

## 5. Standards & Linked Open Data Readiness

Every permanent entity resolves via `/id/[permanentId]` and canonical `/encyclopedia/[slug]` and exposes:
- **JSON-LD (`application/ld+json`)**: Embedded `<script type="application/ld+json">` using `schema.org` + CIDOC-CRM mappings (`E21_Person`, `E53_Place`, `E5_Event`, `E22_Human-Made_Object`, `E74_Group`).
- **IIIF Manifest Endpoint (`/api/iiif/[slug]/manifest.json`)**: Standards-compliant IIIF Presentation v3 JSON manifest for museum objects and primary source documents.
- **TEI-XML Export/Import (`/api/archive/[slug]/tei`)**: Structural mapping of inscriptions and manuscripts (`<TEI>`, `<teiHeader>`, `<text>`, `<div type="edition">`, `<div type="translation">`).
- **GeoJSON Export (`/api/atlas/geojson`)**: Exportable feature collection with certainty properties.

---

## 6. Security, Privacy & Feature Flags

- **No Secret Exposure:** Only `NEXT_PUBLIC_*` keys reach client bundles; service role keys stay in Node server runtime.
- **Validation:** Every API mutation validates payloads with Zod schemas before persistence.
- **Moderation Barrier:** Public `/contribute` submissions enter `status: 'draft'` / `'source_verification'` and never enter the verified public encyclopedia until promoted by an authorized reviewer/editor.
- **AI Research Assistant:** Controlled by `NEXT_PUBLIC_ENABLE_AI_ASSISTANT=false`. Disabled by default until connected to a deterministic citation-grounded RAG backend; UI clearly states why it is offline rather than simulating answers.
