import { auditRecordCompleteness, detectDuplicateEntities } from "@/lib/admin/duplicates";
import { getActiveDataMode, getAllEntities, getWorkspaceState } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AdminDashboardClient } from "@/components/explorers/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const entities = await getAllEntities({ includeDrafts: true });
  const workspace = await getWorkspaceState();
  const dataMode = getActiveDataMode();
  const duplicates = detectDuplicateEntities(entities);
  const completenessAudit = auditRecordCompleteness(entities);

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <Breadcrumbs items={[{ label: "Editorial & Admin Dashboard" }]} />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
          Content Management &amp; Provenance Control
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
          Editorial &amp; Administration Dashboard
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[var(--text-ink-muted)]">
          Edit historical entities with immutable revision logging, verify and approve public submissions, ingest structured JSON/CSV/GeoJSON/TEI-XML datasets, detect candidate duplicates, and audit record completeness.
        </p>
      </div>

      <AdminDashboardClient
        initialEntities={entities}
        initialContributions={workspace.contributions}
        duplicates={duplicates}
        completenessAudit={completenessAudit}
        dataMode={dataMode}
      />
    </div>
  );
}
