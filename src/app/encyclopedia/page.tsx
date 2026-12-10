import type { Metadata } from "next";
import Link from "next/link";
import { getAllEntities } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EntityCard } from "@/components/ui/EntityCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Historical Encyclopedia",
  description:
    "Verified reference entries across civilizations, rulers, places, events, inscriptions, and ideas with permanent citations and transparent certainty levels.",
  alternates: { canonical: "/encyclopedia" },
  openGraph: {
    title: "Historical Encyclopedia | ITIHASA",
    description:
      "Source-cited historical reference entries across every era and region of the Indian subcontinent.",
  },
};

export default async function EncyclopediaIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ tier?: string }>;
}) {
  const sp = await searchParams;
  const activeTier = sp.tier ?? "all";
  const allEntities = await getAllEntities();

  const sourceCheckedCount = allEntities.filter((e) => Boolean(e.sourceCheck) && !e.independentReview).length;
  const reviewedCount = allEntities.filter((e) => Boolean(e.independentReview)).length;
  const synthesisCount = allEntities.filter((e) => !e.sourceCheck && !e.independentReview).length;

  const entities =
    activeTier === "source_checked"
      ? allEntities.filter((e) => Boolean(e.sourceCheck))
      : activeTier === "reviewed"
      ? allEntities.filter((e) => Boolean(e.independentReview))
      : activeTier === "synthesis"
      ? allEntities.filter((e) => !e.sourceCheck && !e.independentReview)
      : allEntities;

  const typeCounts = entities.reduce<Record<string, number>>((acc, e) => {
    acc[e.entityType] = (acc[e.entityType] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Encyclopedia" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Linked Reference Corpus
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Historical Encyclopedia
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Every published record carries a permanent citation identifier, explicit chronological precision, primary and scholarly citations, notes on open questions, and revision history. Drafts awaiting baseline verification remain private.
        </p>

        {/* Review-Tier Transparency Bar */}
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
            Verification Tier:
          </span>
          <Link
            href="/encyclopedia"
            className={`border px-3 py-1 ${
              activeTier === "all"
                ? "border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[#FAF8F3]"
                : "border-[var(--border-hairline)] bg-[var(--bg-ivory)] hover:border-[var(--accent-terracotta)]"
            }`}
          >
            All Published ({allEntities.length})
          </Link>
          <Link
            href="/encyclopedia?tier=source_checked"
            className={`border px-3 py-1 ${
              activeTier === "source_checked"
                ? "border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[#FAF8F3]"
                : "border-[var(--border-hairline)] bg-[var(--bg-ivory)] hover:border-[var(--accent-terracotta)]"
            }`}
          >
            Source-checked ({sourceCheckedCount})
          </Link>
          <Link
            href="/encyclopedia?tier=synthesis"
            className={`border px-3 py-1 ${
              activeTier === "synthesis"
                ? "border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[#FAF8F3]"
                : "border-[var(--border-hairline)] bg-[var(--bg-ivory)] hover:border-[var(--accent-terracotta)]"
            }`}
          >
            Editorial Synthesis ({synthesisCount})
          </Link>
          <Link
            href="/encyclopedia?tier=reviewed"
            className={`border px-3 py-1 ${
              activeTier === "reviewed"
                ? "border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[#FAF8F3]"
                : "border-[var(--border-hairline)] bg-[var(--bg-ivory)] hover:border-[var(--accent-terracotta)]"
            }`}
          >
            Independently Reviewed ({reviewedCount})
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {Object.entries(typeCounts).map(([t, count]) => (
            <Link
              key={t}
              href={`/search?type=${t}`}
              className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3 py-1 capitalize hover:border-[var(--accent-terracotta)]"
            >
              {t.replaceAll("_", " ")} ({count})
            </Link>
          ))}
        </div>
      </div>

      {entities.length === 0 ? (
        <div className="archival-surface p-8 text-center space-y-2">
          <h2 className="font-editorial text-2xl font-semibold">
            {activeTier === "reviewed"
              ? "External Peer Review Track in Progress"
              : "No records in this filter"}
          </h2>
          <p className="mx-auto max-w-xl text-sm text-[var(--text-ink-muted)]">
            {activeTier === "reviewed"
              ? "ITIHASA separates internal source checking from independent external specialist review and records reviewer credits only once a peer report is filed."
              : "Clear the tier filter to browse all published records."}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {entities.map((entity) => (
            <EntityCard key={entity.slug} entity={entity} />
          ))}
        </div>
      )}
    </div>
  );
}
