import { notFound } from "next/navigation";
import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EntityCard } from "@/components/ui/EntityCard";

export const dynamic = "force-dynamic";

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { collections } = getStaticCatalogData();
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) notFound();

  const entities = await getAllEntities();
  const items = entities.filter((e) => collection.entitySlugs.includes(e.slug));

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs
        items={[
          { label: "Collections", href: "/collections" },
          { label: collection.title },
        ]}
      />

      <header className="archival-surface p-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          {collection.collectionType} Collection · Curated by {collection.curator}
        </p>
        <h1 className="font-editorial text-4xl font-semibold sm:text-5xl">
          {collection.title}
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-ink-muted)]">
          {collection.description}
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <EntityCard key={item.slug} entity={item} />
        ))}
      </div>
    </div>
  );
}
