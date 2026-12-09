import Link from "next/link";
import { getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const dynamic = "force-dynamic";

export default function IndiaAndWorldPage() {
  const { worldRegions, globalEvents } = getStaticCatalogData();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div>
        <Breadcrumbs items={[{ label: "India & the World" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Connected Histories &amp; Transregional Networks
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          India &amp; the World Across Millennia
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Documenting trade corridors, intellectual transmission, religious diplomacy, migration, literature, and cultural exchange between the Indian subcontinent and Eurasian, Mediterranean, African, and Pacific worlds.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {worldRegions.map((item) => (
          <article key={item.slug} className="archival-surface p-6 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                {item.period}
              </span>
              <h2 className="mt-1 font-editorial text-2xl font-semibold">
                <Link href={`/world/${item.slug}`} className="hover:text-[var(--accent-terracotta)]">
                  {item.region}
                </Link>
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-ink-muted)]">
                {item.summary}
              </p>
            </div>
            <Link
              href={`/world/${item.slug}`}
              className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-forest)] hover:underline"
            >
              Inspect Network Dossier →
            </Link>
          </article>
        ))}
      </div>

      <section className="archival-surface p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-editorial text-2xl font-semibold">
            Comparative Chronological Synchronization
          </h2>
          <Link
            href="/timeline"
            className="border border-[var(--border-strong)] px-3 py-1.5 text-xs uppercase tracking-wider"
          >
            Open Interactive Timeline Comparison →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {globalEvents.map((g) => (
            <div key={g.id} className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-4 text-xs">
              <p className="font-semibold text-[var(--accent-terracotta)]">
                {g.region} · {g.displayDate}
              </p>
              <p className="mt-1 font-editorial text-lg font-semibold">{g.title}</p>
              <p className="mt-1 text-[var(--text-ink-muted)]">{g.summary}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
