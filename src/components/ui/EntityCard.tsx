import Link from "next/link";
import { REGION_LABELS } from "@/data/seed";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";
import type { HistoricalEntity } from "@/types/historical";

export function resolveEntityHref(entity: HistoricalEntity): string {
  if (entity.entityType === "object") return `/museum/${entity.slug}`;
  if (
    entity.entityType === "document" ||
    entity.entityType === "inscription" ||
    entity.entityType === "manuscript"
  ) {
    return `/archive/${entity.slug}`;
  }
  return `/encyclopedia/${entity.slug}`;
}

export function EntityCard({ entity }: { entity: HistoricalEntity }) {
  const href = resolveEntityHref(entity);

  return (
    <article className="archival-surface flex flex-col justify-between p-5 transition-colors hover:border-[var(--accent-terracotta)]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
            {entity.entityType.replaceAll("_", " ")} · {entity.permanentId}
          </span>
          <CertaintyBadge certainty={entity.date.certainty} />
        </div>

        <h3 className="mt-2 font-editorial text-2xl font-semibold leading-tight">
          <Link href={href} className="hover:text-[var(--accent-terracotta)]">
            {entity.canonicalName}
          </Link>
        </h3>

        {entity.nativeName ? (
          <p className="mt-0.5 text-sm text-[var(--text-ink-muted)]">{entity.nativeName}</p>
        ) : null}

        <p className="mt-1.5 text-xs font-medium text-[var(--accent-terracotta)]">
          {entity.date.displayLabel}
        </p>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-ink-muted)]">
          {entity.summary}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-[11px] text-[var(--text-ink-muted)]">
        <span>
          {entity.regions
            .slice(0, 2)
            .map((r) => REGION_LABELS[r] ?? r)
            .join(" · ")}
          {entity.independentReview
            ? " · Reviewed"
            : entity.sourceCheck
            ? " · Source-checked"
            : ""}
        </span>
        <Link
          href={href}
          className="font-semibold uppercase tracking-wider text-[var(--accent-forest)] hover:underline"
        >
          Read Record →
        </Link>
      </div>
    </article>
  );
}
