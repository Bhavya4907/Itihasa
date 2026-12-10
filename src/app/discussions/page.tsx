import { localEditorialEnabled } from "@/config/release";
import { notFound } from "next/navigation";
import { getAllEntities, getDiscussionThreads } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DiscussionsHubClient } from "@/components/discussions/DiscussionsHubClient";

export const dynamic = "force-dynamic";

export default async function DiscussionsPage() {
  if (!localEditorialEnabled) notFound();
  const threads = await getDiscussionThreads();
  const entities = await getAllEntities();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <Breadcrumbs items={[{ label: "Scholarly Discussions" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Community Seminars &amp; Source Annotations
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Historical Discussions &amp; Evidence Seminars
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Open persistent threads tied to encyclopedia records, museum holdings, inscriptions, and historiographical debates. Replies support nested discussions, epistemic stances, endorsements, and citation verification.
        </p>
      </div>

      <DiscussionsHubClient
        initialThreads={threads}
        entityOptions={entities.map((e) => ({ slug: e.slug, name: e.canonicalName }))}
      />
    </div>
  );
}
