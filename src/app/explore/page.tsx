import Link from "next/link";
import { HISTORICAL_ERAS } from "@/lib/chronology";
import { getAllEntities, getStaticCatalogData, REGION_LABELS } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EntityCard } from "@/components/ui/EntityCard";

export const dynamic = "force-dynamic";

export default async function ExplorePage() {
  const entities = await getAllEntities();
  const catalog = getStaticCatalogData();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div>
        <Breadcrumbs items={[{ label: "Explore" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Discover Indian History
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Explore History Across Time and Place
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Browse interactive historical maps, parallel timelines, stone and copper-plate inscriptions, museum objects, and South Asia&apos;s connections with the wider world.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Interactive Historical Atlas", href: "/atlas", desc: "BCE–CE historical map showing places, rivers, routes, and territory certainty." },
          { title: "12-Track Master Timeline", href: "/timeline", desc: "Compare politics, science, arts, trade, and global history side by side." },
          { title: "Digital Museum & IIIF", href: "/museum", desc: "High-resolution study of coins, sculptures, textiles, weapons, and manuscripts." },
          { title: "Primary Source Archive", href: "/archive", desc: "Original scripts paired with transliterations, translations, and TEI-XML exports." },
          { title: "Connected History Map", href: "/research", desc: "Visual explorer tracing cited links among people, places, texts, and artifacts." },
          { title: "Historical Debates", href: "/debates", desc: "Where scholars agree, competing theories, and gaps in surviving evidence." },
          { title: "India & the World", href: "/world", desc: "Contacts across the Mediterranean, Persia, Central Asia, China, Africa, and Europe." },
          { title: "Learning & Teaching", href: "/education", desc: "Source-reading exercises, quizzes, study paths, flashcards, and glossaries." },
        ].map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="archival-surface p-5 transition-colors hover:border-[var(--accent-terracotta)]"
          >
            <h2 className="font-editorial text-2xl font-semibold">{card.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-ink-muted)]">
              {card.desc}
            </p>
          </Link>
        ))}
      </div>

      <section className="space-y-4">
        <h2 className="font-editorial text-3xl font-semibold">Explore by Historical Era</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HISTORICAL_ERAS.map((era) => (
            <Link
              key={era.key}
              href={`/search?era=${era.key}`}
              className="archival-surface p-4 hover:border-[var(--accent-terracotta)]"
            >
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                {era.spanLabel}
              </span>
              <h3 className="mt-1 font-editorial text-xl font-semibold">{era.label}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-editorial text-3xl font-semibold">Subcontinental Regions</h2>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {Object.entries(REGION_LABELS).map(([k, label]) => (
            <Link
              key={k}
              href={`/search?region=${k}`}
              className="archival-surface px-4 py-3 text-sm font-medium hover:border-[var(--accent-terracotta)]"
            >
              {label}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-editorial text-3xl font-semibold">Featured Records</h2>
          <span className="text-xs text-[var(--text-ink-muted)]">
            {catalog.exhibitions.length} curated exhibition · {entities.length} verified records
          </span>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {entities.filter((e) => e.featured).slice(0, 6).map((e) => (
            <EntityCard key={e.slug} entity={e} />
          ))}
        </div>
      </section>
    </div>
  );
}
