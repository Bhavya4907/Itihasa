import { localEditorialEnabled } from "@/config/release";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDiscussionThreads, getSourcesMap, getStaticCatalogData } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SourceCitationList } from "@/components/ui/SourceCitationList";
import { EntityDiscussionPanel } from "@/components/discussions/EntityDiscussionPanel";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { articles } = getStaticCatalogData();
  const debate = articles.find((a) => a.slug === slug && a.articleType === "debate");
  if (!debate) return { title: "Debate Not Found" };
  return {
    title: debate.title,
    description: debate.standfirst,
    alternates: { canonical: `/debates/${slug}` },
    openGraph: {
      type: "article",
      title: debate.title,
      description: debate.standfirst,
    },
  };
}

export default async function DebateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const catalog = getStaticCatalogData();
  const debate = catalog.articles.find(
    (a) => a.slug === slug && a.articleType === "debate"
  );
  if (!debate) notFound();

  const sourcesMap = await getSourcesMap();
  const discussionThreads = localEditorialEnabled ? await getDiscussionThreads({ targetSlug: debate.slug }) : [];

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs
        items={[
          { label: "Debates & Historiography", href: "/debates" },
          { label: debate.title },
        ]}
      />

      <header className="border-b border-[var(--border-strong)] pb-6 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Historical Debate &amp; Evidence
        </p>
        <h1 className="font-editorial text-4xl font-semibold sm:text-5xl">
          {debate.title}
        </h1>
        <p className="text-lg text-[var(--text-ink-muted)]">{debate.subtitle}</p>
      </header>

      {debate.consensusSpectrum ? (
        <section className="space-y-6">
          <div className="archival-surface border-l-4 border-l-[var(--accent-forest)] p-6">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-forest)]">
              Where Historians Largely Agree
            </h2>
            <p className="mt-2 text-base leading-relaxed">
              {debate.consensusSpectrum.consensusSummary}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {debate.consensusSpectrum.positions.map((pos) => (
              <div key={pos.label} className="archival-surface p-5 space-y-2">
                <span
                  className={`inline-block border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    pos.status === "consensus"
                      ? "border-[#333F34] text-[#333F34]"
                      : pos.status === "supported_hypothesis"
                      ? "border-[#9C583E] text-[#9C583E]"
                      : "border-[#8B3A2E] text-[#8B3A2E]"
                  }`}
                >
                  {pos.status.replaceAll("_", " ")}
                </span>
                <h3 className="font-editorial text-xl font-semibold">{pos.label}</h3>
                <p className="text-xs leading-relaxed">{pos.summary}</p>
                <p className="border-t border-[var(--border-hairline)] pt-2 text-[11px] text-[var(--text-ink-muted)]">
                  <strong>Supporting Evidence:</strong> {pos.evidenceBase}
                </p>
              </div>
            ))}
          </div>

          <div className="archival-panel p-6 space-y-2">
            <h3 className="font-editorial text-2xl font-semibold">
              Documented Gaps in Available Evidence
            </h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              {debate.consensusSpectrum.evidenceGaps.map((gap) => (
                <li key={gap}>{gap}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="space-y-6 prose-measure">
        {debate.sections.map((sec) => (
          <div key={sec.id} className="space-y-3">
            <h2 className="font-editorial text-3xl font-semibold">{sec.heading}</h2>
            {sec.body.map((p, i) => (
              <p key={i} className="text-base leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        ))}
      </section>

      <section className="archival-surface p-6 space-y-3">
        <h2 className="font-editorial text-2xl font-semibold">Scholarly Citations</h2>
        <SourceCitationList citations={debate.citations} sourcesMap={sourcesMap} />
        <div className="pt-2">
          <Link
            href="/research"
            className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)] hover:underline"
          >
            Return to Research &amp; Knowledge Graph →
          </Link>
        </div>
      </section>

      {localEditorialEnabled && (
        <EntityDiscussionPanel
          targetType="debate"
          targetSlug={debate.slug}
          targetTitle={debate.title}
          initialThreads={discussionThreads}
        />
      )}
    </div>
  );
}
