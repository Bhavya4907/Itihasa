import Link from "next/link";
import { getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const dynamic = "force-dynamic";

export default function DebatesPage() {
  const { articles } = getStaticCatalogData();
  const debates = articles.filter((a) => a.articleType === "debate");

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Historical Debates & Historiography" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Historiography &amp; Epistemic Transparency
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Historical Debates &amp; Scholarly Consensus
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          ITIHASA documents competing peer-reviewed interpretations, uncertain chronologies, colonial vs. nationalist historiographies, and explicit gaps in surviving evidence—representing consensus proportionately without false equivalence.
        </p>
      </div>

      <div className="space-y-6">
        {debates.map((deb) => (
          <article key={deb.slug} className="archival-surface p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-wider text-[var(--accent-terracotta)]">
              <span>Historiography Dossier · {deb.readingTimeMinutes} min read</span>
              <span>{deb.consensusSpectrum?.positions.length ?? 0} Analyzed Positions</span>
            </div>
            <h2 className="font-editorial text-3xl font-semibold">
              <Link href={`/debates/${deb.slug}`} className="hover:text-[var(--accent-terracotta)]">
                {deb.title}
              </Link>
            </h2>
            <p className="text-sm text-[var(--text-ink-muted)]">{deb.standfirst}</p>
            {deb.consensusSpectrum ? (
              <div className="border-l-2 border-[var(--accent-forest)] bg-[var(--bg-parchment)] p-4 text-xs leading-relaxed">
                <strong className="uppercase tracking-wider text-[var(--accent-forest)]">
                  Current Consensus Summary:{" "}
                </strong>
                {deb.consensusSpectrum.consensusSummary}
              </div>
            ) : null}
            <Link
              href={`/debates/${deb.slug}`}
              className="inline-block bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
            >
              Examine Competing Interpretations →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
