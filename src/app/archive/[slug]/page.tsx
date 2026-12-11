import { RecordCitation } from "@/components/ui/RecordCitation";
import { localEditorialEnabled } from "@/config/release";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllEntities,
  getDiscussionThreads,
  getEntityBySlug,
  getSourcesMap,
  getStaticCatalogData,
} from "@/lib/data/repository";
import { getRelatedEntities } from "@/lib/relations";
import { BookmarkButton } from "@/components/ui/BookmarkButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CertaintyBadge, VerificationBadge } from "@/components/ui/CertaintyBadge";
import { RelatedRecordsSection } from "@/components/ui/RelatedRecordsSection";
import { SourceCitationList } from "@/components/ui/SourceCitationList";
import { DeepZoomPlateViewer } from "@/components/explorers/DeepZoomPlateViewer";
import { EntityDiscussionPanel } from "@/components/discussions/EntityDiscussionPanel";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getEntityBySlug(slug);
  if (!doc?.documentDetails) return { title: "Document Not Found" };
  return {
    title: doc.canonicalName,
    description: doc.summary,
    alternates: { canonical: `/archive/${slug}` },
    openGraph: {
      type: "article",
      title: doc.canonicalName,
      description: doc.summary,
      images: doc.media.filter((m) => !m.isDiagrammaticPlate).map((m) => ({ url: m.assetUrl, alt: m.altText })),
    },
  };
}

export default async function ArchiveDocumentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await getEntityBySlug(slug);
  if (!doc || !doc.documentDetails) notFound();

  const [allEntities, sourcesMap, discussionThreads] = await Promise.all([
    getAllEntities(),
    getSourcesMap(),
    localEditorialEnabled ? getDiscussionThreads({ targetSlug: doc.slug }) : Promise.resolve([]),
  ]);
  const catalog = getStaticCatalogData();
  const relatedRecommendations = getRelatedEntities(doc, allEntities, catalog.relationships, 6);
  const details = doc.documentDetails;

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
            <VerificationBadge
              status={doc.verificationStatus}
              hasSourceCheck={Boolean(doc.sourceCheck)}
              hasIndependentReview={Boolean(doc.independentReview)}
            />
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
          <a
            href={`/api/archive/${doc.slug}/citation?format=bibtex`}
            className="border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-3 py-1.5 text-xs font-medium uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            BibTeX
          </a>
          <a
            href={`/api/archive/${doc.slug}/citation?format=csl`}
            className="border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-3 py-1.5 text-xs font-medium uppercase tracking-wider hover:border-[var(--accent-terracotta)]"
          >
            CSL-JSON
          </a>
          {localEditorialEnabled && (
            <BookmarkButton
              targetSlug={doc.slug}
              targetTitle={doc.canonicalName}
              targetType={doc.entityType}
            />
          )}
        </div>
      </header>

      {doc.slug === "ashoka-major-rock-edict-xiii" && (
        <nav aria-label="Investigate the edict" className="flex flex-wrap gap-5 text-sm underline">
          <a href="#translation">Read the translated passage</a>
          <a href="#commentary">Compare the editorial interpretation</a>
          <Link href="/atlas?year=-256">Explore the atlas in 256 BCE</Link>
          <Link href="/timeline">Compare the chronology</Link>
          <a href="#references">Cite the evidence</a>
        </nav>
      )}

      {/* Facsimile Plate(s) & Study Plates if available */}
      {doc.media.length > 0 ? (
        <div className={doc.media.length > 1 ? "grid gap-6 lg:grid-cols-2" : ""}>
          {doc.media.map((plate) => (
            <DeepZoomPlateViewer
              key={plate.id}
              imageUrl={plate.assetUrl}
              title={plate.title}
              attribution={plate.attributionText}
              license={plate.license}
              iiifManifestUrl={`/api/iiif/${doc.slug}/manifest.json`}
              isDiagrammaticPlate={plate.isDiagrammaticPlate}
            />
          ))}
        </div>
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
          <h2 id="translation" className="scroll-mt-40 border-b border-[var(--border-hairline)] pb-2 text-xs font-semibold uppercase tracking-widest text-[var(--text-ink-muted)]">
            English Translation
          </h2>
          <p className="whitespace-pre-line text-sm leading-relaxed">
            {details.translation}
          </p>
        </div>
      </section>

      {/* Historical Commentary & Sources */}
      <div className="grid gap-8 lg:grid-cols-12">
        <section id="commentary" className="scroll-mt-40 archival-panel p-6 space-y-3 lg:col-span-7">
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

        <section id="references" className="scroll-mt-40 archival-surface p-6 space-y-3 lg:col-span-5">
          <h2 className="font-editorial text-2xl font-semibold">
            Provenance &amp; Scholarly References
          </h2>
          <RecordCitation title={doc.canonicalName} permanentId={doc.permanentId} />
          <SourceCitationList citations={doc.citations} sourcesMap={sourcesMap} />
        </section>
      </div>

      <RelatedRecordsSection
        recommendations={relatedRecommendations}
        currentSlug={doc.slug}
        heading="Connected Rulers, Sites & Historical Records"
      />

      {localEditorialEnabled && (
        <EntityDiscussionPanel
          targetType="entity"
          targetSlug={doc.slug}
          targetTitle={doc.canonicalName}
          initialThreads={discussionThreads}
        />
      )}
    </div>
  );
}
