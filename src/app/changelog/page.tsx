import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Project Changelog",
  description:
    "Versioned release notes documenting newly ingested museum collections, gazetteer verification, historical coverage expansions, and editorial safeguards.",
  alternates: { canonical: "/changelog" },
  openGraph: {
    title: "Project Changelog | ITIHASA",
    description:
      "Track verified museum imports, gazetteer authority links, and public platform milestones.",
  },
};

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-[980px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Project Changelog" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Public Release History
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Project Changelog
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-ink-muted)]">
          Every major addition to the curated collection is versioned alongside its repository references, image licensing checks, and verification scope.
        </p>
      </div>

      <div className="space-y-8">
        <article className="archival-surface p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 text-xs uppercase tracking-widest text-[var(--text-ink-muted)]">
            <span className="font-semibold text-[var(--accent-forest)]">
              Edition 0.5 · Historical Atlas, Data Infrastructure &amp; Discovery
            </span>
            <span>December 2026</span>
          </div>
          <h2 className="font-editorial text-3xl font-semibold">
            350-Record Balanced Atlas, City Stratigraphy, Ingestion Engine &amp; Discovery 2.0
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-ink)]">
            <li>
              Launched modular institutional ingestion engine (<code>src/lib/ingestion/engine.ts</code>, <code>processor.ts</code>) with 7 reusable adapters (<strong>Cleveland Museum of Art</strong>, <strong>Met Open Access</strong>, <strong>Wikimedia Commons</strong>, <strong>Internet Archive</strong>, <strong>Pleiades</strong>, <strong>Wikidata</strong>, and <strong>V&amp;A</strong>) preserving raw provenance, strict open-license checks, non-zero BCE/CE normalization, script detection, duplicate checks, and explicit <code>imported</code> staging flags without auto-publishing unreviewed imports.
            </li>
            <li>
              Expanded balanced subcontinental coverage to <strong>350 verified entities</strong>, <strong>271 cited sources</strong>, <strong>223 knowledge-graph edges</strong>, and <strong>52 mapped historical sites</strong> across Amaravati, Warangal, Ranchi/Chotanagpur, Patan (Rani ki Vav), Kathmandu (Licchavi–Malla), Kochi, Mandla (Gondwana), Naneghat, Dhauli, Banbhore (Debal), Lahore, Mahasthangarh, Sonargaon, Kavaratti (Lakshadweep), Kandy, and Kangla Fort (Manipur).
            </li>
            <li>
              Upgraded <strong>Interactive Historical Atlas 2.0</strong> (<code>/atlas</code>) with boundary methodology &amp; supporting evidence on every territory polygon, time-travel playback (<code>1x / 2x / 4x</code> and Previous/Next era stepping without Year Zero), fine-grained historical/epigraphic layer toggles, MapLibre point clustering, synchronized side-by-side / wipe comparison with period delta summaries, and contextual Nearby Place distance lookups.
            </li>
            <li>
              Introduced the dedicated <strong>Historical City Explorer</strong> (<code>/cities</code>, <code>/cities/[slug]</code>) linking historical names across periods, founding/archaeological stratigraphy, overlapping regional polities, nearby monuments, artifacts, and Atlas focus views.
            </li>
            <li>
              Shipped <strong>Trade &amp; Global Connections 2.0</strong> (<code>/world/[slug]</code>), <strong>Knowledge Graph 2.0</strong> (<code>/research</code>: 1-hop vs 2-hop traversal &amp; filters), <strong>Dynastic &amp; Genealogical Explorer 2.0</strong> (<code>/dynasties</code> separating biological/marital alliances from political and disputed succession), <strong>Universal Search 2.0</strong> (deterministic query parser + polity/source filters), <strong>BibTeX &amp; CSL-JSON</strong> citation exports, the <strong>Centralized Media Registry</strong> (<code>/api/media</code>), transparent <strong>Coverage Matrix Dashboard</strong>, and PostgreSQL staging migration <code>0005_edition05_statuses_and_staging.sql</code>.
            </li>
          </ul>
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
            <Link href="/atlas" className="hover:underline">Open Atlas 2.0 →</Link>
            <Link href="/cities" className="hover:underline">Explore Historical Cities →</Link>
            <Link href="/research#coverage" className="hover:underline">Inspect Coverage Matrix →</Link>
            <Link href="/dynasties" className="hover:underline">Explore Dynastic Lineages →</Link>
          </div>
        </article>

        <article className="archival-surface p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 text-xs uppercase tracking-widest text-[var(--text-ink-muted)]">
            <span className="font-semibold text-[var(--accent-forest)]">
              Edition 0.4 · Historical Depth &amp; Discovery
            </span>
            <span>December 2026</span>
          </div>
          <h2 className="font-editorial text-3xl font-semibold">
            335-Record Subcontinental Corpus, Open Documentary Media &amp; PostGIS Readiness
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-ink)]">
            <li>
              Expanded the verified historical corpus from 79 to <strong>335 published records</strong> across <strong>268 cited sources</strong>, eliminating all 10 empty entity types by adding foundational traditions, languages, philosophies, medical manuscripts (<em>Sushruta Samhita</em>), mathematical milestones, guilds, and regional sites.
            </li>
            <li>
              Built repeatable open-access pipelines for <strong>Cleveland Museum of Art CC0</strong>, <strong>Wikimedia Commons</strong>, and <strong>Pleiades Historical Gazetteer</strong>, bringing verified visual records to <strong>275 entities</strong> (269 with open-license documentary photographs and complete item-level attribution).
            </li>
            <li>
              Closed critical regional and chronological gaps including Attirampakkam Lower Paleolithic terraces, Inamgaon Chalcolithic village, Rakhigarhi, Arikamedu (Podouke), Sanchi, Sarnath, Bodh Gaya, Kanchipuram, Khajuraho, Kamakhya, Tabo Monastery, Martand Sun Temple, Konark, Elephanta, Shravanabelagola, Anuradhapura, Polonnaruwa, and the 1194 CE Maldivian <em>Isdhoo Loamaafaanu</em> charter.
            </li>
            <li>
              Expanded cited Knowledge Graph links to <strong>204 verified connections</strong> and added a unified <strong>Connected Museum Objects, Sites &amp; Records</strong> explorer across encyclopedia, museum, and archive detail pages.
            </li>
            <li>
              Simplified scholarly jargon across public interfaces, added live header search suggestions, verification-tier and photo filters, &ldquo;Surprise Historical Record&rdquo; discovery, full PostgreSQL + PostGIS RLS migrations (<code>0004_public_read_and_postgis_rpcs.sql</code>), geodesic/PostGIS proximity API (<code>/api/atlas/nearby</code>), transactional SQL exporter, and comprehensive corpus integrity audits.
            </li>
          </ul>
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
            <Link href="/search?hasMedia=true" className="hover:underline">Search Illustrated Records →</Link>
            <Link href="/research" className="hover:underline">Inspect 204 Graph Connections →</Link>
            <Link href="/archive/isdhoo-loamaafaanu" className="hover:underline">Read Isdhoo Loamaafaanu →</Link>
          </div>
        </article>

        <article className="archival-surface p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 text-xs uppercase tracking-widest text-[var(--text-ink-muted)]">
            <span className="font-semibold text-[var(--accent-forest)]">
              Edition 0.3 · Subcontinental Expansion &amp; Institutional Open Access
            </span>
            <span>December 2026</span>
          </div>
          <h2 className="font-editorial text-3xl font-semibold">
            Cleveland Museum of Art Open Access Collection &amp; Gazetteer Provenance
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-ink)]">
            <li>
              Added 11 CC0 public-domain artifacts from <strong>The Cleveland Museum of Art</strong> via an automated open-access ingestion script, bringing museum holdings to coins (Kushan King Huvishka gold), sculptures (Kashmir Padmapani bronze, Kurkihar Pala Akshobhya), manuscripts (dated 1119 CE Vikramashila Prajnaparamita, Gujarat Kalpa-sutra, Allahabad <em>Mir&apos;at al-quds</em>), architectural sandstone reliefs (Bharhut), Shunga gold repoussé jewelry, arms, Kashmiri shawl weaving, and an 1878 Trichinopoly photograph.
            </li>
            <li>
              Expanded historical coverage across Mahajanapadas (Magadha, Vajji Confederation), Indo-Greeks (Menander I), Pallavas, Badami Chalukyas, Rashtrakutas &amp; Ellora, Palas, Pandyas, Bahmani &amp; Deccan Sultanates, Mewar Rajputs, Muziris (Pattanam), Birsa Munda&apos;s Ulgulan, and the 1951–56 democratic transition.
            </li>
            <li>
              Linked atlas coordinates across core sites (Pataliputra, Mehrgarh, Taxila, Mohenjo-daro, Nalanda, Ajanta, Muziris, Bhimbetka, Brihadisvara, Fatehpur Sikri, Raigad) directly to verified <strong>Pleiades Historical Gazetteer</strong>, <strong>UNESCO World Heritage</strong>, and <strong>Wikidata</strong> authority records, adding Pala, Delhi Sultanate, and Deccan territory overlays.
            </li>
            <li>
              Formalized public review-tier distinction between unreleased drafts, editorially source-checked records, and independently peer-reviewed dossiers across Encyclopedia pages and filters.
            </li>
          </ul>
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
            <Link href="/museum" className="hover:underline">Browse Digital Museum →</Link>
            <Link href="/encyclopedia?tier=source_checked" className="hover:underline">Inspect Source-Checked Entries →</Link>
            <Link href="/atlas?place=pataliputra&year=-256" className="hover:underline">Locate Pataliputra on Atlas →</Link>
          </div>
        </article>

        <article className="archival-surface p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 text-xs uppercase tracking-widest text-[var(--text-ink-muted)]">
            <span className="font-semibold text-[var(--accent-terracotta)]">
              Edition 0.2 · Museum Catalogue Edition
            </span>
            <span>Curated Milestone</span>
          </div>
          <h2 className="font-editorial text-3xl font-semibold">
            Metropolitan Museum Open Access Plates &amp; Subcontinental UNESCO Sites
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-ink)]">
            Integrated five public-domain Indian art holdings from The Metropolitan Museum of Art (Chola Nataraja, Gandhara Standing Buddha, Shah Jahan album leaf, Jahangir painting folio, Kalighat Narasimha) with accession numbers, dimensions, and CC0 provenance, alongside eight site entries across Kashmir, Nepal, Gujarat, Bangladesh, Assam, Afghanistan, Sri Lanka, and the Maldives.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wider text-[var(--accent-forest)]">
            <Link href="/museum/met-nataraja" className="hover:underline">Inspect Shiva as Lord of Dance →</Link>
            <Link href="/archive/ashoka-major-rock-edict-xiii" className="hover:underline">Read Rock Edict XIII →</Link>
          </div>
        </article>
      </div>

      <div className="flex flex-wrap gap-4 border-t border-[var(--border-hairline)] pt-6 text-sm">
        <Link href="/roadmap" className="font-semibold text-[var(--accent-forest)] underline">
          Read the Development Roadmap →
        </Link>
        <Link href="/about" className="text-[var(--text-ink-muted)] hover:underline">
          Editorial Policy &amp; Verification Tiers
        </Link>
      </div>
    </div>
  );
}
