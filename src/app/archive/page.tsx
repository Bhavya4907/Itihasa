import type { Metadata } from "next";
import Link from "next/link";
import { getAllEntities } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Primary Source Archive",
  description:
    "Stone inscriptions, copper plates, manuscripts, treaties, and historical records presenting native scripts alongside transliteration, English translation, and commentary.",
  alternates: { canonical: "/archive" },
  openGraph: {
    title: "Primary Source Archive | ITIHASA",
    description:
      "Read primary South Asian inscriptions and treatises in original script, transliteration, and translation.",
  },
};

const ARCHIVE_TYPES = [
  "stone_inscription",
  "copper_plate",
  "manuscript",
  "royal_decree",
  "letter",
  "government_record",
  "traveler_account",
  "newspaper",
  "treaty",
  "census",
  "gazetteer",
  "archaeological_report",
  "photograph",
  "oral_history",
  "digitized_book",
] as const;

export default async function PrimarySourceArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  const sp = await searchParams;
  const activeKind = sp.kind ?? "all";

  const entities = await getAllEntities();
  const docs = entities.filter((e) => Boolean(e.documentDetails));
  const filtered =
    activeKind === "all"
      ? docs
      : docs.filter((d) => d.documentDetails?.documentType === activeKind);

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Primary Source Archive" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Original Evidence &amp; Multiscript Library
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Primary Source Archive
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Stone inscriptions, copper plates, palm-leaf anthologies, traveler treatises, and constitutional charters presented with side-by-side original scripts, transliteration, English translation, scholarly commentary, and TEI-XML export.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <Link
          href="/archive"
          className={`border px-3 py-1.5 uppercase tracking-wider ${
            activeKind === "all"
              ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[#FAF8F3]"
              : "border-[var(--border-hairline)] bg-[var(--bg-ivory)]"
          }`}
        >
          All Primary Records ({docs.length})
        </Link>
        {ARCHIVE_TYPES.map((t) => {
          const count = docs.filter((d) => d.documentDetails?.documentType === t).length;
          return (
            <Link
              key={t}
              href={`/archive?kind=${t}`}
              className={`border px-3 py-1.5 capitalize ${
                activeKind === t
                  ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[#FAF8F3]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-ivory)]"
              }`}
            >
              {t.replaceAll("_", " ")} ({count})
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="archival-surface p-8 text-center">
          <h2 className="font-editorial text-2xl font-semibold">
            Archive Shelf Awaiting Licensed Texts
          </h2>
          <p className="mt-2 text-sm text-[var(--text-ink-muted)]">
            No documents of type <strong className="capitalize">{activeKind.replaceAll("_", " ")}</strong> have been imported yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((doc) => (
            <article key={doc.slug} className="archival-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-wider text-[var(--text-ink-muted)]">
                <span>
                  {doc.documentDetails?.documentType.replaceAll("_", " ")} ·{" "}
                  {doc.documentDetails?.scriptName} · {doc.documentDetails?.languageName}
                </span>
                <CertaintyBadge certainty={doc.date.certainty} />
              </div>

              <h2 className="mt-2 font-editorial text-3xl font-semibold">
                <Link href={`/archive/${doc.slug}`} className="hover:text-[var(--accent-terracotta)]">
                  {doc.canonicalName}
                </Link>
              </h2>
              <p className="mt-1 text-xs font-medium text-[var(--accent-terracotta)]">
                {doc.date.displayLabel} · Repository: {doc.documentDetails?.repositoryName}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-ink-muted)]">
                {doc.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <Link
                  href={`/archive/${doc.slug}`}
                  className="bg-[var(--accent-forest)] px-3.5 py-1.5 font-medium uppercase tracking-wider text-[#FAF8F3]"
                >
                  Open Multi-Script Reader →
                </Link>
                <a
                  href={`/api/archive/${doc.slug}/tei`}
                  className="border border-[var(--border-strong)] px-3.5 py-1.5 uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
                >
                  TEI-XML P5
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
