import Link from "next/link";
import { getAllEntities } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EntityCard } from "@/components/ui/EntityCard";

export const dynamic = "force-dynamic";

export default async function EncyclopediaIndexPage() {
  const entities = await getAllEntities();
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
          Every record carries a permanent identifier (`ITH-*`), explicit date precision, primary/secondary citations, uncertainty notes, and revision history.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 text-xs">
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

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {entities.map((entity) => (
          <EntityCard key={entity.slug} entity={entity} />
        ))}
      </div>
    </div>
  );
}
