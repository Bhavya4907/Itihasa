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

export default async function MuseumObjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const obj = await getEntityBySlug(slug);
  if (!obj || !obj.objectDetails) notFound();

  const sourcesMap = await getSourcesMap();
  const discussionThreads = await getDiscussionThreads({ targetSlug: obj.slug });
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
        </div>

        <BookmarkButton
          targetSlug={obj.slug}
          targetTitle={obj.canonicalName}
          targetType="object"
        />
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
                <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">3D &amp; Virtual Exhibition Status</dt>
                <dd className="mt-0.5 text-xs text-[var(--text-ink-muted)]">
                  {details.model3dReady
                    ? "Mesh schema slot prepared for future photogrammetry / glTF 2.0 upload; linked to digital exhibitions."
                    : "2D deep-zoom IIIF plate active; 3D photogrammetry slot optional."}
                </dd>
              </div>
            </dl>
          </div>

          <div className="archival-surface p-6 space-y-3 text-xs">
            <h3 className="font-editorial text-xl font-semibold">Interoperability &amp; Exhibitions</h3>
            <div className="flex flex-wrap gap-2">
              <a
                href={`/api/iiif/${obj.slug}/manifest.json`}
                className="border border-[var(--border-strong)] px-3 py-1.5 hover:border-[var(--accent-terracotta)]"
              >
                IIIF v3 Manifest
              </a>
              <Link
                href={`/encyclopedia/${obj.slug}`}
                className="border border-[var(--border-strong)] px-3 py-1.5 hover:border-[var(--accent-terracotta)]"
              >
                Full Encyclopedia Record
              </Link>
              <Link
                href="/exhibitions"
                className="border border-[var(--border-strong)] px-3 py-1.5 hover:border-[var(--accent-terracotta)]"
              >
                View Virtual Exhibitions
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <EntityDiscussionPanel
        targetType="entity"
        targetSlug={obj.slug}
        targetTitle={obj.canonicalName}
        initialThreads={discussionThreads}
      />
    </div>
  );
}
