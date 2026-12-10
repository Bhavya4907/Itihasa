import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllEntities, getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EntityCard } from "@/components/ui/EntityCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { cultureTopics } = getStaticCatalogData();
  const topic = cultureTopics.find((t) => t.slug === slug);
  if (!topic) return { title: "Cultural Topic Not Found" };
  return {
    title: topic.title,
    description: topic.summary,
    alternates: { canonical: `/culture/${slug}` },
    openGraph: {
      type: "article",
      title: topic.title,
      description: topic.summary,
    },
  };
}

export default async function CultureTopicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { cultureTopics } = getStaticCatalogData();
  const topic = cultureTopics.find((t) => t.slug === slug);
  if (!topic) notFound();

  const entities = await getAllEntities();
  const keyword = topic.title.split("&")[0].trim().toLowerCase();
  const matched = entities.filter((e) =>
    e.topics.some(
      (t) =>
        t.toLowerCase().includes(keyword) ||
        topic.title.toLowerCase().includes(t.toLowerCase())
    )
  );

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs
        items={[
          { label: "Culture & Civilization", href: "/culture" },
          { label: topic.title },
        ]}
      />

      <header className="archival-surface p-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
          {topic.domain}
        </p>
        <h1 className="font-editorial text-4xl font-semibold sm:text-5xl">{topic.title}</h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--text-ink-muted)]">
          {topic.summary}
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-editorial text-3xl font-semibold">
          Connected Historical Records ({matched.length})
        </h2>
        {matched.length === 0 ? (
          <div className="archival-surface p-6 text-sm text-[var(--text-ink-muted)]">
            No direct tagged records yet under this exact topic filter. Explore the{" "}
            <Link href="/search" className="text-[var(--accent-terracotta)] underline">
              Universal Search
            </Link>.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {matched.map((e) => (
              <EntityCard key={e.slug} entity={e} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
