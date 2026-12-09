import Link from "next/link";
import { getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const dynamic = "force-dynamic";

export default function StoriesPage() {
  const { articles, exhibitions } = getStaticCatalogData();
  const stories = articles.filter((a) => a.articleType === "story" || a.articleType === "essay");

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Stories & Essays" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Editorial Storytelling &amp; Visual Narratives
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Historical Stories &amp; Long-Form Essays
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Evidence-based historical narratives pairing scroll-structured chapters, primary-source quotes, comparative plates, and atlas focus coordinates directly linked to database records.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {stories.map((story) => (
          <article key={story.slug} className="archival-surface p-7 flex flex-col justify-between space-y-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                {story.articleType} · {story.readingTimeMinutes} min read · {story.publishedAt}
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold leading-tight">
                <Link href={`/stories/${story.slug}`} className="hover:text-[var(--accent-terracotta)]">
                  {story.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-[var(--text-ink-muted)]">{story.standfirst}</p>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs">
              <span>{story.author}</span>
              <Link
                href={`/stories/${story.slug}`}
                className="font-semibold uppercase tracking-wider text-[var(--accent-forest)] hover:underline"
              >
                Read Visual Essay →
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="archival-surface p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-semibold">
            Digital Exhibitions ({exhibitions.length})
          </h2>
          <p className="text-sm text-[var(--text-ink-muted)]">
            Curated multi-chapter museum exhibitions linking objects across eras.
          </p>
        </div>
        <Link
          href="/exhibitions"
          className="bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
        >
          Browse Exhibitions →
        </Link>
      </section>
    </div>
  );
}
