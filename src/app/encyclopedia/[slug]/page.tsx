import { localEditorialEnabled } from "@/config/release";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import {
  getAllEntities,
  getDiscussionThreads,
  getEntityBySlug,
  getSourcesMap,
  getStaticCatalogData,
  REGION_LABELS,
} from "@/lib/data/repository";
import { formatCertaintyLabel } from "@/lib/chronology";
import { toDublinCoreMetadata, toEntityJsonLd } from "@/lib/interoperability";
import { BookmarkButton } from "@/components/ui/BookmarkButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CertaintyBadge, VerificationBadge } from "@/components/ui/CertaintyBadge";
import { RecordCitation } from "@/components/ui/RecordCitation";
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
  const entity = await getEntityBySlug(slug);
  if (!entity) return { title: "Record Not Found" };
  return {
    title: entity.canonicalName,
    description: entity.summary,
    alternates: { canonical: "/encyclopedia/" + entity.slug },
    openGraph: { type: "article", title: entity.canonicalName, description: entity.summary, images: entity.media.filter(m => !m.isDiagrammaticPlate).map(m => ({ url: m.assetUrl, alt: m.altText })) },
  };
}

export default async function EncyclopediaEntityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entity = await getEntityBySlug(slug);
  if (!entity) notFound();

  const allEntities = await getAllEntities();
  const sourcesMap = await getSourcesMap();
  const catalog = getStaticCatalogData();
  const discussionThreads = localEditorialEnabled ? await getDiscussionThreads({ targetSlug: entity.slug }) : [];

  const entityMap = new Map(allEntities.map((e) => [e.slug, e]));
  const relatedEdges = catalog.relationships.filter(
    (r) => r.sourceSlug === entity.slug || r.targetSlug === entity.slug
  );

  const jsonLd = toEntityJsonLd(entity, siteConfig.url);
  const dublinCore = toDublinCoreMetadata(entity, catalog.sources);

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Encyclopedia", href: "/encyclopedia" },
          { label: entity.canonicalName },
        ]}
      />

      {/* Entity Header */}
      <header className="border-b border-[var(--border-strong)] pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest">
          <span className="font-semibold text-[var(--accent-terracotta)]">
            {entity.entityType.replaceAll("_", " ")}
          </span>
          <span aria-hidden="true">·</span>
          <Link
            href={`/id/${entity.permanentId}`}
            className="font-mono text-[var(--text-ink-muted)] hover:underline"
          >
            Permanent ID: {entity.permanentId}
          </Link>
          <VerificationBadge
            status={entity.verificationStatus}
            hasSourceCheck={Boolean(entity.sourceCheck)}
            hasIndependentReview={Boolean(entity.independentReview)}
          />
          {entity.sourceCheck && (
            <span className="text-[var(--text-ink-muted)]">
              Checked against cited catalogue · {entity.sourceCheck.date}
            </span>
          )}
          {entity.independentReview ? (
            <a className="underline" href={entity.independentReview.reportUrl}>
              Reviewed by {entity.independentReview.reviewer} · {entity.independentReview.date}
            </a>
          ) : null}
          <CertaintyBadge certainty={entity.date.certainty} />
        </div>

        <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-editorial text-4xl font-semibold leading-tight sm:text-5xl">
              {entity.canonicalName}
            </h1>
            {entity.nativeName ? (
              <p className="mt-1 text-xl text-[var(--text-ink-muted)]">
                {entity.nativeName}{" "}
                {entity.nativeScript ? (
                  <span className="text-xs uppercase tracking-wider">({entity.nativeScript})</span>
                ) : null}
              </p>
            ) : null}
            <p className="mt-2 text-sm font-medium text-[var(--accent-terracotta)]">
              {entity.date.displayLabel}
            </p>
          </div>

          {localEditorialEnabled && (
            <BookmarkButton
              targetSlug={entity.slug}
              targetTitle={entity.canonicalName}
              targetType={entity.entityType}
            />
          )}
        </div>
      </header>

      {/* Main Content + Infobox Sidebar */}
      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <article className="space-y-10 lg:col-span-8 prose-measure">
          {/* Overview */}
          <section className="space-y-3">
            <h2 className="font-editorial text-3xl font-semibold">Overview</h2>
            <p className="text-base font-medium leading-relaxed text-[var(--text-ink)]">
              {entity.summary}
            </p>
            {entity.overview.map((para, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[var(--text-ink)]">
                {para}
              </p>
            ))}
          </section>

          {/* Visual Plate / Image Gallery */}
          {entity.media.length > 0 ? (
            <section className="space-y-4">
              <h2 className="font-editorial text-3xl font-semibold">
                Photographs and study drawings
              </h2>
              {entity.media.map((med) => (
                <DeepZoomPlateViewer
                  key={med.id}
                  imageUrl={med.assetUrl}
                  title={med.title}
                  attribution={med.attributionText}
                  license={med.license}
                  iiifManifestUrl={`/api/iiif/${entity.slug}/manifest.json`}
                  isDiagrammaticPlate={med.isDiagrammaticPlate}
                />
              ))}
            </section>
          ) : null}

          {/* Historical Background */}
          <section className="space-y-3">
            <h2 className="font-editorial text-3xl font-semibold">Historical Background</h2>
            {entity.historicalBackground.map((para, idx) => (
              <p key={idx} className="text-base leading-relaxed">
                {para}
              </p>
            ))}
          </section>

          {/* Chronology & Geographical Context */}
          <section className="archival-surface p-6 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold">
              Chronology &amp; Geographical Context
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-[var(--text-ink-muted)]">
                  Chronological Span &amp; Precision
                </p>
                <p className="mt-1 font-medium">{entity.date.displayLabel}</p>
                <p className="mt-0.5 text-xs text-[var(--text-ink-muted)]">
                  Date precision: <span className="capitalize">{entity.date.precision.replaceAll("_", " ")}</span> ·{" "}
                  {formatCertaintyLabel(entity.date.certainty)}
                </p>
                {entity.date.uncertaintyNote ? (
                  <p className="mt-2 text-xs text-[var(--text-ink-muted)]">
                    {entity.date.uncertaintyNote}
                  </p>
                ) : null}
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-[var(--text-ink-muted)]">
                  Subcontinental Regions
                </p>
                <ul className="mt-1 space-y-1 text-xs">
                  {entity.regions.map((r) => (
                    <li key={r}>
                      <Link
                        href={`/search?region=${r}`}
                        className="text-[var(--accent-terracotta)] hover:underline"
                      >
                        {REGION_LABELS[r] ?? r}
                      </Link>
                    </li>
                  ))}
                </ul>
                {entity.placeDetails ? (
                  <div className="mt-2 text-xs text-[var(--text-ink-muted)]">
                    <p>
                      Coordinates: {entity.placeDetails.latitude.toFixed(4)}° N,{" "}
                      {entity.placeDetails.longitude.toFixed(4)}° E
                    </p>
                    <Link
                      href={`/atlas?year=${entity.date.startYear ?? -256}&place=${entity.slug}`}
                      className="mt-1 inline-block font-medium text-[var(--accent-forest)] hover:underline"
                    >
                      Locate on Interactive Atlas →
                    </Link>
                    {entity.placeDetails.coordinateSource && (
                      <p className="mt-1">
                        Coordinate source:{" "}
                        <a
                          href={entity.placeDetails.coordinateSource.url}
                          className="underline hover:text-[var(--accent-terracotta)]"
                        >
                          {entity.placeDetails.coordinateSource.title}
                        </a>
                      </p>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          {/* Evidence-Backed Historical Claims & Interpretations */}
          {entity.claims.length > 0 ? (
            <section className="space-y-4">
              <h2 className="font-editorial text-3xl font-semibold">
                What the evidence supports
              </h2>
              <div className="space-y-4">
                {entity.claims.map((claim) => (
                  <div key={claim.id} className="archival-surface p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wider">
                      <span className="font-semibold capitalize text-[var(--accent-terracotta)]">
                        {claim.category.replaceAll("_", " ")} ·{" "}
                        {claim.consensusLevel === "consensus"
                          ? "Scholarly consensus"
                          : claim.consensusLevel === "majority"
                          ? "Majority view"
                          : claim.consensusLevel === "contested"
                          ? "Actively debated"
                          : claim.consensusLevel === "minority"
                          ? "Minority hypothesis"
                          : "Traditional account"}
                      </span>
                      <CertaintyBadge certainty={claim.certainty} />
                    </div>
                    <p className="text-base leading-relaxed">{claim.claimText}</p>
                    <SourceCitationList citations={claim.citations} sourcesMap={sourcesMap} />
                    {claim.counterInterpretation ? (
                      <p className="border-l-2 border-[var(--accent-sandstone)] pl-3 text-xs text-[var(--text-ink-muted)]">
                        <strong>Alternative / Counter View:</strong> {claim.counterInterpretation}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Areas of Uncertainty */}
          <section className="archival-panel p-6 space-y-2">
            <h2 className="font-editorial text-2xl font-semibold">
              Areas of Scholarly Uncertainty
            </h2>
            {entity.uncertaintyNotes.length === 0 ? (
              <p className="text-xs text-[var(--text-ink-muted)]">
                No uncertainty note has been added to this entry.
              </p>
            ) : (
              <ul className="list-disc pl-5 text-sm space-y-1.5">
                {entity.uncertaintyNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            )}
          </section>

          {/* Related Entities */}
          {relatedEdges.length > 0 ? (
            <section className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h2 className="font-editorial text-3xl font-semibold">
                  Related Entities (Knowledge Graph)
                </h2>
                <Link
                  href={`/research?focus=${entity.slug}`}
                  className="text-xs uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline"
                >
                  Open Interactive Graph →
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {relatedEdges.map((edge) => {
                  const otherSlug =
                    edge.sourceSlug === entity.slug ? edge.targetSlug : edge.sourceSlug;
                  const other = entityMap.get(otherSlug);
                  if (!other) return null;
                  return (
                    <Link
                      key={edge.id}
                      href={`/encyclopedia/${other.slug}`}
                      className="archival-surface p-4 hover:border-[var(--accent-terracotta)]"
                    >
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]">
                        {edge.relationshipType.replaceAll("_", " ")}{" "}
                        {edge.dateLabel ? `· ${edge.dateLabel}` : ""}
                      </span>
                      <p className="mt-1 font-editorial text-xl font-semibold">
                        {other.canonicalName}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-ink-muted)]">
                        {other.entityType.replaceAll("_", " ")} · {other.date.displayLabel}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </section>
          ) : null}

          {/* Citations & Bibliography */}
          <section className="space-y-4">
            <h2 className="font-editorial text-3xl font-semibold">
              Citations &amp; Bibliography
            </h2>
            <SourceCitationList citations={entity.citations} sourcesMap={sourcesMap} />
          </section>

          {/* Revision History */}
          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold">Revision History</h2>
            <div className="overflow-x-auto archival-surface p-4">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-strong)] uppercase tracking-wider text-[var(--text-ink-muted)]">
                    <th className="py-1.5 pr-4">Rev</th>
                    <th className="py-1.5 pr-4">Date</th>
                    <th className="py-1.5 pr-4">Editor / Desk</th>
                    <th className="py-1.5">Summary</th>
                  </tr>
                </thead>
                <tbody>
                  {entity.revisions.map((rev) => (
                    <tr key={rev.revisionNumber} className="border-b border-[var(--border-hairline)] last:border-none">
                      <td className="py-2 pr-4 font-mono">v{rev.revisionNumber}</td>
                      <td className="py-2 pr-4 whitespace-nowrap">{rev.date}</td>
                      <td className="py-2 pr-4">{rev.author}</td>
                      <td className="py-2 text-[var(--text-ink-muted)]">{rev.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {localEditorialEnabled && (
            <EntityDiscussionPanel
              targetType="entity"
              targetSlug={entity.slug}
              targetTitle={entity.canonicalName}
              initialThreads={discussionThreads}
            />
          )}
        </article>

        {/* Right Infobox Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="archival-surface p-6">
            <h2 className="border-b border-[var(--border-strong)] pb-2 font-editorial text-2xl font-semibold">
              Record Infobox
            </h2>
            <dl className="mt-4 divide-y divide-[var(--border-hairline)] text-xs">
              {Object.entries(entity.infobox).map(([key, val]) => (
                <div key={key} className="py-2.5">
                  <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
                    {key}
                  </dt>
                  <dd className="mt-0.5 text-sm text-[var(--text-ink)]">{val}</dd>
                </div>
              ))}
              {entity.alternateNames.length > 0 ? (
                <div className="py-2.5">
                  <dt className="font-semibold uppercase tracking-wider text-[var(--text-ink-muted)]">
                    Names &amp; Variants
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {entity.alternateNames.map((n, i) => (
                      <span
                        key={i}
                        className="border border-[var(--border-hairline)] bg-[var(--bg-parchment)] px-2 py-0.5 text-xs"
                      >
                        {n.name}
                      </span>
                    ))}
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>

          {/* Citation, Permanent Reference & Archival Formats */}
          <div className="archival-surface p-6 space-y-4 text-xs">
            <h3 className="font-editorial text-xl font-semibold">
              Cite This Record
            </h3>
            <RecordCitation title={entity.canonicalName} permanentId={entity.permanentId} />
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href={`/id/${entity.permanentId}`}
                className="border border-[var(--border-strong)] px-3 py-1.5 hover:border-[var(--accent-terracotta)]"
              >
                Permanent Link
              </Link>
              {entity.objectDetails ? (
                <Link
                  href={`/museum/${entity.slug}`}
                  className="border border-[var(--border-strong)] px-3 py-1.5 hover:border-[var(--accent-terracotta)]"
                >
                  Open in Digital Museum
                </Link>
              ) : null}
              {entity.documentDetails ? (
                <Link
                  href={`/archive/${entity.slug}`}
                  className="border border-[var(--border-strong)] px-3 py-1.5 hover:border-[var(--accent-terracotta)]"
                >
                  Open Source Edition
                </Link>
              ) : null}
              {localEditorialEnabled && (
                <Link
                  href="/contribute"
                  className="border border-[var(--border-strong)] px-3 py-1.5 hover:border-[var(--accent-terracotta)]"
                >
                  Suggest Correction
                </Link>
              )}
            </div>
            <details className="border-t border-[var(--border-hairline)] pt-3 text-[11px] text-[var(--text-ink-muted)]">
              <summary className="cursor-pointer font-medium hover:text-[var(--text-ink)]">
                Cataloging &amp; Archival Standards Metadata
              </summary>
              <div className="mt-2 space-y-1 font-mono bg-[var(--bg-parchment)] p-3 border border-[var(--border-hairline)]">
                <div>dc:identifier = {dublinCore["dc:identifier"]}</div>
                <div>dc:type = {dublinCore["dc:type"]}</div>
                <div>dc:date = {dublinCore["dc:date"]}</div>
              </div>
            </details>
          </div>
        </aside>
      </div>
    </div>
  );
}
