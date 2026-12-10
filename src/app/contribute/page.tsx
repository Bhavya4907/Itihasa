import { localEditorialEnabled } from "@/config/release";
import { notFound } from "next/navigation";
import { getAllEntities, getWorkspaceState } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContributeClient } from "@/components/explorers/ContributeClient";

export const dynamic = "force-dynamic";

export default async function ContributePage() {
  if (!localEditorialEnabled) notFound();
  const entities = await getAllEntities();
  const workspace = await getWorkspaceState();

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: "Contribute" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Collaborative Historical Stewardship
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Contribute Evidence, Corrections &amp; Translations
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Public proposals enter an auditable moderation queue (Draft → Source Verification → Editorial Review → Publication) and require traceable bibliographic citations before joining the verified corpus.
        </p>
      </div>

      <ContributeClient
        initialContributions={workspace.contributions}
        entitySlugs={entities.map((e) => ({ slug: e.slug, name: e.canonicalName }))}
      />
    </div>
  );
}
