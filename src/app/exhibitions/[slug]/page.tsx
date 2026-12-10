import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { exhibitions } = getStaticCatalogData();
  const exh = exhibitions.find((e) => e.slug === slug);
  if (!exh) return { title: "Exhibition Not Found" };
  return {
    title: exh.title,
    description: exh.subtitle,
    alternates: { canonical: `/exhibitions/${slug}` },
    openGraph: {
      type: "article",
      title: exh.title,
      description: exh.subtitle,
    },
  };
}

export default async function ExhibitionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { exhibitions } = getStaticCatalogData();
  const exh = exhibitions.find((e) => e.slug === slug);
  if (!exh) notFound();

  const entities = await getAllEntities();
  const entityMap = new Map(entities.map((e) => [e.slug, e]));

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs
        items={[
          { label: "Exhibitions", href: "/exhibitions" },
          { label: exh.title },
        ]}
      />

      <header className="archival-surface p-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          Curated Exhibition · {exh.periodLabel}
        </p>
        <h1 className="font-editorial text-4xl font-semibold sm:text-5xl">{exh.title}</h1>
        <p className="text-lg text-[var(--text-ink-muted)]">{exh.subtitle}</p>
        <p className="max-w-3xl text-sm leading-relaxed border-l-2 border-[var(--accent-sandstone)] pl-4">
          <strong>Curator&apos;s Note:</strong> {exh.curatorNote}
        </p>
      </header>

      <div className="space-y-8">
        {exh.chapters.map((chap, idx) => {
          const obj = entityMap.get(chap.objectSlug);
          const place = chap.placeSlug ? entityMap.get(chap.placeSlug) : null;
          const plate = obj?.media[0];
          return (
            <section key={chap.title} className="archival-surface grid gap-6 p-6 lg:grid-cols-12 items-center">
              {plate ? (
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3 lg:col-span-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={plate.assetUrl} alt={plate.altText} className="h-56 w-full object-contain" />
                </div>
              ) : null}
              <div className="space-y-3 lg:col-span-7">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                  Gallery Room {idx + 1}
                </span>
                <h2 className="font-editorial text-3xl font-semibold">{chap.title}</h2>
                <p className="text-sm leading-relaxed">{chap.narrative}</p>
                <div className="flex flex-wrap gap-3 pt-2 text-xs">
                  {obj ? (
                    <Link
                      href={`/museum/${obj.slug}`}
                      className="bg-[var(--accent-forest)] px-3.5 py-1.5 font-medium uppercase tracking-wider text-[#FAF8F3]"
                    >
                      Inspect {obj.canonicalName} →
                    </Link>
                  ) : null}
                  {place ? (
                    <Link
                      href={`/encyclopedia/${place.slug}`}
                      className="border border-[var(--border-strong)] px-3.5 py-1.5 uppercase tracking-wider"
                    >
                      Site Context: {place.canonicalName}
                    </Link>
                  ) : null}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
