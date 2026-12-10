import Image from "next/image";
import Link from "next/link";
import type { RelatedEntityRecommendation } from "@/lib/relations";

export function RelatedRecordsSection({
  recommendations,
  currentSlug,
  heading = "Connected Museum Objects, Sites & Records",
}: {
  recommendations: RelatedEntityRecommendation[];
  currentSlug: string;
  heading?: string;
}) {
  if (recommendations.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-editorial text-3xl font-semibold">{heading}</h2>
        <Link
          href={`/research?focus=${currentSlug}`}
          className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline"
        >
          Explore Relationship Map →
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {recommendations.map((rec) => {
          const thumb = rec.entity.media[0];
          return (
            <Link
              key={rec.entity.slug}
              href={rec.href}
              className="archival-surface group flex flex-col justify-between p-4 transition-colors hover:border-[var(--accent-terracotta)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-widest">
                  <span className="text-[var(--accent-terracotta)]">
                    {rec.relationshipLabel}
                  </span>
                  <span className="text-[var(--text-ink-muted)]">
                    {rec.isDirectEdge ? "Cited link" : "Context match"}
                  </span>
                </div>

                {thumb ? (
                  <div className="relative mt-2.5 h-28 w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-parchment)]">
                    <Image
                      src={thumb.assetUrl}
                      alt={thumb.altText}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : null}

                <p className="mt-2.5 font-editorial text-lg font-semibold leading-snug group-hover:text-[var(--accent-terracotta)]">
                  {rec.entity.canonicalName}
                </p>
                <p className="mt-1 text-xs text-[var(--text-ink-muted)] line-clamp-2">
                  {rec.rationale}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[11px] text-[var(--text-ink-muted)]">
                <span className="capitalize">{rec.entity.entityType.replaceAll("_", " ")}</span>
                <span>{rec.dateLabel || rec.entity.date.displayLabel}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
