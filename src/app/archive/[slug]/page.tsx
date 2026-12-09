import Link from "next/link";
import { notFound } from "next/navigation";
import { getDiscussionThreads, getEntityBySlug, getSourcesMap } from "@/lib/data/repository";
import { BookmarkButton } from "@/components/ui/BookmarkButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CertaintyBadge } from "@/components/ui/CertaintyBadge";
import { SourceCitationList } from "@/components/ui/SourceCitationList";
import { DeepZoomPlateViewer } from "@/components/explorers/DeepZoomPlateViewer";
import { EntityDiscussionPanel } from "@/components/discussions/EntityDiscussionPanel";

export const dynamic = "force-dynamic";

export default async function ArchiveDocumentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await getEntityBySlug(slug);
  if (!doc || !doc.documentDetails) notFound();

  const sourcesMap = await getSourcesMap();
  const discussionThreads = await getDiscussionThreads({ targetSlug: doc.slug });
  const details = doc.documentDetails;
  const plate = doc.media[0];

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs
        items={[
          { label: "Primary Source Archive", href: "/archive" },
          { label: doc.canonicalName },
        ]}
      />

      <header className="border-b border-[var(--border-strong)] pb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest">
            <span className="font-semibold text-[var(--accent-terracotta)]">
              {details.documentType.replaceAll("_", " ")} · {details.scriptName}
            </span>
            <span className="font-mono text-[var(--text-ink-muted)]">{doc.permanentId}</span>
            <CertaintyBadge certainty={doc.date.certainty} />
          </div>
          <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
            {doc.canonicalName}
          </h1>
          <p className="mt-2 text-sm text-[var(--text-ink-muted)]">
            Language: {details.languageName} · Repository: {details.repositoryName} · License: {details.license}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`/api/archive/${doc.slug}/tei`}
            className="border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-3 py-1.5 text-xs font-medium uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            Download TEI-XML
          </a>
          <BookmarkButton
            targetSlug={doc.slug}
            targetTitle={doc.canonicalName}
            targetType={doc.entityType}
          />
        </div>
      </header>

      {/* Facsimile Plate if available */}
      {plate ? (
        <DeepZoomPlateViewer
          imageUrl={plate.assetUrl}
          title={plate.title}
          attribution={plate.attributionText}
          license={plate.license}
          iiifManifestUrl={`/api/iiif/${doc.slug}/manifest.json`}
          isDiagrammaticPlate={plate.isDiagrammaticPlate}
        />
      ) : null}

      {/* Parallel Text Viewer: Original Script | Transliteration | Translation */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="archival-surface p-6 space-y-3">
          <h2 className="border-b border-[var(--border-hairline)] pb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
            Original Script ({details.scriptName})
          </h2>
          <p
            dir={details.isRtl ? "rtl" : "ltr"}
            className={`whitespace-pre-line text-base leading-loose ${details.isRtl ? "script-rtl text-right" : ""}`}
          >
            {details.originalText}
          </p>
        </div>

        <div className="archival-surface p-6 space-y-3">
          <h2 className="border-b border-[var(--border-hairline)] pb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-forest)]">
            Scholarly Transliteration
          </h2>
          <p className="whitespace-pre-line font-mono text-xs leading-relaxed text-[var(--text-ink)]">
            {details.transliteration}
          </p>
        </div>

        <div className="archival-surface p-6 space-y-3">
          <h2 className="border-b border-[var(--border-hairline)] pb-2 text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
            English Translation
          </h2>
          <p className="whitespace-pre-line text-sm leading-relaxed">
            {details.translation}
          </p>
        </div>
      </section>

      {/* Historical Commentary & Sources */}
      <div className="grid gap-8 lg:grid-cols-12">
        <section className="archival-panel p-6 space-y-3 lg:col-span-7">
          <h2 className="font-editorial text-2xl font-semibold">
            Editorial &amp; Historical Commentary
          </h2>
          <p className="text-sm leading-relaxed">{details.historicalCommentary}</p>
          <div className="pt-2">
            <Link
              href={`/encyclopedia/${doc.slug}`}
              className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline"
            >
              View Related Entities &amp; Revision History →
            </Link>
          </div>
        </section>

        <section className="archival-surface p-6 space-y-3 lg:col-span-5">
          <h2 className="font-editorial text-2xl font-semibold">
            Provenance &amp; Scholarly References
          </h2>
          <SourceCitationList citations={doc.citations} sourcesMap={sourcesMap} />
        </section>
      </div>

      <EntityDiscussionPanel
        targetType="entity"
        targetSlug={doc.slug}
        targetTitle={doc.canonicalName}
        initialThreads={discussionThreads}
      />
    </div>
  );
}
