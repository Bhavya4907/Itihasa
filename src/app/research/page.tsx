import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { KnowledgeGraphClient } from "@/components/explorers/KnowledgeGraphClient";
import { CoverageMatrixPanel } from "@/components/explorers/CoverageMatrixPanel";
import { computeCoverageMatrix } from "@/lib/coverage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Research Infrastructure & Bibliography",
  description:
    "Inspect cited entity relationships, primary bibliographies, archival standards, and epistemic guidelines across South Asian historical records.",
  alternates: { canonical: "/research" },
};

export default async function ResearchPage({
  searchParams,
}: {
  searchParams: Promise<{ focus?: string }>;
}) {
  const sp = await searchParams;
  const entities = await getAllEntities();
  const catalog = getStaticCatalogData();
  const coverageReport = computeCoverageMatrix(
    entities,
    catalog.sources,
    catalog.territories,
    catalog.relationships
  );

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div>
        <Breadcrumbs items={[{ label: "Research Infrastructure" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Connected Records · Verified Bibliography · Research Standards
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Historical Research &amp; Sources
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Explore cited connections across rulers, places, inscriptions, and museum objects, consult primary and scholarly books, export open datasets, and review how we handle historical certainty.
        </p>
      </div>

      {/* Knowledge Graph */}
      <section id="graph">
        <KnowledgeGraphClient
          entities={entities}
          relationships={catalog.relationships}
          sources={catalog.sources}
          focusSlug={sp.focus}
        />
      </section>

      {/* Coverage Matrix & Transparency Audit */}
      <CoverageMatrixPanel report={coverageReport} />

      {/* AI Historical Research Assistant (Explicitly Held Offline Until Citation-Verified RAG Exists) */}
      <section id="assistant" className="archival-surface p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              Planned Research Capability · Integrity Guardrail
            </p>
            <h2 className="font-editorial text-2xl font-semibold">
              AI Historical Research Assistant (Intentionally Disabled)
            </h2>
          </div>
          <span className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-3 py-1 text-xs uppercase tracking-wider text-[var(--text-ink-muted)]">
            {siteConfig.enableAiAssistant ? "Active in sandbox" : "Status: Held Offline by Policy"}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-[var(--text-ink-muted)]">
          Following ITIHASA&apos;s research safeguards, the automated research assistant stays offline until connected directly to verified primary sources with page-level citations so it never invents references, coordinates, or historical claims.
        </p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
          {[
            "Must retrieve exclusively from verified ITIHASA primary & secondary records",
            "Must display page-level citations and direct links to original archive documents",
            "Must distinguish corroborated evidence from scholarly hypotheses and uncertainty gaps",
          ].map((rule) => (
            <div key={rule} className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3">
              {rule}
            </div>
          ))}
        </div>
      </section>

      {/* Master Bibliography */}
      <section className="archival-surface p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-editorial text-3xl font-semibold">
            Verified Primary &amp; Secondary Bibliography ({catalog.sources.length})
          </h2>
          <Link
            href="/debates"
            className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline"
          >
            Inspect Historiographical Debates →
          </Link>
        </div>

        <ol className="space-y-3 border-l-2 border-[var(--accent-sandstone)] pl-4 text-sm">
          {catalog.sources.map((src) => (
            <li key={src.id}>
              <p className="font-medium text-[var(--text-ink)]">{src.citationFormatted}</p>
              <p className="text-xs uppercase tracking-wider text-[var(--text-ink-muted)]">
                Kind: {src.sourceKind.replaceAll("_", " ")}
                {src.repository ? ` · Repository: ${src.repository}` : ""}
                {src.license ? ` · License: ${src.license}` : ""}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
