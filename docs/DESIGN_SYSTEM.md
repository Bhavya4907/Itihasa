# Design System — ITIHASA

## 1. Aesthetic Direction

ITIHASA combines the authority of an international museum catalog, the analytical precision of a research library, and the editorial poise of a broadsheet publication.

### Explicit Anti-Patterns
- No neon gradients, glassmorphism blur layers, or generic SaaS metric cards.
- No heavy rounded pill cards (`rounded-3xl`) or playful icon clutter.
- No stereotypical ornamental motifs, excessive gold borders, or saffron saturation.
- No AI-generated imagery presented as historical evidence.

---

## 2. Color System (Light & Dark Reading Modes)

### Light Reading Mode (Default Archival Paper)
| Token | Hex | Usage |
|---|---|---|
| `--bg-parchment` | `#F4EFE5` | Primary page canvas, warm museum paper surface |
| `--bg-ivory` | `#FAF8F3` | Elevated plates, encyclopedia infoboxes, reading surfaces |
| `--bg-sandstone-wash` | `#ECE4D3` | Subtle table stripes, secondary callouts, inset boxes |
| `--text-ink` | `#242321` | Primary body copy, headings, high-contrast ink |
| `--text-ink-muted` | `#57534B` | Captions, metadata labels, citation numbers (WCAG AA on Ivory/Parchment) |
| `--accent-sandstone` | `#CCB78D` | Hairline dividers, timeline rules, subtle archival badges |
| `--accent-terracotta` | `#9C583E` | Primary editorial accent, active nav underline, primary source tags |
| `--accent-forest` | `#333F34` | Secondary scholarly accent, verified badges, cartographic highlights |
| `--border-hairline` | `rgba(36, 35, 33, 0.14)` | Crisp 1px rules structuring the grid |

### Dark Reading Mode (Low-Glare Archival Slate)
| Token | Hex | Usage |
|---|---|---|
| `--bg-parchment` | `#181715` | Primary dark reading canvas |
| `--bg-ivory` | `#211F1C` | Elevated reading surface / infoboxes |
| `--bg-sandstone-wash` | `#2A2723` | Inset blocks, table stripes |
| `--text-ink` | `#EFE9DC` | Warm archival cream body & heading ink |
| `--text-ink-muted` | `#B7AFA0` | Captions & secondary metadata |
| `--accent-sandstone` | `#9A855C` | Subtle rules & structural borders |
| `--accent-terracotta` | `#C97E62` | Accessible warm terracotta accent on dark ground |
| `--accent-forest` | `#7E9A82` | Verified status & atlas accent |

### Cartographic & Epistemic Certainty Palette
- **Well-established:** Solid Forest `#333F34` / `#7E9A82` line, subtle fill
- **Approximate:** Dashed Sandstone/Terracotta `#9C583E` boundary
- **Reconstructed:** Dotted Slate-Terracotta `#8C6A4A` pattern
- **Disputed:** Hatched/double-dashed muted Crimson-Ochre `#8B3A2E` boundary with mandatory scholarly note

---

## 3. Typography & Scripts

| Role | Font Family | Source & License | Scale & Tracking |
|---|---|---|---|
| **Editorial Headings** | `Cormorant Garamond` | Google Fonts / SIL OFL 1.1 | H1: `clamp(2.25rem, 4vw, 3.75rem)`, line-height `1.08`, weight 500–600 |
| **UI & Long-form Body** | `Inter` | Google Fonts / SIL OFL 1.1 | Body: `1rem` (`16px`), line-height `1.65`; UI metadata: `0.8125rem` (`13px`) |
| **Devanagari / Sanskrit / Hindi / Marathi / Pali / Prakrit** | `Noto Serif Devanagari` & `Noto Sans Devanagari` | Google Fonts / SIL OFL 1.1 | Matched x-height via CSS font fallback |
| **Tamil** | `Noto Sans Tamil` | Google Fonts / SIL OFL 1.1 | Native glyph integrity |
| **Bengali / Assamese** | `Noto Sans Bengali` | Google Fonts / SIL OFL 1.1 | Native glyph integrity |
| **Urdu (RTL)** | `Noto Nastaliq Urdu` | Google Fonts / SIL OFL 1.1 | `dir="rtl"`, generous line-height `2.1` |

---

## 4. Layout & Surface Geometry

- **Container Width:** Max `1380px` editorial grid with `1.25rem`–`2.5rem` side gutters; long-form prose capped at `68ch` for optimal reading comfort.
- **Border Radius:** Strictly restrained (`0px`–`4px`) matching museum placards and broadsheet layout rather than SaaS rounded containers (`12px+`).
- **Elevation:** Structural `1px` borders (`--border-hairline`) and tonal surface transitions (`Parchment` <-> `Ivory`) rather than drop-shadows.
- **Motion:** Subtle, restrained opacity and hair-rule transitions (`180ms–260ms cubic-bezier(0.22, 1, 0.36, 1)`); completely disabled when `prefers-reduced-motion: reduce` is active.

---

## 5. Accessibility (WCAG 2.2 AA)

- Minimum `4.5:1` contrast ratio for body text and `3:1` for large headings and interactive borders.
- Skip-to-content navigation link at top of DOM.
- Visible `2px solid var(--accent-terracotta)` focus ring with `2px` offset.
- Full keyboard controls for timeline tracks, atlas layers, tabs, modals, and OpenSeadragon controls.
- Non-visual data tables paired with every map, timeline, and knowledge graph.
