import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getActiveDataMode } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const dynamic = "force-dynamic";

const INSTITUTIONAL_REPOSITORIES = [
  "Archaeological Survey of India (ASI) — Excavation & Epigraphia Indica Series",
  "National Archives of India (NAI / Abhilekh Patala)",
  "Digital South Asia Library (DSAL)",
  "DHARMA Epigraphic Database & Siddham Script Corpus",
  "British Library Endangered Archives & Open Collections",
  "Europeana Cultural Heritage API",
  "Wikimedia Commons & Wikidata Linked Open Identifiers",
  "OpenHistoricalMap & Natural Earth Physiography",
  "Internet Archive Public-Domain South Asian Publications",
];

export default function AboutPage() {
  const dataMode = getActiveDataMode();

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div>
        <Breadcrumbs items={[{ label: "About & Editorial Policy" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Project Charter &amp; Methodology
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          About {siteConfig.name}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-ink-muted)]">
          {siteConfig.tagline} — an expandable, evidence-grounded digital infrastructure for the history and cultural heritage of the Indian subcontinent.
        </p>
      </div>

      <section className="archival-surface p-6 space-y-3">
        <h2 className="font-editorial text-2xl font-semibold">
          Active Runtime &amp; Storage Architecture
        </h2>
        <p className="text-sm leading-relaxed">
          Current runtime mode:{" "}
          <strong className="text-[var(--accent-forest)]">
            {dataMode === "supabase"
              ? "Connected Supabase PostgreSQL + PostGIS Mode"
              : "Documented Local Development Mode (verified seed corpus + .local-data/ file-backed mutations)"}
          </strong>
          . Branding tokens are centralized in <code>src/config/site.ts</code> and environment variables so the platform can be renamed cleanly without architectural rewrites.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-editorial text-3xl font-semibold">
          Historical Editorial Principles
        </h2>
        <div className="grid gap-4 md:grid-cols-2 text-sm">
          {[
            {
              title: "No Modern Borders on Antiquity",
              body: "Ancient civilizations and pre-modern polities are mapped across historical watersheds and corridors covering present-day India, Pakistan, Bangladesh, Nepal, Bhutan, Sri Lanka, Afghanistan, and Maldives without anachronistic national borders.",
            },
            {
              title: "Explicit Date & Boundary Certainty",
              body: "Negative BCE and positive CE integers eliminate Year Zero off-by-one errors. Maps visually separate well-established, approximate, reconstructed, and disputed extents.",
            },
            {
              title: "Primary Evidence vs. Interpretation",
              body: "Assertions distinguish primary epigraphic, numismatic, and archaeological sources from secondary scholarly synthesis and cultural traditions.",
            },
            {
              title: "Proportional Historiography",
              body: "Debated topics state mainstream academic consensus clearly while documenting credible counter-arguments and remaining gaps in evidence.",
            },
          ].map((item) => (
            <div key={item.title} className="archival-surface p-5 space-y-1.5">
              <h3 className="font-editorial text-xl font-semibold">{item.title}</h3>
              <p className="text-xs leading-relaxed text-[var(--text-ink-muted)]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="archival-surface p-6 space-y-4">
        <h2 className="font-editorial text-2xl font-semibold">
          Multilingual &amp; Multiscript Support Matrix ({siteConfig.supportedLocales.length} Languages)
        </h2>
        <p className="text-xs text-[var(--text-ink-muted)]">
          Native scripts—including right-to-left Urdu/Arabic and classical Pali/Prakrit/Brahmi specimens—are preserved directly alongside IAST/romanized transliterations.
        </p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          {siteConfig.supportedLocales.map((loc) => (
            <div key={loc.code} className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3">
              <strong className="block">{loc.label} ({loc.nativeLabel})</strong>
              <span className="text-[var(--text-ink-muted)]">
                {loc.script} · {loc.dir.toUpperCase()} · {loc.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="archival-surface p-6 space-y-3">
        <h2 className="font-editorial text-2xl font-semibold">
          Target Institutional Data Partners &amp; Open Repositories
        </h2>
        <ul className="list-disc pl-5 text-sm space-y-1 text-[var(--text-ink-muted)]">
          {INSTITUTIONAL_REPOSITORIES.map((repo) => (
            <li key={repo}>{repo}</li>
          ))}
        </ul>
        <div className="pt-3 flex flex-wrap gap-3 text-xs">
          <Link href="/admin" className="bg-[var(--accent-forest)] px-4 py-2 font-semibold uppercase tracking-wider text-[#FAF8F3]">
            Open Ingestion &amp; Editorial Desk →
          </Link>
          <Link href="/api/export?format=json" className="border border-[var(--border-strong)] px-4 py-2 uppercase tracking-wider">
            Download Full JSON Export
          </Link>
        </div>
      </section>
    </div>
  );
}
