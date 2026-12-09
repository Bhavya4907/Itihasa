import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EntityCard } from "@/components/ui/EntityCard";
import type { HistoricalEntity } from "@/types/historical";

interface FilteredDirectoryPageProps {
  title: string;
  eyebrow: string;
  description: string;
  breadcrumbLabel: string;
  entities: HistoricalEntity[];
  extraSection?: React.ReactNode;
}

export function FilteredDirectoryPage({
  title,
  eyebrow,
  description,
  breadcrumbLabel,
  entities,
  extraSection,
}: FilteredDirectoryPageProps) {
  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: breadcrumbLabel }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-ink-muted)]">
          {description}
        </p>
      </div>

      {extraSection}

      {entities.length === 0 ? (
        <div className="archival-surface p-8 text-center">
          <p className="font-editorial text-2xl font-semibold">No verified records in this filter yet</p>
          <p className="mt-2 text-sm text-[var(--text-ink-muted)]">
            Browse the full{" "}
            <Link href="/encyclopedia" className="text-[var(--accent-terracotta)] underline">
              Encyclopedia Index
            </Link>{" "}
            or propose a cited record in{" "}
            <Link href="/contribute" className="text-[var(--accent-terracotta)] underline">
              Contribute
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {entities.map((entity) => (
            <EntityCard key={entity.slug} entity={entity} />
          ))}
        </div>
      )}
    </div>
  );
}
