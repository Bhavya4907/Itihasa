import Link from "next/link";
import { getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const dynamic = "force-dynamic";

export default function CulturePage() {
  const { cultureTopics } = getStaticCatalogData();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Culture & Civilization" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          24 Thematic Domains Across Regions &amp; Eras
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Culture, Science, Society &amp; Civilization
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Examine thematic history across religion, philosophy, mathematics, astronomy, medicine, metallurgy, architecture, performing arts, literature, agriculture, caste, gender, tribal histories, and everyday material life.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cultureTopics.map((topic) => (
          <Link
            key={topic.slug}
            href={`/culture/${topic.slug}`}
            className="archival-surface p-5 transition-colors hover:border-[var(--accent-terracotta)]"
          >
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              {topic.domain}
            </span>
            <h2 className="mt-1 font-editorial text-2xl font-semibold">{topic.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-ink-muted)]">
              {topic.summary}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
