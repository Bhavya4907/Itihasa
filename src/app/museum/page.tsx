import type { Metadata } from "next";
import Link from "next/link";
import { getAllEntities } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Digital Museum",
  description:
    "High-resolution open-access museum objects—sculptures, coins, manuscripts, paintings, arms, and textiles—linked with accession numbers and provenance.",
  alternates: { canonical: "/museum" },
  openGraph: {
    title: "Digital Museum | ITIHASA",
    description:
      "Inspect South Asian sculptures, coins, manuscripts, and paintings with documented institutional provenance.",
  },
};

const MUSEUM_CATEGORIES = [
  "coin",
  "sculpture",
  "painting",
  "manuscript",
  "inscription",
  "pottery",
  "seal",
  "jewelry",
  "textile",
  "weapon",
  "religious_object",
  "architectural_fragment",
  "historical_map",
  "photograph",
  "everyday_object",
] as const;

export default async function MuseumPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const activeCategory = sp.category ?? "all";

  const entities = await getAllEntities();
  const allObjects = entities.filter((e) => e.entityType === "object" && e.objectDetails);
  const filteredObjects =
    activeCategory === "all"
      ? allObjects
      : allObjects.filter((o) => o.objectDetails?.objectType === activeCategory);

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Digital Museum" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Objects and their histories
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Digital Museum of the Subcontinent
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Look closely at sculpture, paintings and objects from across the subcontinent. Follow each catalogue reference to its collection.
        </p>
      </div>

      {/* Category Filter Strip across all 15 collection types */}
      <div className="flex flex-wrap gap-2 text-xs">
        <Link
          href="/museum"
          className={`border px-3 py-1.5 uppercase tracking-wider ${
            activeCategory === "all"
              ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[#FAF8F3]"
              : "border-[var(--border-hairline)] bg-[var(--bg-ivory)] hover:border-[var(--accent-terracotta)]"
          }`}
        >
          All Categories ({allObjects.length})
        </Link>
        {MUSEUM_CATEGORIES.map((cat) => {
          const count = allObjects.filter((o) => o.objectDetails?.objectType === cat).length;
          return (
            <Link
              key={cat}
              href={`/museum?category=${cat}`}
              className={`border px-3 py-1.5 capitalize ${
                activeCategory === cat
                  ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[#FAF8F3]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-ivory)] hover:border-[var(--accent-terracotta)]"
              }`}
            >
              {cat.replaceAll("_", " ")} ({count})
            </Link>
          );
        })}
      </div>

      {filteredObjects.length === 0 ? (
        <div className="archival-surface p-8 text-center space-y-2">
          <h2 className="font-editorial text-2xl font-semibold">
            Category Ready for Licensed Collection Import
          </h2>
          <p className="mx-auto max-w-xl text-sm text-[var(--text-ink-muted)]">
            No objects in the{" "}
            <strong className="capitalize">{activeCategory.replaceAll("_", " ")}</strong>{" "}
            catalog have been verified and imported yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {filteredObjects.map((obj) => (
            <article key={obj.slug} className="archival-surface grid gap-5 p-6 sm:grid-cols-12">
              {obj.media[0] ? (
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-2 sm:col-span-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={obj.media[0].assetUrl}
                    alt={obj.media[0].altText}
                    className="h-44 w-full object-contain"
                  />
                </div>
              ) : null}
              <div className={`flex flex-col justify-between ${obj.media[0] ? "sm:col-span-7" : "sm:col-span-12"}`}>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[var(--text-ink-muted)]">
                    <span>
                      {obj.objectDetails?.objectType.replaceAll("_", " ")} · {obj.permanentId}
                    </span>
                    <CertaintyBadge certainty={obj.date.certainty} />
                  </div>
                  <h2 className="mt-2 font-editorial text-2xl font-semibold">
                    <Link href={`/museum/${obj.slug}`} className="hover:text-[var(--accent-terracotta)]">
                      {obj.canonicalName}
                    </Link>
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[var(--accent-terracotta)]">
                    {obj.date.displayLabel}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-ink-muted)]">
                    {obj.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs">
                  <span className="text-[var(--text-ink-muted)]">
                    {obj.objectDetails?.currentRepository}
                  </span>
                  <Link
                    href={`/museum/${obj.slug}`}
                    className="font-semibold uppercase tracking-wider text-[var(--accent-forest)] hover:underline"
                  >
                    Zoom &amp; Provenance →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
