import Link from "next/link";
import { REGION_LABELS } from "@/data/seed";
import type { CoverageReport } from "@/lib/coverage";

interface CoverageMatrixPanelProps {
  report: CoverageReport;
}

export function CoverageMatrixPanel({ report }: CoverageMatrixPanelProps) {
  const { totals, byEra, byRegion, emptyEraRegionCells, byVerificationStatus } = report;

  return (
    <section id="coverage" className="archival-surface p-6 space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Transparent Coverage &amp; Source Audit Dashboard
          </p>
          <h2 className="mt-1 font-editorial text-2xl font-semibold">
            Subcontinental Historical Coverage Matrix
          </h2>
        </div>
        <span className="text-xs text-[var(--text-ink-muted)]">
          Honest accounting across {totals.entities} verified records · {emptyEraRegionCells.length} open research gaps
        </span>
      </div>

      {/* Verification & Media Progress KPIs */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 text-xs">
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3.5">
          <p className="uppercase tracking-wider text-[var(--text-ink-muted)]">Total Entities</p>
          <p className="mt-1 font-editorial text-2xl font-semibold">{totals.entities}</p>
          <p className="text-[11px] text-[var(--text-ink-muted)]">
            {totals.sources} sources · {totals.relationships} graph edges
          </p>
        </div>
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3.5">
          <p className="uppercase tracking-wider text-[var(--text-ink-muted)]">Source-Checked</p>
          <p className="mt-1 font-editorial text-2xl font-semibold">{totals.withSourceCheck}</p>
          <p className="text-[11px] text-[var(--text-ink-muted)]">
            {totals.withPageRef} with page-level citations
          </p>
        </div>
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3.5">
          <p className="uppercase tracking-wider text-[var(--text-ink-muted)]">Peer Reviewed</p>
          <p className="mt-1 font-editorial text-2xl font-semibold">{totals.withIndependentReview}</p>
          <p className="text-[11px] text-[var(--text-ink-muted)]">
            Independently audited externally
          </p>
        </div>
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3.5">
          <p className="uppercase tracking-wider text-[var(--text-ink-muted)]">Authentic Photos</p>
          <p className="mt-1 font-editorial text-2xl font-semibold">{totals.withPhotographs}</p>
          <p className="text-[11px] text-[var(--text-ink-muted)]">
            {totals.entities - totals.withMedia} awaiting archival photography
          </p>
        </div>
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3.5">
          <p className="uppercase tracking-wider text-[var(--text-ink-muted)]">Open Era–Region Gaps</p>
          <p className="mt-1 font-editorial text-2xl font-semibold text-[var(--accent-terracotta)]">
            {emptyEraRegionCells.length}
          </p>
          <p className="text-[11px] text-[var(--text-ink-muted)]">
            Periods still needing regional dossiers
          </p>
        </div>
      </div>

      {/* Regions & Eras Breakdown */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
            Coverage by Subcontinent Region (Sorted by Under-Covered First)
          </h3>
          <div className="space-y-2 text-xs">
            {byRegion.map((item) => {
              const pct = Math.min(100, Math.round((item.count / Math.max(1, totals.entities)) * 220));
              return (
                <div key={item.region} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/search?region=${item.region}`}
                      className="font-medium hover:text-[var(--accent-terracotta)] hover:underline"
                    >
                      {REGION_LABELS[item.region] ?? item.region}
                    </Link>
                    <span className="font-mono text-[var(--text-ink-muted)]">{item.count}</span>
                  </div>
                  <div className="h-1.5 w-full bg-[var(--bg-parchment)]">
                    <div
                      className={`h-full ${
                        item.count < 15 ? "bg-[var(--accent-terracotta)]" : "bg-[var(--accent-forest)]"
                      }`}
                      style={{ width: `${Math.max(4, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
            Coverage Across Chronological Eras
          </h3>
          <div className="space-y-2 text-xs">
            {byEra.map((era) => {
              const pct = Math.min(100, Math.round((era.count / Math.max(1, totals.entities)) * 200));
              return (
                <div key={era.key} className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/search?era=${era.key}`}
                      className="font-medium hover:text-[var(--accent-terracotta)] hover:underline truncate"
                    >
                      {era.label}
                    </Link>
                    <span className="shrink-0 font-mono text-[var(--text-ink-muted)]">
                      {era.count} ({era.spanLabel})
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[var(--bg-parchment)]">
                    <div
                      className="h-full bg-[#6B5A38]"
                      style={{ width: `${Math.max(4, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Under-documented gaps & editorial workflow status */}
      <div className="grid gap-4 border-t border-[var(--border-hairline)] pt-4 md:grid-cols-2 text-xs">
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 space-y-2">
          <p className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
            Verification Stage Distribution
          </p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(byVerificationStatus).map(([stage, count]) => (
              <span
                key={stage}
                className="border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-2.5 py-1 capitalize"
              >
                {stage.replaceAll("_", " ")}: <strong>{count}</strong>
              </span>
            ))}
          </div>
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 space-y-2">
          <p className="font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
            Priority Regional Research Gaps ({emptyEraRegionCells.length} Era × Region Cells)
          </p>
          <p className="text-[11px] leading-relaxed text-[var(--text-ink-muted)]">
            ITIHASA tracks unpopulated era × region combinations explicitly rather than concealing uneven coverage: e.g.{" "}
            {emptyEraRegionCells
              .slice(0, 5)
              .map((c) => `${c.eraKey} × ${REGION_LABELS[c.region] ?? c.region}`)
              .join("; ")}
            {emptyEraRegionCells.length > 5 ? ` (and ${emptyEraRegionCells.length - 5} more)` : ""}.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4 text-xs">
        <span className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
          Research Data &amp; Media Registry APIs:
        </span>
        <a
          href="/api/export?format=bibtex"
          className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-2.5 py-1 hover:border-[var(--accent-terracotta)]"
        >
          Export Corpus BibTeX
        </a>
        <a
          href="/api/export?format=csl"
          className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-2.5 py-1 hover:border-[var(--accent-terracotta)]"
        >
          Export Corpus CSL-JSON
        </a>
        <a
          href="/api/media"
          className="border border-[var(--border-strong)] bg-[var(--bg-parchment)] px-2.5 py-1 hover:border-[var(--accent-terracotta)]"
        >
          Centralized Media Registry JSON
        </a>
      </div>
    </section>
  );
}
