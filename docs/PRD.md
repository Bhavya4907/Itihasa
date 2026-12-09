# Product Requirements Document (PRD) — ITIHASA

> **Working Project Name:** ITIHASA — *The Digital Encyclopedia of Indian Civilization*  
> **Brand Configurability:** All brand titles, taglines, domain references, and institutional labels are centralized in `src/config/site.ts` and environment overrides (`NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_SITE_TAGLINE`) so the platform can be renamed or white-labeled without code refactoring.

---

## 1. Product Vision

ITIHASA is an interconnected, evidence-based digital infrastructure for documenting, preserving, visualizing, and exploring the history and cultural heritage of the Indian subcontinent—from prehistoric human settlement to contemporary history.

Rather than functioning as a generic educational blog or static marketing portal, ITIHASA integrates:

- **Linked historical encyclopedia** with permanent entity identifiers and citations.
- **Interactive historical cartography** using historical boundaries with explicit certainty grading (`well_established`, `approximate`, `reconstructed`, `disputed`).
- **Multi-track chronological visualization** comparing parallel historical developments across regions and global contexts.
- **Digital museum and archival library** with zoomable high-resolution plate inspection (IIIF-ready) and multi-script original document transcriptions, transliterations, translations, and commentary.
- **Historiography & debate index** that represents scholarly consensus proportionately while making evidence gaps explicit.
- **Research & editorial infrastructure** supporting structured data ingestion (JSON, CSV, GeoJSON, XML/TEI-XML), knowledge-graph exploration, public contribution moderation, and full dataset export.

---

## 2. Target Audiences

| Audience | Core Needs | Primary Modules |
|---|---|---|
| **Students & Educators** | Accessible historical synthesis, structured learning paths, primary-source exercises, flashcards, bilingual terminology | Encyclopedia, Timeline, Education, Glossary |
| **Academic Researchers & Historians** | Permanent entity URIs, page-level citations, TEI/IIIF compatibility, uncertainty tracking, historiography comparisons, dataset export | Archive, Debates, Knowledge Graph, Research |
| **Museum Curators & Archivists** | Provenance records, accession metadata, rights attribution, zoomable plates, multi-language indexing | Digital Museum, Collections, Archive |
| **Travelers & Heritage Enthusiasts** | Historical vs modern place names, coordinates, architectural context, conservation status | Historical Atlas, Places Directory |
| **Developers & Digital Humanists** | Structured JSON/GeoJSON/JSON-LD export, normalized entity graph, ingestion pipelines | API, Knowledge Graph, Admin/Export |
| **Curious Readers** | Editorial storytelling, thematic exhibitions, visual exploration by era, region, or topic | Homepage, Stories, Exhibitions, Culture |

---

## 3. Historical & Geographical Scope

### Chronological Horizon
Prehistoric & Paleolithic sites through Neolithic/Chalcolithic cultures, Indus Valley Civilization, Vedic period, Mahajanapadas, Mauryan Empire, Indo-Greek kingdoms, Shungas/Kanvas, Satavahanas, Kushans, Sangam-era societies, Gupta Empire, Vakatakas, Pallavas, Chalukyas, Rashtrakutas, Palas, Gurjara-Pratiharas, Cholas, Pandyas, Rajput kingdoms, Delhi Sultanate, Ahom Kingdom, Vijayanagara Empire, Bahmani & Deccan Sultanates, Mughal Empire, Maratha Confederacy, Sikh Empire, regional kingdoms & princely states, European trading companies, Colonial India, Independence movements, Partition, Post-independence history, and Contemporary history.

### Geographical Principle
Coverage encompasses the entire historical subcontinent—including Northeast India, southern India, Himalayan zones, central India, the Deccan, islands, tribal regions, and historically connected territories in present-day Pakistan, Bangladesh, Nepal, Bhutan, Sri Lanka, Afghanistan, and the Maldives.

**Core Spatial Rule:** Present-day national borders are **never** imposed onto ancient or medieval polities as historical boundaries. Modern reference overlays (when displayed) are visually separated from historical territory layers.

---

## 4. Functional Module Specifications

