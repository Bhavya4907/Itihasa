import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EntityCard } from "@/components/ui/EntityCard";
import { WorldCorridorPanel } from "@/components/explorers/WorldCorridorPanel";
import { WORLD_CORRIDOR_DETAILS } from "@/data/seed/world-connections";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { worldRegions } = getStaticCatalogData();
  const entry = worldRegions.find((r) => r.slug === slug);
  if (!entry) return { title: "Region Not Found" };
  return {
    title: `Indian Subcontinent & ${entry.region}`,
    description: entry.summary,
    alternates: { canonical: `/world/${slug}` },
    openGraph: {
      type: "article",
      title: `Indian Subcontinent & ${entry.region}`,
      description: entry.summary,
    },
  };
}

export default async function WorldRegionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { worldRegions } = getStaticCatalogData();
  const entry = worldRegions.find((r) => r.slug === slug);
  if (!entry) notFound();

  const entities = await getAllEntities();
  const catalog = getStaticCatalogData();
  const corridorMeta = WORLD_CORRIDOR_DETAILS[entry.slug];
  const linked = entities.filter((e) => entry.linkedSlugs.includes(e.slug));

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs
        items={[
          { label: "India & the World", href: "/world" },
          { label: entry.region },
        ]}
      />

      <header className="archival-surface p-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          Transregional Exchange · {entry.period}
        </p>
        <h1 className="font-editorial text-4xl font-semibold sm:text-5xl">
          Indian Subcontinent &amp; {entry.region}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--text-ink-muted)]">
          {entry.summary}
        </p>
        <div className="pt-2 flex flex-wrap gap-3 text-xs">
          <Link
            href="/atlas"
            className="bg-[var(--accent-forest)] px-4 py-2 font-semibold uppercase tracking-wider text-[#FAF8F3]"
          >
            View Trade &amp; Maritime Routes on Atlas
          </Link>
          <Link
            href="/timeline"
            className="border border-[var(--border-strong)] px-4 py-2 uppercase tracking-wider"
          >
            Compare Chronologies
          </Link>
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="font-editorial text-3xl font-semibold">
          Primary Linked Records ({linked.length})
        </h2>
        {corridorMeta ? (
          <WorldCorridorPanel
            meta={corridorMeta}
            routes={catalog.routes}
            allEntities={entities}
            linkedEntities={linked}
          />
        ) : null}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {linked.map((e) => (
            <EntityCard key={e.slug} entity={e} />
          ))}
        </div>
      </section>
    </div>
  );
}
