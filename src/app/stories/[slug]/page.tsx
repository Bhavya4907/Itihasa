import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllEntities, getSourcesMap, getStaticCatalogData } from "@/lib/data/repository";
import { formatHistoricalYear } from "@/lib/chronology";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SourceCitationList } from "@/components/ui/SourceCitationList";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { articles } = getStaticCatalogData();
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Story Not Found" };
  return {
    title: article.title,
    description: article.standfirst,
    alternates: { canonical: `/stories/${slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.standfirst,
    },
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const catalog = getStaticCatalogData();
  const article = catalog.articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const entities = await getAllEntities();
  const entityMap = new Map(entities.map((e) => [e.slug, e]));
  const sourcesMap = await getSourcesMap();

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs
        items={[
          { label: "Stories", href: "/stories" },
          { label: article.title },
        ]}
      />

      <header className="border-b border-[var(--border-strong)] pb-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          {article.articleType} · {article.readingTimeMinutes} min read · {article.publishedAt}
        </p>
        <h1 className="font-editorial text-4xl font-semibold leading-tight sm:text-5xl">
          {article.title}
        </h1>
        <p className="text-lg text-[var(--text-ink-muted)]">{article.subtitle}</p>
        <p className="text-xs uppercase tracking-wider text-[var(--text-ink-muted)]">
          By {article.author}
        </p>
      </header>

      <div className="space-y-12">
        {article.sections.map((section, idx) => (
          <section key={section.id} className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="space-y-4 lg:col-span-7 prose-measure">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                Chapter {idx + 1}
              </p>
              <h2 className="font-editorial text-3xl font-semibold">{section.heading}</h2>
              {section.body.map((para, pIdx) => (
                <p key={pIdx} className="text-base leading-relaxed">
                  {para}
                </p>
              ))}
              {section.quote ? (
                <blockquote className="border-l-2 border-[var(--accent-terracotta)] bg-[var(--bg-ivory)] p-5">
                  <p className="font-editorial text-xl italic">&ldquo;{section.quote.text}&rdquo;</p>
                  <footer className="mt-2 text-xs text-[var(--text-ink-muted)]">
                    — {section.quote.attribution}
                  </footer>
                </blockquote>
              ) : null}
            </div>

            <aside className="space-y-4 lg:col-span-5">
              {section.mapFocus ? (
                <div className="archival-surface p-5 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-forest)]">
                    Linked Map Coordinate · {formatHistoricalYear(section.mapFocus.year)}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-ink-muted)]">
                    {section.mapFocus.caption}
                  </p>
                  <Link
                    href={`/atlas?year=${section.mapFocus.year}`}
                    className="inline-block bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-[#FAF8F3]"
                  >
                    Open Atlas at {formatHistoricalYear(section.mapFocus.year)} →
                  </Link>
                </div>
              ) : null}

              {section.comparisonPlate ? (
                <div className="archival-surface p-5 space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                    {section.comparisonPlate.title}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2 text-xs">
                    <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3">
                      <strong className="block">{section.comparisonPlate.leftLabel}</strong>
                      <p className="mt-1 text-[var(--text-ink-muted)]">
                        {section.comparisonPlate.leftDetail}
                      </p>
                    </div>
                    <div className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] p-3">
                      <strong className="block">{section.comparisonPlate.rightLabel}</strong>
                      <p className="mt-1 text-[var(--text-ink-muted)]">
                        {section.comparisonPlate.rightDetail}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {section.linkedSlugs && section.linkedSlugs.length > 0 ? (
                <div className="archival-surface p-4 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
                    Database Records Cited in Chapter
                  </p>
                  <ul className="space-y-1.5 text-xs">
                    {section.linkedSlugs.map((ls) => {
                      const ent = entityMap.get(ls);
                      if (!ent) return null;
                      return (
                        <li key={ls}>
                          <Link
                            href={`/encyclopedia/${ent.slug}`}
                            className="font-medium text-[var(--accent-terracotta)] hover:underline"
                          >
                            {ent.canonicalName} ({ent.date.displayLabel})
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </aside>
          </section>
        ))}
      </div>

      <section className="archival-surface p-6 space-y-3">
        <h2 className="font-editorial text-2xl font-semibold">Essay Bibliography</h2>
        <SourceCitationList citations={article.citations} sourcesMap={sourcesMap} />
      </section>
    </div>
  );
}