1. **Homepage (`/`)**: 17-section deep discovery portal (Hero, Universal Search, Overview Timeline, Explore by Era, Explore by Region, Featured Civilizations, Featured Figures, Object of the Day, Historical Event of the Day, Atlas Preview, Recently Documented Discoveries, Featured Essays, Digital Museum Preview, Explore by Topic, Primary Source Collections, Recently Updated Records, Contribution & Research).
2. **Interactive Historical Atlas (`/atlas`)**: MapLibre GL JS vector/GeoJSON explorer with BCE/CE time slider, certainty-coded territory polygons, ancient/modern place names, archaeological sites, forts/monuments, rivers, trade & migration routes, maritime networks, period comparison split/overlay mode, entity inspection drawer, legend, and fullscreen mode.
3. **Master Historical Timeline (`/timeline`)**: D3-driven 12-track parallel timeline (Political, Social, Religion & Philosophy, Scientific Developments, Architecture, Literature, Economics & Trade, Art & Culture, Language Development, Technological Developments, Environmental History, Global Historical Events) with date-range & uncertainty indicators, filtering, and India-vs-World synchronization.
4. **Historical Encyclopedia (`/encyclopedia`, `/encyclopedia/[slug]`, `/civilizations`, `/dynasties`, `/people`, `/places`, `/events`)**: Permanent IDs, overview, infobox, background, chronology, geography, gallery, primary sources, interpretations, related entities, citations/bibliography, uncertainty register, and revision log.
5. **Digital Museum (`/museum`, `/museum/[slug]`, `/collections`)**: Artifact catalog across 15 object categories, material/dimensions/accession/rights metadata, OpenSeadragon zoomable viewer (IIIF-ready), 3D/virtual exhibition extension hooks.
6. **Primary Source Archive (`/archive`, `/archive/[slug]`)**: Multi-script documents (inscriptions, copper plates, manuscripts, traveler accounts, treaties, gazetteers, etc.) with side-by-side original plate/facsimile, native script transcription, IAST/romanized transliteration, translation, commentary, and provenance.
7. **Historical Places & People Explorers (`/places`, `/people`, `/dynasties`)**: Place coordinates, ancient/modern aliases, conservation notes; non-elite and elite biographies, interactive succession/genealogy diagrams.
8. **Culture & Civilization (`/culture`, `/culture/[slug]`)**: 24 thematic domains explored across region and period.
9. **India & the World (`/world`, `/world/[slug]`)**: Cross-regional networks connecting the subcontinent with Ancient Greece, Rome, Persia, Mesopotamia, Central Asia, China, Tibet, Japan, Southeast Asia, Arabian Peninsula, East Africa, and Europe.
10. **Stories & Exhibitions (`/stories`, `/stories/[slug]`, `/exhibitions`, `/exhibitions/[slug]`)**: Editorial visual essays with scroll-linked sections, embedded maps, timelines, image comparisons, and database-linked object/source cards.
11. **Historical Debates & Historiography (`/debates`, `/debates/[slug]`, `/research`)**: Proportional representation of academic consensus, unresolved chronology, colonial vs regional historiography, and evidence gaps.
12. **Universal Search (`/search`)**: Search by name, alternate spelling, historical/modern name, region, year, dynasty, period, topic, language, source, or object type with fuzzy tolerance, grouped results, and filters.
13. **Knowledge Graph (`/research#graph` & entity relationship explorer)**: Interactive Cytoscape.js graph showing cited relationships and edge certainty metadata.
14. **Educational Platform (`/education`, `/education/[slug]`)**: Learning paths, source-analysis exercises, interactive quizzes, glossaries, flashcards, and downloadable resource bundles.
15. **AI Historical Research Assistant (`/research#assistant`)**: Disabled by default (`NEXT_PUBLIC_ENABLE_AI_ASSISTANT=false`) until backed by verified retrieval; renders transparent epistemic guardrails.
16. **User & Contributor System (`/contribute`, `/collections`)**: Bookmarks, personal collections, reading history, saved searches, research annotations, correction/submission workflows passing editorial review.
17. **Administration Dashboard (`/admin`)**: Entity/relationship/citation management, structured import adapters (JSON, CSV, GeoJSON, XML/TEI-XML), duplicate detection, incomplete record audit, editorial review state machine, publish/unpublish, and JSON/GeoJSON/CSV dataset export.

---

## 5. Non-Functional Requirements

- **Accessibility:** WCAG 2.2 AA target; full keyboard navigation; semantic HTML landmarks; non-visual tabular alternatives for maps, graphs, and timelines.
- **Internationalization:** English default with native-script preservation (`Devanagari`, `Tamil`, `Bengali`, `Telugu`, `Kannada`, `Malayalam`, `Odia`, `Gujarati`, `Gurmukhi`, `Assamese`, `Urdu` RTL, `Brahmi`/`Pali`/`Prakrit` transliteration).
- **Performance & Security:** Server Components where static/cached, input validation via Zod on all write boundaries, zero leaked private credentials, Supabase RLS policies, and reproducible local development mode.
