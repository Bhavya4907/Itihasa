import { getAllEntities } from "@/lib/data/repository";
import { FilteredDirectoryPage } from "@/components/explorers/FilteredDirectoryPage";

export const dynamic = "force-dynamic";

export default async function CivilizationsPage() {
  const entities = await getAllEntities();
  const filtered = entities.filter((e) =>
    ["civilization", "empire", "kingdom", "polity", "period"].includes(e.entityType)
  );

  return (
    <FilteredDirectoryPage
      eyebrow="Polities & Cultural Horizons"
      title="Civilizations, Empires & Regional Kingdoms"
      description="Explore overlapping subcontinental polities—from Bronze Age Indus cities and Mahajanapadas to the Mauryas, Guptas, Cholas, Ahom Kingdom, Vijayanagara, Mughals, Marathas, and Sikh Empire."
      breadcrumbLabel="Civilizations"
      entities={filtered}
    />
  );
}
