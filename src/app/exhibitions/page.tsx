import Link from "next/link";
import { getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const dynamic = "force-dynamic";

export default function ExhibitionsPage() {
  const { exhibitions } = getStaticCatalogData();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Exhibitions" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Curated Museum Narratives
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Thematic Digital Exhibitions
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Multi-object visual exhibitions connecting artifacts, archaeological findspots, and material-culture provenance across millennia.
        </p>
      </div>

      <div className="grid gap-6">
        {exhibitions.map((exh) => (
          <article key={exh.slug} className="archival-surface p-8 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
              {exh.periodLabel} · {exh.chapters.length} Gallery Chapters
            </span>
            <h2 className="font-editorial text-3xl font-semibold">
              <Link href={`/exhibitions/${exh.slug}`} className="hover:text-[var(--accent-terracotta)]">
                {exh.title}
              </Link>
            </h2>
            <p className="text-base text-[var(--text-ink-muted)]">{exh.subtitle}</p>
            <p className="max-w-3xl text-sm">{exh.curatorNote}</p>
            <Link
              href={`/exhibitions/${exh.slug}`}
              className="inline-block bg-[var(--accent-forest)] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
            >
              Enter Exhibition →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
