import { localEditorialEnabled } from "@/config/release";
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
import { RecordCitation } from "@/components/ui/RecordCitation";
import { RelatedRecordsSection } from "@/components/ui/RelatedRecordsSection";
import { SourceCitationList } from "@/components/ui/SourceCitationList";
import { DeepZoomPlateViewer } from "@/components/explorers/DeepZoomPlateViewer";
import { EntityDiscussionPanel } from "@/components/discussions/EntityDiscussionPanel";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const obj = await getEntityBySlug(slug);
  if (!obj?.objectDetails) return {};
  return { title: obj.canonicalName, description: obj.summary, alternates: { canonical: "/museum/" + slug }, openGraph: { title: obj.canonicalName, description: obj.summary, images: obj.media.map(m => ({ url: m.assetUrl, alt: m.altText })) } };
}

export default async function MuseumObjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const obj = await getEntityBySlug(slug);
  if (!obj || !obj.objectDetails) notFound();

  const [allEntities, sourcesMap, discussionThreads] = await Promise.all([
    getAllEntities(),
    getSourcesMap(),
    localEditorialEnabled ? getDiscussionThreads({ targetSlug: obj.slug }) : Promise.resolve([]),
  ]);
  const catalog = getStaticCatalogData();
  const relatedRecommendations = getRelatedEntities(obj, allEntities, catalog.relationships, 6);
  const details = obj.objectDetails;
  const primaryMedia = obj.media[0];

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs
        items={[
          { label: "Digital Museum", href: "/museum" },
          { label: obj.canonicalName },
        ]}
      />

      <header className="border-b border-[var(--border-strong)] pb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest">
            <span className="font-semibold text-[var(--accent-terracotta)]">
              Museum Object · {details.objectType.replaceAll("_", " ")}
            </span>
            <span className="font-mono text-[var(--text-ink-muted)]">{obj.permanentId}</span>
            <VerificationBadge
              status={obj.verificationStatus}
              hasSourceCheck={Boolean(obj.sourceCheck)}
              hasIndependentReview={Boolean(obj.independentReview)}
            />
            <CertaintyBadge certainty={obj.date.certainty} />
          </div>
          <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
            {obj.canonicalName}
          </h1>
          {obj.nativeName ? (
            <p className="mt-1 text-lg text-[var(--text-ink-muted)]">{obj.nativeName}</p>
          ) : null}
          <p className="mt-2 text-sm font-medium text-[var(--accent-terracotta)]">
            {obj.date.displayLabel}
          </p>
          {obj.sourceCheck && <p className="mt-3 text-sm">{obj.sourceCheck.scope} <a className="underline" href={sourcesMap.get(obj.sourceCheck.sourceId)?.uri}>Collection record</a> · {obj.sourceCheck.date}</p>}
        </div>

        {localEditorialEnabled && (
          <BookmarkButton
            targetSlug={obj.slug}
            targetTitle={obj.canonicalName}
            targetType="object"
          />
        )}
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          {primaryMedia ? (
            <DeepZoomPlateViewer
              imageUrl={primaryMedia.assetUrl}
              title={primaryMedia.title}
              attribution={primaryMedia.attributionText}
              license={primaryMedia.license}
              iiifManifestUrl={`/api/iiif/${obj.slug}/manifest.json`}
              isDiagrammaticPlate={primaryMedia.isDiagrammaticPlate}
            />
          ) : null}

          <section className="space-y-3 prose-measure">
            <h2 className="font-editorial text-3xl font-semibold">Historical Significance</h2>
            {obj.overview.map((p, i) => (
              <p key={i} className="text-base leading-relaxed">{p}</p>
            ))}
            {obj.historicalBackground.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-[var(--text-ink-muted)]">{p}</p>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold">Sources &amp; Provenance</h2>
            <p className="text-sm text-[var(--text-ink-muted)]">{details.provenanceNotes}</p>
            <RecordCitation title={obj.canonicalName} permanentId={obj.permanentId} />
            <SourceCitationList citations={obj.citations} sourcesMap={sourcesMap} />
          </section>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="archival-surface p-6">
            <h2 className="border-b border-[var(--border-strong)] pb-2 font-editorial text-2xl font-semibold">
              Catalog &amp; Provenance Specification
            </h2>
            <dl className="mt-3 divide-y divide-[var(--border-hairline)] text-xs">
              <div className="py-2.5">
                <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">Material(s)</dt>
                <dd className="mt-0.5 text-sm">{details.materials.join(", ")}</dd>
              </div>
              {details.dimensions ? (
                <div className="py-2.5">
                  <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">Dimensions</dt>
                  <dd className="mt-0.5 text-sm">{details.dimensions}</dd>
                </div>
              ) : null}
              <div className="py-2.5">
                <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">Current Repository</dt>
                <dd className="mt-0.5 text-sm">{details.currentRepository}</dd>
              </div>
              {details.accessionNumber ? (
                <div className="py-2.5">
                  <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">Accession / Corpus Ref</dt>
                  <dd className="mt-0.5 font-mono text-sm">{details.accessionNumber}</dd>
                </div>
              ) : null}
              {details.discoveryPlaceSlug ? (
                <div className="py-2.5">
                  <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">Discovery Context</dt>
                  <dd className="mt-0.5 text-sm">
                    <Link
                      href={`/encyclopedia/${details.discoveryPlaceSlug}`}
                      className="text-[var(--accent-terracotta)] hover:underline"
                    >
                      {details.discoveryPlaceSlug.replaceAll("-", " ")}
                    </Link>
                  </dd>
                </div>
              ) : null}
              <div className="py-2.5">
                <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">Archival Presentation</dt>
                <dd className="mt-0.5 text-xs text-[var(--text-ink-muted)]">
                  {details.model3dReady
                    ? "High-resolution inspection active; curated exhibitions and three-dimensional documentation supported."
                    : "High-resolution archival photograph with verified catalogue provenance."}
                </dd>
              </div>
            </dl>
          </div>

          <div className="archival-surface p-6 space-y-3 text-xs">
            <h3 className="font-editorial text-xl font-semibold">Context &amp; Archival Formats</h3>
            <div className="flex flex-wrap gap-2">
              <a
                href={`/api/iiif/${obj.slug}/manifest.json`}
                className="border border-[var(--border-strong)] px-3 py-1.5 hover:border-[var(--accent-terracotta)]"
              >
                IIIF Image Manifest
              </a>
              <Link
                href={`/encyclopedia/${obj.slug}`}
                className="border border-[var(--border-strong)] px-3 py-1.5 hover:border-[var(--accent-terracotta)]"
              >
                Historical Context &amp; Citations
              </Link>
              <Link
                href="/exhibitions"
                className="border border-[var(--border-strong)] px-3 py-1.5 hover:border-[var(--accent-terracotta)]"
              >
                Curated Exhibitions
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <RelatedRecordsSection
        recommendations={relatedRecommendations}
        currentSlug={obj.slug}
        heading="Connected Civilizations, Sites & Collections"
      />

      {localEditorialEnabled && (
        <EntityDiscussionPanel
          targetType="entity"
          targetSlug={obj.slug}
          targetTitle={obj.canonicalName}
          initialThreads={discussionThreads}
        />
      )}
    </div>
  );
}
