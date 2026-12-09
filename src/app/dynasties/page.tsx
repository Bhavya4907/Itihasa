import { getAllEntities } from "@/lib/data/repository";
import { DynastySuccessionDiagram } from "@/components/explorers/DynastySuccessionDiagram";
import { FilteredDirectoryPage } from "@/components/explorers/FilteredDirectoryPage";

export const dynamic = "force-dynamic";

export default async function DynastiesPage() {
  const entities = await getAllEntities();
  const filtered = entities.filter((e) =>
    ["dynasty", "empire", "kingdom", "polity"].includes(e.entityType)
  );

  return (
    <FilteredDirectoryPage
      eyebrow="Lineages & Succession"
      title="Dynasties & Ruling Houses"
      description="Evidence-verified royal lineages, capitals, and succession diagrams cross-referenced against epigraphic charters and contemporary chronicles."
      breadcrumbLabel="Dynasties"
      entities={filtered}
      extraSection={<DynastySuccessionDiagram />}
    />
  );
}
