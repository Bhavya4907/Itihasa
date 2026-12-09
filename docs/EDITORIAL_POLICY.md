# Historical Editorial & Data Ingestion Policy — ITIHASA

## 1. Epistemic & Scholarly Standards

ITIHASA treats historical knowledge as an evidence-grounded, continuously audited record rather than a static narrative.

### Mandatory Rules
1. **Primary vs. Secondary Separation:** Every factual claim distinguishes primary epigraphic, numismatic, archaeological, or textual evidence from modern scholarly synthesis.
2. **Citation Granularity:** Sources must include work title, author/editor, publication year, and specific folio, inscription number, or page range whenever documented.
3. **Chronological & Spatial Humility:**
   - Uncertain dates are labeled explicitly (`circa`, `range`, `disputed`, `unknown`) and never silently rounded to exact years.
   - Historical polity maps distinguish **well-established**, **approximate**, **reconstructed**, and **disputed** extents; fabricated sharp borders are forbidden.
   - Present-day national boundaries are never projected onto ancient or medieval societies.
4. **Proportional Representation & Debates:**
   - Where historians disagree (e.g., Harappan decline drivers, dating of early Sangam strata, Samudragupta's northern frontier, colonial land-revenue impact), competing peer-reviewed interpretations are documented side-by-side.
   - Unsubstantiated pseudo-historical claims are never presented with false equivalence alongside mainstream archaeological and textual evidence.
5. **Respectful Distinction of Tradition & History:** Literary epics, oral traditions, and religious texts are preserved as vital cultural and historical sources while clearly distinguishing devotional/legendary traditions from corroborated archaeological or datable historical evidence.
6. **Inclusive Regional & Social Scope:** Records intentionally elevate South Indian, Northeastern, Himalayan, Deccan, island, tribal, agrarian, mercantile, artisan, and women's histories alongside imperial dynastic narratives.
7. **Zero Fabricated Media or References:** No synthetic AI illustrations may masquerade as archival photographs, inscriptions, or artifacts. Every imported image must retain verifiable rights and attribution metadata.

---

## 2. Editorial Review Workflow

All substantive records and public contributions move through an auditable 5-stage state machine:

```
[Draft] --> [Source Verification] --> [Editorial Review] --> [Published] --> [Revision / Audit]
```

- **Draft:** Initial author or contributor submission; hidden from canonical public search (visible in contributor workspace and admin queue).
- **Source Verification:** Automated & human checks verifying citations, date integrity (no year zero), license validity, and duplicate detection against existing `entities` and `entity_names`.
- **Editorial Review:** Subject-matter review assessing neutrality, certainty classification, and balanced historiography.
- **Published:** Assigned a permanent ID (`ITH-<TYPE>-<NUM>`), listed in public indexes, sitemaps, and Linked Open Data endpoints.
- **Revision:** Any subsequent change creates an immutable `revisions` snapshot without overwriting historical provenance.

---

## 3. Data Ingestion Policy & Supported Formats

### Eligible External Repositories (Subject to License Verification)
- **Epigraphic & Textual:** DHARMA Project, Siddham, Digital South Asia Library (DSAL), Internet Archive, Wikimedia Commons, Wikidata.
- **Archival & Museum:** Archaeological Survey of India (ASI) open reports, National Archives of India (Abhilekh Patala) public metadata, British Library Endangered Archives / open collections, Europeana.
- **Geospatial:** OpenHistoricalMap, Natural Earth (physiographic base layers), scholarly gazetteers.

### License & Attribution Requirements
- Only **Public Domain (PDM / CC0)**, **CC BY**, **CC BY-SA**, or explicitly licensed institutional records may be republished.
- Every imported record stores `source_repository`, `original_identifier`, `license_code`, `attribution_line`, and `imported_at`.

### Ingestion Formats (`src/lib/ingestion/`)
1. **JSON:** Structured arrays/objects validated against Zod entity schemas.
2. **CSV:** Tabular batch records with header mapping and row-level validation errors.
3. **GeoJSON:** `FeatureCollection` polygons/lines/points with mandatory `certainty` and `start_year`/`end_year` properties.
4. **XML / TEI-XML:** TEI P5 scholarly texts (`<teiHeader>`, `<titleStmt>`, `<sourceDesc>`, `<text>`, `<body>`) mapped cleanly into `documents`, `inscriptions`, and `manuscripts`.
